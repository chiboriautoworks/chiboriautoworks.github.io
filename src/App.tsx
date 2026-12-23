import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { BundleCards } from './components/BundleCards';
import { DispatchInboxModal } from './components/DispatchInboxModal';
import { DrivewayConfigurator } from './components/DrivewayConfigurator';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MaintenanceCalculator } from './components/MaintenanceCalculator';
import { MobileActionBar } from './components/MobileActionBar';
import { Navbar } from './components/Navbar';
import { SavingsCalculator } from './components/SavingsCalculator';
import { ServiceAreaChecker } from './components/ServiceAreaChecker';
import { TrustBento } from './components/TrustBento';
import { YouTubeCinemaHub } from './components/YouTubeCinemaHub';
import { calculateQuote } from './data/services';
import {
  auth,
  isOwnerAdmin,
  subscribeOwnerNotes,
  subscribeQuotes,
  type SavedQuoteRecord,
} from './lib/firebase';
import type { BundleId, QuoteState, ServiceId } from './types/quote';

const INITIAL_QUOTE: QuoteState = {
  vehicle: {
    year: '2021',
    make: '',
    model: '',
    trim: '',
    town: 'Algonquin',
    customTown: '',
  },
  partsPreference: 'customer-supplied',
  selectedServices: [],
  brakeVariant: 'all4',
  batteryVariant: 'standard',
  euroTierVariant: 'tier-15',
  jackStandOilAddon: false,
  activeBundleId: null,
  secondVehicle: {
    enabled: false,
    label: '',
    serviceId: 'oil-change',
  },
  referralCode: '',
  leadSource: '',
  youtubeOptIn: false,
  preferredWindow: 'weekend',
  customerName: '',
  customerPhone: '',
  customerNotes: '',
};

