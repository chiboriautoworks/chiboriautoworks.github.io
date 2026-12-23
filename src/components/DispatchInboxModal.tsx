import { useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  CalendarClock,
  Check,
  ExternalLink,
  Film,
  Inbox,
  LogOut,
  MapPin,
  MessageSquareText,
  Save,
  ShieldCheck,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BUSINESS } from '../data/services';
import {
  deleteQuoteRecord,
  getStandaloneBrowserUrl,
  isEmbeddedPreviewFrame,
  isOwnerAdmin,
  saveOwnerDispatchNote,
  signInWithGoogle,
  signOutAccount,
  updateQuoteStatus,
  type QuoteStatus,
  type SavedQuoteRecord,
} from '../lib/firebase';

interface DispatchInboxModalProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
  quotes: SavedQuoteRecord[];
  ownerNotesByQuoteId: Record<string, string>;
  loading: boolean;
  error: string | null;
}

const STATUS_META: Record<
  QuoteStatus,
  { label: string; badgeClass: string }
> = {
  new: {
    label: 'New Request',
    badgeClass: 'bg-[#1C69D4]/20 text-[#7DD3FC] border-[#1C69D4]/40',
  },
  contacted: {
    label: 'Contacted',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/35',
  },
  scheduled: {
    label: 'Scheduled',
    badgeClass: 'bg-[#10B981]/20 text-[#34D399] border-[#10B981]/40',
  },
  completed: {
    label: 'Completed',
    badgeClass: 'bg-slate-500/25 text-slate-200 border-slate-500/40',
  },
  cancelled: {
    label: 'Cancelled',
    badgeClass: 'bg-[#E11D48]/20 text-[#FDA4AF] border-[#E11D48]/35',
  },
};

const WINDOW_LABELS: Record<string, string> = {
  weekend: 'Prime Weekend (Sat–Sun 9–5)',
  weekday: 'Weekday (Mon–Fri 9–5)',
  evening: 'Weekday Evening Quick-Job (5–7 PM)',
};

