import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { AnimatePresence, motion } from 'framer-motion';
import { BundleCards } from './components/BundleCards';
import { DispatchInboxModal } from './components/DispatchInboxModal';
import { DrivewayConfigurator } from './components/DrivewayConfigurator';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MaintenanceCalculator } from './components/MaintenanceCalculator';
import { MobileActionBar } from './components/MobileActionBar';
import { Navbar } from './components/Navbar';
import { QuoteSpecSheet } from './components/QuoteSpecSheet';
import { SavingsCalculator } from './components/SavingsCalculator';
import { ServiceAreaChecker } from './components/ServiceAreaChecker';
import { TrustBento } from './components/TrustBento';
import { YouTubeCinemaHub } from './components/YouTubeCinemaHub';
import { OFFICIAL_TOWNS, calculateQuote } from './data/services';
import {
  auth,
  isOwnerAdmin,
  subscribeOwnerNotes,
  subscribeQuotes,
  type SavedQuoteRecord,
} from './lib/firebase';
import { RouterProvider } from './lib/router';
import { useRouter } from './lib/router-context';
import { BmwEuroPage } from './pages/BmwEuroPage';
import { GiftCardsPage } from './pages/GiftCardsPage';
import { GuidesPage } from './pages/GuidesPage';
import { InspectionsPage } from './pages/InspectionsPage';
import { PoliciesPage } from './pages/PoliciesPage';
import { ServicesPage } from './pages/ServicesPage';
import { TownPage } from './pages/TownPage';
import { WarrantyPage } from './pages/WarrantyPage';
import type {
  BundleId,
  EmergencySurchargeId,
  InspectionVariant,
  PartsPreference,
  QuoteState,
  ServiceId,
} from './types/quote';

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
  selectedAddons: [],
  brakeVariant: 'all4',
  batteryVariant: 'standard',
  euroTierVariant: 'tier-15',
  inspectionVariant: 'buyer',
  jackStandOilAddon: false,
  activeBundleId: null,
  secondVehicle: {
    enabled: false,
    label: '',
    serviceId: 'oil-change',
  },
  emergencySurcharge: 'none',
  policyAccepted: false,
  referralCode: '',
  leadSource: '',
  youtubeOptIn: false,
  preferredWindow: 'weekend',
  customerName: '',
  customerPhone: '',
  customerNotes: '',
};

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Chibori Auto Works | Flat-Rate Mobile Mechanic in NW Chicagoland',
  '/warranty': '3-Part Workmanship Warranty | Chibori Auto Works',
  '/policies': 'Business & Driveway Service Policies | Chibori Auto Works',
  '/services': 'Flat-Rate Services & Quick Driveway Add-Ons | Chibori Auto Works',
  '/bmw-euro': 'BMW & European Coding ($65–$120) + Specialty | Chibori Auto Works',
  '/inspections': 'Used-Car Buyer & Seller Inspections ($110) | Chibori Auto Works',
  '/gift-cards': 'Digital Mobile Mechanic Gift Cards | Chibori Auto Works',
  '/guides': 'Paid Digital DIY Guides & Torque Checklists ($5–$15) | Chibori Auto Works',
};