export function App() {
  const [quote, setQuote] = useState<QuoteState>(INITIAL_QUOTE);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [dispatchInboxOpen, setDispatchInboxOpen] = useState(false);

  const [user, setUser] = useState<User | null>(null);
  const [savedQuotes, setSavedQuotes] = useState<SavedQuoteRecord[]>([]);
  const [ownerNotesByQuoteId, setOwnerNotesByQuoteId] = useState<
    Record<string, string>
  >({});
  const [quotesLoading, setQuotesLoading] = useState(false);
  const [quotesError, setQuotesError] = useState<string | null>(null);

  // Scoped auth & realtime listener lifecycle: attach only when signed in and clean up on sign-out
  useEffect(() => {
    let unsubQuotes: (() => void) | null = null;
    let unsubNotes: (() => void) | null = null;

    const unsubAuth = onAuthStateChanged(auth, (nextUser) => {
      unsubQuotes?.();
      unsubQuotes = null;
      unsubNotes?.();
      unsubNotes = null;
      setUser(nextUser);
      setQuotesError(null);

      if (!nextUser) {
        setSavedQuotes([]);
        setOwnerNotesByQuoteId({});
        setQuotesLoading(false);
        return;
      }

      setQuotesLoading(true);
      unsubQuotes = subscribeQuotes(
        nextUser,
        (items) => {
          setSavedQuotes(items);
          setQuotesLoading(false);
        },
        (err) => {
          setQuotesError(err.message);
          setQuotesLoading(false);
        }
      );

      if (isOwnerAdmin(nextUser)) {
        unsubNotes = subscribeOwnerNotes(nextUser, (notesMap) => {
          setOwnerNotesByQuoteId(notesMap);
        });
      } else {
        setOwnerNotesByQuoteId({});
      }
    });

    return () => {
      unsubQuotes?.();
      unsubNotes?.();
      unsubAuth();
    };
  }, []);

  const totals = useMemo(() => calculateQuote(quote), [quote]);

  const inboxBadgeCount = useMemo(() => {
    if (!user) return 0;
    if (isOwnerAdmin(user)) {
      return savedQuotes.filter((q) => q.status === 'new').length;
    }
    return savedQuotes.length;
  }, [user, savedQuotes]);

  const scrollToConfigurator = () => {
    document
      .getElementById('configurator')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOpenQuote = () => {
    if (window.innerWidth < 1024) {
      setMobileDrawerOpen(true);
    } else {
      scrollToConfigurator();
    }
  };

  const handleApplyBundle = (
    bundleId: BundleId,
    withJackStandOil = false
  ) => {
    setQuote((prev) => {
      if (bundleId === 'driveway-refresh') {
        return {
          ...prev,
          activeBundleId: bundleId,
          selectedServices: ['oil-change', 'air-filter'],
          jackStandOilAddon: false,
        };
      }
      if (bundleId === 'full-stopping-power') {
        return {
          ...prev,
          activeBundleId: bundleId,
          selectedServices: ['brakes'],
          brakeVariant: 'all4',
          jackStandOilAddon: withJackStandOil,
        };
      }
      return {
        ...prev,
        activeBundleId: bundleId,
        selectedServices: ['ppi-inspection'],
        jackStandOilAddon: false,
      };
    });
    scrollToConfigurator();
  };

  const handleToggleMultiCar = () => {
    setQuote((prev) => ({
      ...prev,
      secondVehicle: {
        ...prev.secondVehicle,
        enabled: !prev.secondVehicle.enabled,
      },
    }));
    scrollToConfigurator();
  };

  const handleLoadServiceFromSavings = (
    serviceId: ServiceId,
    all4Brakes = false
  ) => {
    setQuote((prev) => ({
      ...prev,
      selectedServices: prev.selectedServices.includes(serviceId)
        ? prev.selectedServices
        : [...prev.selectedServices, serviceId],
      brakeVariant: all4Brakes ? 'all4' : prev.brakeVariant,
      activeBundleId: null,
    }));
    scrollToConfigurator();
  };

  const handleSubmitCarForEpisode = () => {
    setQuote((prev) => ({
      ...prev,
      youtubeOptIn: true,
    }));
    scrollToConfigurator();
  };

  const handleSelectTownForQuote = (townName: string, customTown?: string) => {
    setQuote((prev) => ({
      ...prev,
      vehicle: {
        ...prev.vehicle,
        town: townName,
        customTown: customTown ?? prev.vehicle.customTown,
      },
    }));
    scrollToConfigurator();
  };

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-900">
      <Navbar
        quoteItemCount={totals.itemCount}
        quoteTotal={totals.finalTotal}
        hasCustomQuote={totals.hasCustomQuote}
        user={user}
        inboxBadgeCount={inboxBadgeCount}
        onOpenQuote={handleOpenQuote}
        onOpenDispatchInbox={() => setDispatchInboxOpen(true)}
      />

      <main>
        <Hero onStartQuote={scrollToConfigurator} />

        <TrustBento />

        <BundleCards
          activeBundleId={quote.activeBundleId}
          secondVehicleEnabled={quote.secondVehicle.enabled}
          onSelectBundle={handleApplyBundle}
          onToggleMultiCar={handleToggleMultiCar}
        />

        <DrivewayConfigurator
          quote={quote}
          totals={totals}
          user={user}
          mobileDrawerOpen={mobileDrawerOpen}
          onCloseMobileDrawer={() => setMobileDrawerOpen(false)}
          onOpenDispatchInbox={() => setDispatchInboxOpen(true)}
          onUpdateQuote={setQuote}
          onApplyBundle={handleApplyBundle}
        />

        <SavingsCalculator
          onLoadServiceFromSavings={handleLoadServiceFromSavings}
        />

        <YouTubeCinemaHub
          onSubmitCarForEpisode={handleSubmitCarForEpisode}
        />

        <ServiceAreaChecker
          selectedTown={quote.vehicle.town}
          onSelectTownForQuote={handleSelectTownForQuote}
        />

        <MaintenanceCalculator
          user={user}
          onBookAhead={scrollToConfigurator}
        />

        <FAQ />
      </main>

      <Footer onOpenDispatchInbox={() => setDispatchInboxOpen(true)} />

      <MobileActionBar
        quoteTotal={totals.finalTotal}
        quoteItemCount={totals.itemCount}
        hasCustomQuote={totals.hasCustomQuote}
        onOpenMobileDrawer={() => setMobileDrawerOpen(true)}
      />

      <DispatchInboxModal
        open={dispatchInboxOpen}
        onClose={() => setDispatchInboxOpen(false)}
        user={user}
        quotes={savedQuotes}
        ownerNotesByQuoteId={ownerNotesByQuoteId}
        loading={quotesLoading}
        error={quotesError}
      />
    </div>
  );
}

export default App;
