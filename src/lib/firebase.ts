import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  getAuth,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  Timestamp,
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getFirestore,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import type {
  PartsPreference,
  QuoteState,
  QuoteTotals,
  TimeWindowId,
} from '../types/quote';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export const OWNER_ADMIN_EMAIL = 'christopherniemi1@gmail.com';

export function isOwnerAdmin(user: User | null): boolean {
  return Boolean(
    user &&
      user.email?.toLowerCase() === OWNER_ADMIN_EMAIL &&
      user.emailVerified === true
  );
}

export const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
} as const;

export type OperationType = (typeof OperationType)[keyof typeof OperationType];

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: { providerId?: string | null; email?: string | null }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const u = auth.currentUser;
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u?.uid,
      email: u?.email,
      emailVerified: u?.emailVerified,
      isAnonymous: u?.isAnonymous,
      tenantId: u?.tenantId,
      providerInfo:
        u?.providerData?.map((p) => ({
          providerId: p.providerId,
          email: p.email,
        })) || [],
    },
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export type QuoteStatus =
  | 'new'
  | 'contacted'
  | 'scheduled'
  | 'completed'
  | 'cancelled';

export interface SavedQuoteRecord {
  id: string;
  ownerId: string;
  referenceCode: string;
  status: QuoteStatus;
  vehicleSummary: string;
  town: string;
  partsPreference: PartsPreference;
  preferredWindow: TimeWindowId;
  lineItemsText: string;
  finalTotal: number;
  savingsTotal: number;
  estimatedHours: number;
  hasCustomQuote: boolean;
  referralCode: string;
  leadSource: string;
  youtubeOptIn: boolean;
  customerName: string;
  customerPhone: string;
  customerNotes: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface SavedGarageProfile {
  ownerId: string;
  vehicleLabel: string;
  odometer: number;
  monthlyMiles: number;
  milesSinceOil: number;
  updatedAtMs: number;
}

export interface SignInResult {
  user: User | null;
  needsExternalWindow: boolean;
  standaloneUrl: string;
  errorMessage?: string;
}

export function getStandaloneBrowserUrl(): string {
  if (typeof window === 'undefined') return '';
  const url = new URL(window.location.href);
  if (url.hostname === '127.0.0.1') {
    url.hostname = 'localhost';
  }
  return url.toString();
}

export function isEmbeddedPreviewFrame(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

/**
 * Google Sign-In via signInWithPopup only (with 127.0.0.1 -> localhost guard
 * and embedded preview fallback detection).
 */
export async function signInWithGoogle(): Promise<SignInResult> {
  const standaloneUrl = new URL(window.location.href);
  if (standaloneUrl.hostname === '127.0.0.1') {
    standaloneUrl.hostname = 'localhost';
    window.location.replace(standaloneUrl.toString());
    return {
      user: null,
      needsExternalWindow: false,
      standaloneUrl: standaloneUrl.toString(),
    };
  }

  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const credential = await signInWithPopup(auth, provider);
    return {
      user: credential.user,
      needsExternalWindow: false,
      standaloneUrl: standaloneUrl.toString(),
    };
  } catch (err: unknown) {
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: unknown }).code)
        : '';

    const needsExternal =
      isEmbeddedPreviewFrame() ||
      code === 'auth/popup-blocked' ||
      code === 'auth/popup-closed-by-user' ||
      code === 'auth/cancelled-popup-request' ||
      code === 'auth/unauthorized-domain';

    return {
      user: null,
      needsExternalWindow: needsExternal,
      standaloneUrl: standaloneUrl.toString(),
      errorMessage:
        code === 'auth/unauthorized-domain'
          ? 'Sign-in domain is still propagating—wait a moment and reload, or open in a full browser tab.'
          : 'Sign-in window could not open inside this preview. Open in a full browser tab to sign in with Google.',
    };
  }
}

export async function signOutAccount(): Promise<void> {
  await signOut(auth);
}

function generateReferenceCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `CB-${suffix}`;
}

function clampString(val: string, maxLen: number): string {
  return val.trim().slice(0, maxLen);
}