export function DispatchInboxModal({
  open,
  onClose,
  user,
  quotes,
  ownerNotesByQuoteId,
  loading,
  error,
}: DispatchInboxModalProps) {
  const admin = isOwnerAdmin(user);
  const [filter, setFilter] = useState<'all' | QuoteStatus | 'youtube'>('all');
  const [authBusy, setAuthBusy] = useState(false);
  const [authWarning, setAuthWarning] = useState<{
    message: string;
    externalUrl?: string;
  } | null>(null);
  const [draftNotes, setDraftNotes] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedToastId, setSavedToastId] = useState<string | null>(null);

  const filteredQuotes = useMemo(() => {
    if (filter === 'all') return quotes;
    if (filter === 'youtube') return quotes.filter((q) => q.youtubeOptIn);
    return quotes.filter((q) => q.status === filter);
  }, [quotes, filter]);

  const metrics = useMemo(() => {
    const activePipeline = quotes
      .filter((q) => q.status !== 'cancelled' && q.status !== 'completed')
      .reduce((sum, q) => sum + q.finalTotal, 0);
    const newCount = quotes.filter((q) => q.status === 'new').length;
    const scheduledCount = quotes.filter(
      (q) => q.status === 'scheduled'
    ).length;
    const ytCount = quotes.filter((q) => q.youtubeOptIn).length;
    return { activePipeline, newCount, scheduledCount, ytCount };
  }, [quotes]);

  const handleSignIn = async () => {
    setAuthBusy(true);
    setAuthWarning(null);
    const res = await signInWithGoogle();
    setAuthBusy(false);
    if (!res.user && res.errorMessage) {
      setAuthWarning({
        message: res.errorMessage,
        externalUrl: res.needsExternalWindow ? res.standaloneUrl : undefined,
      });
    }
  };

  const handleStatusChange = async (
    quote: SavedQuoteRecord,
    nextStatus: QuoteStatus
  ) => {
    setSavingId(quote.id);
    try {
      await updateQuoteStatus(quote.id, nextStatus);
      setSavedToastId(quote.id);
      setTimeout(() => setSavedToastId((id) => (id === quote.id ? null : id)), 1800);
    } finally {
      setSavingId(null);
    }
  };

  const handleSaveNotes = async (quote: SavedQuoteRecord) => {
    setSavingId(quote.id);
    try {
      const notes = draftNotes[quote.id] ?? ownerNotesByQuoteId[quote.id] ?? '';
      await saveOwnerDispatchNote(quote.id, notes);
      setSavedToastId(quote.id);
      setTimeout(() => setSavedToastId((id) => (id === quote.id ? null : id)), 1800);
    } finally {
      setSavingId(null);
    }
  };

  const handleDelete = async (quoteId: string) => {
    setSavingId(quoteId);
    try {
      await deleteQuoteRecord(quoteId, admin);
    } finally {
      setSavingId(null);
    }
  };

  const embedded = isEmbeddedPreviewFrame();
  const standaloneUrl = getStandaloneBrowserUrl();

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={admin ? 'Owner Dispatch Inbox' : 'Saved Driveway Quotes'}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-white/12 bg-[#070B14] text-white shadow-2xl [color-scheme:dark]"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1C69D4]/20 text-[#0EA5E9]">
                  <Inbox className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-lg font-bold text-white">
                      {admin ? 'Owner Dispatch Inbox' : 'Saved Driveway Quotes'}
                    </h2>
                    {admin && (
                      <span className="rounded-full bg-[#10B981]/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#34D399]">
                        Lead Tech
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400">
                    {user
                      ? `Signed in as ${user.email}`
                      : 'Sign in with Google to view your saved quotes or manage dispatch'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {user && (
                  <button
                    type="button"
                    id="dispatch-signout-btn"
                    onClick={() => signOutAccount()}
                    className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 text-xs font-semibold text-slate-300 hover:bg-white/[0.1] hover:text-white"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Sign Out</span>
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Close Dispatch Inbox"
                  onClick={onClose}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-slate-200 hover:bg-white/15"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="no-scrollbar flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              {!user ? (
                <div className="mx-auto mt-8 max-w-md rounded-3xl border border-white/10 bg-[#0B1120] p-6 text-center sm:p-8">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1C69D4]/20 text-[#0EA5E9]">
                    <ShieldCheck className="h-7 w-7" />
                  </div>
                  <h3 className="font-display mt-4 text-xl font-bold text-white">
                    Track Quotes &amp; Owner Dispatch
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Customers can track saved driveway quotes and appointment
                    status. Chibori Auto Works owners sign in with Google to
                    manage all incoming leads, update job statuses, and spot
                    ChiBori Garage YouTube candidates.
                  </p>

                  <button
                    type="button"
                    id="dispatch-google-signin-btn"
                    disabled={authBusy}
                    onClick={handleSignIn}
                    className="mt-6 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-slate-100 disabled:opacity-60"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65Z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.29v3.1A12 12 0 0 0 12 24Z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.29 14.29A7.2 7.2 0 0 1 4.91 12c0-.8.14-1.57.38-2.29V6.61H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.39l4-3.1Z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l4 3.1C6.23 6.87 8.88 4.76 12 4.76Z"
                      />
                    </svg>
                    <span>{authBusy ? 'Signing in...' : 'Sign in with Google'}</span>
                  </button>

                  {(embedded || authWarning) && (
                    <div className="mt-4 rounded-2xl border border-amber-400/25 bg-amber-500/10 p-3.5 text-left text-xs text-amber-100">
                      <p>
                        {authWarning?.message ??
                          'Viewing inside an embedded preview? Google Sign-In works best in a full browser tab.'}
                      </p>
                      <a
                        href={authWarning?.externalUrl || standaloneUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 font-bold text-[#7DD3FC] hover:underline"
                      >
                        <span>Open in Browser to Sign In</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Owner Pipeline KPI Cards */}
                  {admin && (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      <div className="rounded-2xl border border-white/10 bg-[#0B1120] p-3.5">
                        <p className="text-[11px] font-medium text-slate-400">
                          Active Pipeline
                        </p>
                        <p className="font-display mt-1 text-2xl font-extrabold text-white tabular-nums">
                          ${metrics.activePipeline.toLocaleString()}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-[#0B1120] p-3.5">
                        <p className="text-[11px] font-medium text-slate-400">
                          New Leads
                        </p>
                        <p className="font-display mt-1 text-2xl font-extrabold text-[#7DD3FC] tabular-nums">
                          {metrics.newCount}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-[#0B1120] p-3.5">
                        <p className="text-[11px] font-medium text-slate-400">
                          Scheduled
                        </p>
                        <p className="font-display mt-1 text-2xl font-extrabold text-[#34D399] tabular-nums">
                          {metrics.scheduledCount}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-[#0B1120] p-3.5">
                        <p className="text-[11px] font-medium text-slate-400">
                          YT Episodes
                        </p>
                        <p className="font-display mt-1 text-2xl font-extrabold text-[#FB7185] tabular-nums">
                          {metrics.ytCount}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Filter Pills */}
                  {admin && (
                    <div className="flex flex-wrap gap-2">
                      {(
                        [
                          { id: 'all', label: `All (${quotes.length})` },
                          { id: 'new', label: 'New' },
                          { id: 'contacted', label: 'Contacted' },
                          { id: 'scheduled', label: 'Scheduled' },
                          { id: 'completed', label: 'Completed' },
                          { id: 'youtube', label: 'YouTube Opt-In' },
                        ] as const
                      ).map((tab) => {
                        const active = filter === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setFilter(tab.id)}
                            className={`min-h-[36px] cursor-pointer rounded-full px-3.5 text-xs font-semibold transition-colors ${
                              active
                                ? 'bg-[#1C69D4] text-white'
                                : 'border border-white/10 bg-[#0B1120] text-slate-300 hover:text-white'
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {error && (
                    <div
                      role="alert"
                      className="rounded-2xl border border-[#E11D48]/40 bg-[#E11D48]/10 p-4 text-xs text-rose-200"
                    >
                      Unable to load quotes right now. Please refresh and try
                      again.
                    </div>
                  )}

                  {loading ? (
                    <div className="rounded-2xl border border-white/10 bg-[#0B1120] p-8 text-center text-sm text-slate-400">
                      Loading driveway quotes...
                    </div>
                  ) : filteredQuotes.length === 0 ? (
                    <div className="rounded-3xl border border-dashed border-white/15 bg-[#0B1120]/60 p-8 text-center">
                      <p className="font-display text-base font-bold text-white">
                        {admin
                          ? 'No quotes in this view yet'
                          : 'No saved driveway quotes yet'}
                      </p>
                      <p className="mt-1.5 text-xs text-slate-400">
                        {admin
                          ? 'New customer quotes submitted through the Driveway Configurator will appear here automatically in real time.'
                          : 'Configure your vehicle & flat-rate services and tap "Save to Dispatch Inbox" to track your booking here.'}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredQuotes.map((q) => {
                        const statusInfo = STATUS_META[q.status] ?? STATUS_META.new;
                        const currentNotes =
                          draftNotes[q.id] ?? ownerNotesByQuoteId[q.id] ?? '';
                        const lineItems = q.lineItemsText
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean);
                        const cleanPhone = q.customerPhone.replace(/\D/g, '');
                        const replySmsHref = cleanPhone
                          ? `sms:${cleanPhone}?&body=${encodeURIComponent(
                              `Hi ${q.customerName || 'there'}, this is Christopher at Chibori Auto Works following up on your driveway quote ${q.referenceCode} (${q.vehicleSummary} in ${q.town} — $${q.finalTotal}). What day/time works best?`
                            )}`
                          : `sms:${BUSINESS.phoneRaw}`;

                        return (
                          <article
                            key={q.id}
                            className="rounded-2xl border border-white/10 bg-[#0B1120] p-5"
                          >
                            <div className="flex flex-wrap items-start justify-between gap-3">
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-mono text-xs font-bold text-[#0EA5E9]">
                                    {q.referenceCode}
                                  </span>
                                  <span
                                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${statusInfo.badgeClass}`}
                                  >
                                    {statusInfo.label}
                                  </span>
                                  {q.youtubeOptIn && (
                                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E11D48]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#FDA4AF]">
                                      <Film className="h-3 w-3" />
                                      YT Candidate
                                    </span>
                                  )}
                                  {q.referralCode && (
                                    <span className="inline-flex items-center gap-1 rounded-full bg-[#1C69D4]/20 px-2 py-0.5 font-mono text-[10px] font-bold text-[#93C5FD]">
                                      <Tag className="h-3 w-3" />
                                      {q.referralCode}
                                    </span>
                                  )}
                                  {q.leadSource && (
                                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-200">
                                      Via: {q.leadSource}
                                    </span>
                                  )}
                                </div>
                                <h3 className="font-display mt-2 text-base font-bold text-white">
                                  {q.vehicleSummary}
                                </h3>
                                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                                  <span className="inline-flex items-center gap-1">
                                    <MapPin className="h-3.5 w-3.5 text-[#0EA5E9]" />
                                    {q.town}, IL
                                  </span>
                                  <span className="inline-flex items-center gap-1">
                                    <CalendarClock className="h-3.5 w-3.5 text-[#34D399]" />
                                    {WINDOW_LABELS[q.preferredWindow] ?? q.preferredWindow}
                                  </span>
                                </div>
                              </div>

                              <div className="text-right">
                                <p className="font-display text-2xl font-extrabold text-white tabular-nums">
                                  ${q.finalTotal}
                                  {q.hasCustomQuote ? '+' : ''}
                                </p>
                                <p className="text-[11px] text-slate-400">
                                  {q.partsPreference === 'customer-supplied'
                                    ? 'Customer Parts'
                                    : 'Source OEM Parts'}
                                </p>
                              </div>
                            </div>

                            {/* Services Summary */}
                            <ul className="mt-3.5 space-y-1 rounded-xl border border-white/[0.07] bg-[#070B14]/70 p-3 text-xs text-slate-200">
                              {lineItems.map((line, i) => (
                                <li key={`${q.id}-line-${i}`}>• {line}</li>
                              ))}
                            </ul>

                            {/* Customer Contact & Notes */}
                            {(q.customerName || q.customerPhone || q.customerNotes) && (
                              <div className="mt-3 grid gap-1 text-xs text-slate-300">
                                {(q.customerName || q.customerPhone) && (
                                  <p>
                                    <span className="text-slate-400">Customer: </span>
                                    <strong className="text-white">
                                      {q.customerName || 'Not provided'}
                                    </strong>
                                    {q.customerPhone ? ` · ${q.customerPhone}` : ''}
                                  </p>
                                )}
                                {q.customerNotes && (
                                  <p className="text-slate-300">
                                    <span className="text-slate-400">Notes: </span>
                                    {q.customerNotes}
                                  </p>
                                )}
                              </div>
                            )}

                            {/* Owner Controls vs Customer Controls */}
                            {admin ? (
                              <div className="mt-4 space-y-3 border-t border-white/10 pt-4">
                                <div className="flex flex-wrap items-center gap-2">
                                  <select
                                    aria-label={`Update status for ${q.referenceCode}`}
                                    value={q.status}
                                    disabled={savingId === q.id}
                                    onChange={(e) =>
                                      handleStatusChange(
                                        q,
                                        e.target.value as QuoteStatus
                                      )
                                    }
                                    className="h-10 rounded-xl border border-white/15 bg-[#070B14] px-3 text-xs font-semibold text-white focus:border-[#1C69D4] focus:outline-none"
                                  >
                                    <option value="new">New Request</option>
                                    <option value="contacted">Contacted</option>
                                    <option value="scheduled">Scheduled</option>
                                    <option value="completed">Completed</option>
                                    <option value="cancelled">Cancelled</option>
                                  </select>

                                  {cleanPhone && (
                                    <a
                                      href={replySmsHref}
                                      className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#10B981] px-3.5 text-xs font-bold text-slate-950 hover:bg-[#34D399]"
                                    >
                                      <MessageSquareText className="h-3.5 w-3.5" />
                                      <span>Text Customer</span>
                                    </a>
                                  )}

                                  <button
                                    type="button"
                                    disabled={savingId === q.id}
                                    onClick={() => handleDelete(q.id)}
                                    className="ml-auto inline-flex h-10 cursor-pointer items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] px-3 text-xs font-semibold text-slate-400 hover:border-[#E11D48]/40 hover:text-[#FDA4AF]"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                    <span>Delete</span>
                                  </button>
                                </div>

                                <div className="flex gap-2">
                                  <input
                                    type="text"
                                    placeholder="Private dispatch note (e.g. Confirmed Sun 10am, FCP Euro rotors ready)..."
                                    value={currentNotes}
                                    onChange={(e) =>
                                      setDraftNotes((prev) => ({
                                        ...prev,
                                        [q.id]: e.target.value,
                                      }))
                                    }
                                    className="h-10 flex-1 rounded-xl border border-white/12 bg-[#070B14] px-3 text-xs text-white placeholder:text-slate-500 focus:border-[#1C69D4] focus:outline-none"
                                  />
                                  <button
                                    type="button"
                                    disabled={savingId === q.id}
                                    onClick={() => handleSaveNotes(q)}
                                    className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-[#1C69D4] px-3.5 text-xs font-bold text-white hover:bg-[#2563EB]"
                                  >
                                    {savedToastId === q.id ? (
                                      <>
                                        <Check className="h-3.5 w-3.5" />
                                        <span>Saved</span>
                                      </>
                                    ) : (
                                      <>
                                        <Save className="h-3.5 w-3.5" />
                                        <span>Save</span>
                                      </>
                                    )}
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                                <a
                                  href={`sms:${BUSINESS.phoneRaw}?&body=${encodeURIComponent(
                                    `Hi Christopher, following up on my saved Chibori Auto Works quote ${q.referenceCode} (${q.vehicleSummary}, $${q.finalTotal}).`
                                  )}`}
                                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#1C69D4] px-4 text-xs font-bold text-white hover:bg-[#2563EB]"
                                >
                                  <MessageSquareText className="h-3.5 w-3.5" />
                                  <span>Text Christopher</span>
                                </a>
                                <button
                                  type="button"
                                  disabled={savingId === q.id}
                                  onClick={() => handleDelete(q.id)}
                                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-full px-3 text-xs font-semibold text-slate-400 hover:text-[#FDA4AF]"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                  <span>Remove</span>
                                </button>
                              </div>
                            )}
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