function AppShell() {
  const { pathname, navigate } = useRouter();
  const [quote, setQuote] = useState<QuoteState>(INITIAL_QUOTE);
  const [quoteDrawerOpen, setQuoteDrawerOpen] = useState(false);
  const [dispatchInboxOpen, setDispatchInboxOpen] = useState(false);

  const [user, setUser] = useState<User | null>(null);
  const [savedQuotes, setSavedQuotes] = useState<SavedQuoteRecord[]>([]);
  const [ownerNotesByQuoteId, setOwnerNotesByQuoteId] = useState<
    Record<string, string>
  >({});
  const [quotesLoading, setQuotesLoading] = useState(false);
  const [quotesError, setQuotesError] = useState<string | null>(null);

  const matchedTown = useMemo(
    () => OFFICIAL_TOWNS.find((t) => `/${t.slug}` === pathname) ?? null,
    [pathname]
  );

  // Sync browser tab title per route
  useEffect(() => {
    if (matchedTown) {
      document.title = `Mobile Mechanic in ${matchedTown.name}, ${matchedTown.state} | Chibori Auto Works`;
      return;
    }
    document.title = ROUTE_TITLES[pathname] ?? ROUTE_TITLES['/'];
  }, [pathname, matchedTown]);

  // Scoped auth & realtime listener lifecycle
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

  const goToConfigurator = () => {
    navigate('/#configurator');
  };

  const handleOpenQuote = () => {
    if (window.innerWidth < 1024 || pathname !== '/') {
      setQuoteDrawerOpen(true);
    } else {
      goToConfigurator();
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
    goToConfigurator();
  };

  const handleToggleMultiCar = () => {
    setQuote((prev) => ({
      ...prev,
      secondVehicle: {
        ...prev.secondVehicle,
        enabled: !prev.secondVehicle.enabled,
      },
    }));
    goToConfigurator();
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
    goToConfigurator();
  };

  const handleToggleService = (serviceId: ServiceId) => {
    setQuote((prev) => {
      const exists = prev.selectedServices.includes(serviceId);
      return {
        ...prev,
        selectedServices: exists
          ? prev.selectedServices.filter((s) => s !== serviceId)
          : [...prev.selectedServices, serviceId],
        activeBundleId: null,
      };
    });
  };

  const handleToggleAddon = (addonId: string) => {
    setQuote((prev) => {
      const exists = prev.selectedAddons.includes(addonId);
      return {
        ...prev,
        selectedAddons: exists
          ? prev.selectedAddons.filter((id) => id !== addonId)
          : [...prev.selectedAddons, addonId],
      };
    });
  };

  const handleSelectEmergencySurcharge = (id: EmergencySurchargeId) => {
    setQuote((prev) => ({ ...prev, emergencySurcharge: id }));
  };

  const handleSelectPartsAndQuote = (pref: PartsPreference) => {
    setQuote((prev) => ({ ...prev, partsPreference: pref }));
    goToConfigurator();
  };

  const handleBookCodingPackage = (
    selectedToggles: string[],
    includeBatteryReg: boolean
  ) => {
    setQuote((prev) => {
      const nextServices = new Set<ServiceId>(prev.selectedServices);
      nextServices.add('euro-specialty');
      if (includeBatteryReg) {
        nextServices.add('battery');
      }
      const codingNote =
        selectedToggles.length > 0
          ? `Requested BMW/Euro Coding Unlocks: ${selectedToggles.join(', ')}`
          : prev.customerNotes;
      return {
        ...prev,
        vehicle: {
          ...prev.vehicle,
          make: prev.vehicle.make || 'BMW',
        },
        selectedServices: Array.from(nextServices),
        euroTierVariant: 'coding-package',
        batteryVariant: includeBatteryReg ? 'euro-reg' : prev.batteryVariant,
        customerNotes: codingNote,
        activeBundleId: null,
      };
    });
    goToConfigurator();
  };

  const handleBookInspection = (variant: InspectionVariant) => {
    setQuote((prev) => ({
      ...prev,
      selectedServices: prev.selectedServices.includes('ppi-inspection')
        ? prev.selectedServices
        : [...prev.selectedServices, 'ppi-inspection'],
      inspectionVariant: variant,
      activeBundleId: 'used-car-confidence',
    }));
    goToConfigurator();
  };

  const handleSubmitCarForEpisode = () => {
    setQuote((prev) => ({
      ...prev,
      youtubeOptIn: true,
    }));
    goToConfigurator();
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
    goToConfigurator();
  };

  const renderPage = () => {
    if (pathname === '/warranty') {
      return (
        <WarrantyPage
          partsPreference={quote.partsPreference}
          onSelectPartsAndQuote={handleSelectPartsAndQuote}
        />
      );
    }
    if (pathname === '/policies') {
      return <PoliciesPage />;
    }
    if (pathname === '/services') {
      return (
        <ServicesPage
          selectedServices={quote.selectedServices}
          selectedAddons={quote.selectedAddons}
          emergencySurcharge={quote.emergencySurcharge}
          onToggleService={handleToggleService}
          onToggleAddon={handleToggleAddon}
          onSelectEmergencySurcharge={handleSelectEmergencySurcharge}
          onOpenQuote={() => setQuoteDrawerOpen(true)}
        />
      );
    }
    if (pathname === '/bmw-euro') {
      return <BmwEuroPage onBookCodingPackage={handleBookCodingPackage} />;
    }
    if (pathname === '/inspections') {
      return <InspectionsPage onBookInspection={handleBookInspection} />;
    }
    if (pathname === '/gift-cards') {
      return <GiftCardsPage />;
    }
    if (pathname === '/guides') {
      return <GuidesPage />;
    }
    if (matchedTown) {
      return (
        <TownPage
          town={matchedTown}
          onBuildQuoteForTown={(townName) => handleSelectTownForQuote(townName)}
        />
      );
    }

    // Default Home Page
    return (
      <>
        <Hero onStartQuote={goToConfigurator} />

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
          onBookAhead={goToConfigurator}
        />

        <FAQ />
      </>
    );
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

      <main>{renderPage()}</main>

      <Footer onOpenDispatchInbox={() => setDispatchInboxOpen(true)} />

      <MobileActionBar
        quoteTotal={totals.finalTotal}
        quoteItemCount={totals.itemCount}
        hasCustomQuote={totals.hasCustomQuote}
        onOpenMobileDrawer={() => setQuoteDrawerOpen(true)}
      />

      {/* Global Quote Drawer (Mobile bottom sheet + Subpage desktop modal) */}
      <AnimatePresence>
        {quoteDrawerOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center lg:items-center lg:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuoteDrawerOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="relative z-10 w-full lg:max-w-md lg:overflow-hidden lg:rounded-3xl"
            >
              <QuoteSpecSheet
                quote={quote}
                totals={totals}
                isDrawer
                onCloseDrawer={() => setQuoteDrawerOpen(false)}
                onUpdateQuote={setQuote}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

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

export function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}

export default App;