function timestampToMs(ts: unknown): number {
  if (ts instanceof Timestamp) {
    return ts.toMillis();
  }
  if (
    typeof ts === 'object' &&
    ts !== null &&
    'toMillis' in ts &&
    typeof (ts as { toMillis?: unknown }).toMillis === 'function'
  ) {
    return (ts as { toMillis: () => number }).toMillis();
  }
  return Date.now();
}

export async function createQuoteRecord(
  user: User,
  quote: QuoteState,
  totals: QuoteTotals
): Promise<{ id: string; referenceCode: string }> {
  const referenceCode = generateReferenceCode();
  const vehicleSummary =
    clampString(
      [
        quote.vehicle.year,
        quote.vehicle.make,
        quote.vehicle.model,
        quote.vehicle.trim,
      ]
        .map((s) => s.trim())
        .filter(Boolean)
        .join(' '),
      160
    ) || 'Vehicle Not Specified';

  const town =
    clampString(
      quote.vehicle.town === 'Other Nearby Town'
        ? quote.vehicle.customTown || 'NW Chicagoland (Nearby)'
        : quote.vehicle.town || 'Algonquin',
      80
    ) || 'Algonquin';

  const lineItemsText =
    clampString(
      totals.lineItems
        .slice(0, 20)
        .map((item) =>
          item.isCustomQuote
            ? `${item.label} — Custom Quote`
            : item.amount < 0
              ? `${item.label}: -$${Math.abs(item.amount)}`
              : `${item.label}: $${item.amount}`
        )
        .join('\n'),
      4000
    ) || 'Custom Service Inquiry';

  const payload = {
    ownerId: user.uid,
    referenceCode,
    status: 'new' as QuoteStatus,
    vehicleSummary,
    town,
    partsPreference: quote.partsPreference,
    preferredWindow: quote.preferredWindow,
    lineItemsText,
    finalTotal: Math.max(0, Math.min(10000, Math.round(totals.finalTotal))),
    savingsTotal: Math.max(0, Math.min(5000, Math.round(totals.savingsTotal))),
    estimatedHours: Math.max(
      0,
      Math.min(24, Number(totals.estimatedHours.toFixed(1)))
    ),
    hasCustomQuote: Boolean(totals.hasCustomQuote),
    referralCode: clampString(quote.referralCode.toUpperCase(), 40),
    leadSource: clampString(quote.leadSource, 60),
    youtubeOptIn: Boolean(quote.youtubeOptIn),
    customerName: clampString(quote.customerName || user.displayName || '', 100),
    customerPhone: clampString(quote.customerPhone, 40),
    customerNotes: clampString(quote.customerNotes, 1000),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    const docRef = await addDoc(collection(db, 'quotes'), payload);
    return { id: docRef.id, referenceCode };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'quotes');
  }
}

export function subscribeQuotes(
  user: User,
  onData: (quotes: SavedQuoteRecord[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const admin = isOwnerAdmin(user);
  const q = admin
    ? query(collection(db, 'quotes'), orderBy('createdAt', 'desc'), limit(100))
    : query(
        collection(db, 'quotes'),
        where('ownerId', '==', user.uid),
        limit(50)
      );

  return onSnapshot(
    q,
    (snapshot) => {
      const items: SavedQuoteRecord[] = snapshot.docs.map((snap) => {
        const d = snap.data();
        return {
          id: snap.id,
          ownerId: String(d.ownerId ?? ''),
          referenceCode: String(d.referenceCode ?? ''),
          status: (d.status as QuoteStatus) ?? 'new',
          vehicleSummary: String(d.vehicleSummary ?? ''),
          town: String(d.town ?? ''),
          partsPreference:
            (d.partsPreference as PartsPreference) ?? 'customer-supplied',
          preferredWindow: (d.preferredWindow as TimeWindowId) ?? 'weekend',
          lineItemsText: String(d.lineItemsText ?? ''),
          finalTotal: Number(d.finalTotal ?? 0),
          savingsTotal: Number(d.savingsTotal ?? 0),
          estimatedHours: Number(d.estimatedHours ?? 0),
          hasCustomQuote: Boolean(d.hasCustomQuote),
          referralCode: String(d.referralCode ?? ''),
          leadSource: String(d.leadSource ?? ''),
          youtubeOptIn: Boolean(d.youtubeOptIn),
          customerName: String(d.customerName ?? ''),
          customerPhone: String(d.customerPhone ?? ''),
          customerNotes: String(d.customerNotes ?? ''),
          createdAtMs: timestampToMs(d.createdAt),
          updatedAtMs: timestampToMs(d.updatedAt),
        };
      });

      items.sort((a, b) => b.createdAtMs - a.createdAtMs);
      onData(items);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, 'quotes');
      } catch (wrapped) {
        onError?.(
          wrapped instanceof Error ? wrapped : new Error(String(wrapped))
        );
      }
    }
  );
}

/**
 * Admin-only realtime subscription for private internal dispatch notes (/quoteNotes/{quoteId}).
 * Never attached for non-admin users.
 */
export function subscribeOwnerNotes(
  user: User,
  onData: (notesByQuoteId: Record<string, string>) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  if (!isOwnerAdmin(user)) {
    onData({});
    return () => {};
  }

  const q = query(collection(db, 'quoteNotes'), limit(100));
  return onSnapshot(
    q,
    (snapshot) => {
      const map: Record<string, string> = {};
      snapshot.docs.forEach((snap) => {
        const d = snap.data();
        map[snap.id] = String(d.note ?? '');
      });
      onData(map);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, 'quoteNotes');
      } catch (wrapped) {
        onError?.(
          wrapped instanceof Error ? wrapped : new Error(String(wrapped))
        );
      }
    }
  );
}

export async function updateQuoteStatus(
  quoteId: string,
  status: QuoteStatus
): Promise<void> {
  const path = `quotes/${quoteId}`;
  try {
    await updateDoc(doc(db, 'quotes', quoteId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function saveOwnerDispatchNote(
  quoteId: string,
  note: string
): Promise<void> {
  const path = `quoteNotes/${quoteId}`;
  try {
    await setDoc(doc(db, 'quoteNotes', quoteId), {
      quoteId: clampString(quoteId, 128),
      note: clampString(note, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function deleteQuoteRecord(
  quoteId: string,
  deletePrivateNote: boolean
): Promise<void> {
  const path = `quotes/${quoteId}`;
  try {
    await deleteDoc(doc(db, 'quotes', quoteId));
    if (deletePrivateNote) {
      await deleteDoc(doc(db, 'quoteNotes', quoteId)).catch(() => {
        // Private note doc may not exist if owner never saved a note
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function loadGarageProfile(
  user: User
): Promise<SavedGarageProfile | null> {
  const path = `garageProfiles/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, 'garageProfiles', user.uid));
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      ownerId: String(d.ownerId ?? user.uid),
      vehicleLabel: String(d.vehicleLabel ?? ''),
      odometer: Number(d.odometer ?? 62400),
      monthlyMiles: Number(d.monthlyMiles ?? 1000),
      milesSinceOil: Number(d.milesSinceOil ?? 3200),
      updatedAtMs: timestampToMs(d.updatedAt),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }
}

export async function saveGarageProfile(
  user: User,
  profile: {
    vehicleLabel: string;
    odometer: number;
    monthlyMiles: number;
    milesSinceOil: number;
  }
): Promise<void> {
  const path = `garageProfiles/${user.uid}`;
  const payload = {
    ownerId: user.uid,
    vehicleLabel: clampString(profile.vehicleLabel || 'My Vehicle', 120),
    odometer: Math.max(0, Math.min(1000000, Math.round(profile.odometer))),
    monthlyMiles: Math.max(
      100,
      Math.min(10000, Math.round(profile.monthlyMiles))
    ),
    milesSinceOil: Math.max(
      0,
      Math.min(25000, Math.round(profile.milesSinceOil))
    ),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'garageProfiles', user.uid), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}
