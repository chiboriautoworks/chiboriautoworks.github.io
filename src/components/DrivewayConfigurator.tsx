import { useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  CalendarClock,
  CarFront,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  ExternalLink,
  Film,
  Inbox,
  Mail,
  MapPin,
  Megaphone,
  MessageSquareText,
  Package,
  Plus,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Tag,
  Wrench,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BUNDLES,
  BUSINESS,
  LEAD_SOURCE_OPTIONS,
  OFFICIAL_TOWNS,
  POPULAR_MAKES,
  SECOND_VEHICLE_JOBS,
  SERVICES,
  TIME_WINDOWS,
  WORKMANSHIP_GUARANTEE,
  buildQuoteSummaryText,
  isEuroMake,
  submitQuoteToWebhook,
} from '../data/services';
import { createQuoteRecord, signInWithGoogle } from '../lib/firebase';
import type {
  BatteryVariant,
  BrakeVariant,
  BundleId,
  EuroTierVariant,
  PartsPreference,
  QuoteState,
  QuoteTotals,
  ServiceId,
  TimeWindowId,
} from '../types/quote';
import { MotorsportRule } from './MotorsportRule';

interface DrivewayConfiguratorProps {
  quote: QuoteState;
  totals: QuoteTotals;
  user: User | null;
  mobileDrawerOpen: boolean;
  onCloseMobileDrawer: () => void;
  onOpenDispatchInbox: () => void;
  onUpdateQuote: (updater: (prev: QuoteState) => QuoteState) => void;
  onApplyBundle: (bundleId: BundleId, withJackStandOil?: boolean) => void;
}

const YEARS = Array.from({ length: 33 }, (_, i) => String(2027 - i));

export function DrivewayConfigurator({
  quote,
  totals,
  user,
  mobileDrawerOpen,
  onCloseMobileDrawer,
  onOpenDispatchInbox,
  onUpdateQuote,
  onApplyBundle,
}: DrivewayConfiguratorProps) {
  const [submitting, setSubmitting] = useState(false);
  const [savingToInbox, setSavingToInbox] = useState(false);
  const [savedRefCode, setSavedRefCode] = useState<string | null>(null);
  const [saveAuthFallback, setSaveAuthFallback] = useState<{
    message: string;
    url: string;
  } | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    mode: 'webhook' | 'local-ready';
    ok: boolean;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const euroDetected = useMemo(
    () => isEuroMake(quote.vehicle.make),
    [quote.vehicle.make]
  );

  const summaryText = useMemo(
    () => buildQuoteSummaryText(quote, totals),
    [quote, totals]
  );

  const smsHref = useMemo(() => {
    const encoded = encodeURIComponent(summaryText);
    return `sms:${BUSINESS.phoneRaw}?&body=${encoded}`;
  }, [summaryText]);

  const mailtoHref = useMemo(() => {
    const vehicleTitle = [
      quote.vehicle.year,
      quote.vehicle.make,
      quote.vehicle.model,
    ]
      .filter(Boolean)
      .join(' ');
    const subject = encodeURIComponent(
      `Instant Driveway Quote Request${vehicleTitle ? ` — ${vehicleTitle}` : ''} ($${totals.finalTotal})`
    );
    const body = encodeURIComponent(summaryText);
    return `mailto:${BUSINESS.email}?subject=${subject}&body=${body}`;
  }, [quote.vehicle, totals.finalTotal, summaryText]);

  const hasService = (id: ServiceId) => quote.selectedServices.includes(id);

  const toggleService = (id: ServiceId) => {
    onUpdateQuote((prev) => {
      const exists = prev.selectedServices.includes(id);
      const nextServices = exists
        ? prev.selectedServices.filter((s) => s !== id)
        : [...prev.selectedServices, id];

      let nextBatteryVariant = prev.batteryVariant;
      if (!exists && id === 'battery' && isEuroMake(prev.vehicle.make)) {
        nextBatteryVariant = 'euro-reg';
      }

      let nextJackStand = prev.jackStandOilAddon;
      if (!exists && id === 'oil-change') {
        nextJackStand = false;
      }
      if (exists && id === 'brakes') {
        nextJackStand = false;
      }

      return {
        ...prev,
        selectedServices: nextServices,
        batteryVariant: nextBatteryVariant,
        jackStandOilAddon: nextJackStand,
        activeBundleId: null,
      };
    });
    setSubmittedResult(null);
  };

  const setBrakeVariant = (variant: BrakeVariant) => {
    onUpdateQuote((prev) => ({
      ...prev,
      selectedServices: prev.selectedServices.includes('brakes')
        ? prev.selectedServices
        : [...prev.selectedServices, 'brakes'],
      brakeVariant: variant,
      jackStandOilAddon: variant === 'all4' ? prev.jackStandOilAddon : false,
    }));
    setSubmittedResult(null);
  };

  const setBatteryVariant = (variant: BatteryVariant) => {
    onUpdateQuote((prev) => ({
      ...prev,
      selectedServices: prev.selectedServices.includes('battery')
        ? prev.selectedServices
        : [...prev.selectedServices, 'battery'],
      batteryVariant: variant,
    }));
    setSubmittedResult(null);
  };

  const setEuroTierVariant = (variant: EuroTierVariant) => {
    onUpdateQuote((prev) => ({
      ...prev,
      selectedServices: prev.selectedServices.includes('euro-specialty')
        ? prev.selectedServices
        : [...prev.selectedServices, 'euro-specialty'],
      euroTierVariant: variant,
    }));
    setSubmittedResult(null);
  };

  const handleSaveToDispatchInbox = async () => {
    setSavingToInbox(true);
    setSaveAuthFallback(null);
    try {
      let activeUser = user;
      if (!activeUser) {
        const res = await signInWithGoogle();
        if (!res.user) {
          if (res.needsExternalWindow && res.errorMessage) {
            setSaveAuthFallback({
              message: res.errorMessage,
              url: res.standaloneUrl,
            });
          }
          return;
        }
        activeUser = res.user;
      }

      const saved = await createQuoteRecord(activeUser, quote, totals);
      setSavedRefCode(saved.referenceCode);
      setSubmittedResult((prev) => prev ?? { mode: 'local-ready', ok: true });
    } finally {
      setSavingToInbox(false);
    }
  };

  const handleGenerateQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSaveAuthFallback(null);
    try {
      const res = await submitQuoteToWebhook(quote, totals);
      if (user) {
        const saved = await createQuoteRecord(user, quote, totals);
        setSavedRefCode(saved.referenceCode);
      } else {
        setSavedRefCode(null);
      }
      setSubmittedResult({ mode: res.mode, ok: res.ok });
    } finally {
      setSubmitting(false);
    }
    const el = document.getElementById('quote-submission-result');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  // Contextual in-cart upsell conditions
  const showOilAirFilterUpsell =
    hasService('oil-change') && !hasService('air-filter');
  const showSingleAxleUpgrade =
    hasService('brakes') && quote.brakeVariant !== 'all4';
  const showJackStandOilUpsell =
    hasService('brakes') &&
    quote.brakeVariant === 'all4' &&
    !hasService('oil-change') &&
    !quote.jackStandOilAddon;
  const showObdCreditReassurance = hasService('obd-scan');

  const townDisplay =
    quote.vehicle.town === 'Other Nearby Town'
      ? quote.vehicle.customTown.trim() || 'Other NW Chicagoland Town'
      : quote.vehicle.town || 'Select your town';

  const vehicleDisplay = [
    quote.vehicle.year,
    quote.vehicle.make,
    quote.vehicle.model,
    quote.vehicle.trim,
  ]
    .map((s) => s.trim())
    .filter(Boolean)
    .join(' ');

  const renderQuoteSpecSheet = (isDrawer = false) => (
    <div
      role={isDrawer ? 'dialog' : undefined}
      aria-modal={isDrawer ? true : undefined}
      aria-label={isDrawer ? 'Your Live Driveway Quote' : undefined}
      className={
        isDrawer
          ? 'flex max-h-[86vh] flex-col overflow-hidden rounded-t-3xl border-t border-white/15 bg-[#0B1120] text-white shadow-2xl [color-scheme:dark]'
          : 'slate-card sticky top-20 overflow-hidden rounded-3xl p-5 text-white'
      }
    >
      {isDrawer && (
        <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <ReceiptText className="h-5 w-5 text-[#0EA5E9]" />
            <div>
              <h3 className="font-display text-base font-bold text-white">
                Your Live Driveway Quote
              </h3>
              <p className="text-xs text-slate-400">
                Flat-rate labor · Pay only when complete
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close quote drawer"
            onClick={onCloseMobileDrawer}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-slate-200 hover:bg-white/15"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* Scrollable Body (vehicle details + line items + guarantee) */}
      <div className={isDrawer ? 'no-scrollbar flex-1 overflow-y-auto px-5 py-4' : ''}>
        {!isDrawer && (
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0EA5E9]">
                Live Build Sheet
              </p>
              <h3 className="font-display mt-0.5 text-lg font-bold text-white">
                Driveway Quote Summary
              </h3>
            </div>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200 tabular-nums">
              {totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'}
            </span>
          </div>
        )}

        {/* Vehicle & Town Pill Summary */}
        <div className={`${isDrawer ? '' : 'mt-3.5'} space-y-1.5 rounded-2xl border border-white/[0.08] bg-[#070B14]/70 p-3 text-xs`}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-400">Vehicle</span>
            <span className="truncate font-semibold text-white">
              {vehicleDisplay || 'Enter Year / Make / Model'}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-400">Service Town</span>
            <span className="font-semibold text-white">{townDisplay}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-400">Parts Mode</span>
            <span className="font-semibold text-[#34D399]">
              {quote.partsPreference === 'customer-supplied'
                ? 'Your Parts ($0 Markup)'
                : 'OEM Receipt Cost ($0)'}
            </span>
          </div>
          {quote.leadSource && (
            <div className="flex items-center justify-between gap-2 border-t border-white/[0.08] pt-1.5">
              <span className="text-slate-400">Heard Via</span>
              <span className="font-semibold text-slate-200">
                {quote.leadSource}
              </span>
            </div>
          )}
          {quote.referralCode.trim() && (
            <div className="flex items-center justify-between gap-2 border-t border-white/[0.08] pt-1.5">
              <span className="text-slate-400">Referral Code</span>
              <span className="rounded bg-[#1C69D4]/25 px-2 py-0.5 font-mono text-[11px] font-bold text-[#60A5FA]">
                {quote.referralCode.trim().toUpperCase()}
              </span>
            </div>
          )}
          {quote.youtubeOptIn && (
            <div className="flex items-center justify-between gap-2 border-t border-white/[0.08] pt-1.5">
              <span className="text-slate-400">ChiBori Garage YT</span>
              <span className="font-semibold text-[#FB7185]">
                Opted In (+Free Health Summary)
              </span>
            </div>
          )}
        </div>

        {/* Itemized Line Items */}
        <div className="mt-3.5">
          {totals.lineItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-4 text-center">
              <p className="text-sm font-medium text-slate-200">
                Your quote cart is empty
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Tap a curated bundle or pick any flat-rate service to see your
                instant driveway total.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-white/[0.08]">
              {totals.lineItems.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start justify-between gap-3 py-2.5"
                >
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-semibold ${
                        item.isCredit ? 'text-[#34D399]' : 'text-white'
                      }`}
                    >
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 text-sm font-bold tabular-nums ${
                      item.isCredit
                        ? 'text-[#34D399]'
                        : item.isCustomQuote
                          ? 'text-[#0EA5E9]'
                          : 'text-white'
                    }`}
                  >
                    {item.isCustomQuote
                      ? 'Custom'
                      : item.amount < 0
                        ? `-$${Math.abs(item.amount)}`
                        : `$${item.amount}`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Workmanship Guarantee Inside Quote Sheet & Mobile Drawer */}
        <div className="mt-3.5 rounded-2xl border border-[#10B981]/25 bg-[#10B981]/[0.07] p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#34D399]">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            <span>{WORKMANSHIP_GUARANTEE.badge}</span>
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
            {WORKMANSHIP_GUARANTEE.fullText}
          </p>
        </div>
      </div>

      {/* Pinned Total & 1-Tap Action Footer */}
      <div
        className={
          isDrawer
            ? 'shrink-0 border-t border-white/10 bg-[#070B14] px-5 pb-4 pt-3'
            : 'mt-3.5'
        }
      >
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
          {totals.savingsTotal > 0 && (
            <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[#34D399]">
              <span>Limited-Time &amp; Bundle Savings</span>
              <span className="tabular-nums">-${totals.savingsTotal}</span>
            </div>
          )}
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-slate-300">
                Estimated Flat Labor
              </p>
              {totals.estimatedHours > 0 && (
                <p className="text-[11px] text-slate-400 tabular-nums">
                  Est. driveway time: ~{totals.estimatedHours} hrs
                </p>
              )}
            </div>
            <div className="text-right">
              <span className="font-display text-3xl font-extrabold text-white tabular-nums">
                ${totals.finalTotal}
                {totals.hasCustomQuote ? '+' : ''}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-3 space-y-2">
          <a
            href={smsHref}
            id={isDrawer ? 'drawer-send-sms' : 'sidebar-send-sms'}
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#1C69D4] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#2563EB] active:scale-[0.98]"
          >
            <MessageSquareText className="h-4 w-4" />
            <span>Send Quote via Text (SMS)</span>
          </a>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={mailtoHref}
              id={isDrawer ? 'drawer-send-email' : 'sidebar-send-email'}
              className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-2 text-xs font-semibold text-slate-100 transition-colors hover:bg-white/[0.1]"
            >
              <Mail className="h-3.5 w-3.5 text-[#0EA5E9]" />
              <span>Send Email</span>
            </a>

            <button
              type="button"
              onClick={handleCopySummary}
              className="flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-2 text-xs font-semibold text-slate-100 transition-colors hover:bg-white/[0.1]"
            >
              {copied ? (
                <>
                  <ClipboardCheck className="h-3.5 w-3.5 text-[#34D399]" />
                  <span className="text-[#34D399]">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-300" />
                  <span>Copy Summary</span>
                </>
              )}
            </button>
          </div>

          {isDrawer && (
            <button
              type="button"
              onClick={() => {
                onCloseMobileDrawer();
                document
                  .getElementById('configurator')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex min-h-[36px] w-full cursor-pointer items-center justify-center rounded-full text-xs font-semibold text-slate-300 hover:text-white"
            >
              Edit Services in Configurator
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="configurator"
      className="obsidian-surface relative scroll-mt-20 py-12 text-white sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Configurator Header */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <MotorsportRule size="md" />
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0EA5E9]">
              Interactive Driveway Configurator
            </span>
          </div>
          <h2 className="font-display mt-2.5 text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl">
            Build Your Exact Flat-Rate Quote in 60 Seconds.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
            Pick your vehicle, parts choice, flat-rate services, and driveway
            window—then send straight to Christopher via 1-tap Text or Email.
          </p>
        </div>

        {/* Main 2-Column Configurator + Sticky Build Sheet */}
        <form
          onSubmit={handleGenerateQuote}
          className="mt-8 grid items-start gap-6 lg:grid-cols-12"
        >
          {/* Left 8 Columns: 5-Step Flow */}
          <div className="space-y-5 lg:col-span-8">
            {/* STEP 1: Vehicle & Location Selector */}
            <div className="slate-card rounded-3xl p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1C69D4] text-xs font-bold text-white tabular-nums">
                  1
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Vehicle &amp; Service Location
                  </h3>
                  <p className="text-xs text-slate-400">
                    Tell us what you drive and which NW Chicagoland driveway
                    we&apos;re rolling into.
                  </p>
                </div>
              </div>

              {/* Vehicle Inputs */}
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label
                    htmlFor="veh-year"
                    className="mb-1 block text-xs font-medium text-slate-300"
                  >
                    Year
                  </label>
                  <select
                    id="veh-year"
                    value={quote.vehicle.year}
                    onChange={(e) =>
                      onUpdateQuote((p) => ({
                        ...p,
                        vehicle: { ...p.vehicle, year: e.target.value },
                      }))
                    }
                    className="h-11 w-full rounded-xl border border-white/12 bg-[#070B14] px-3 text-sm text-white focus:border-[#1C69D4] focus:outline-none"
                  >
                    <option value="">Select Year</option>
                    {YEARS.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="veh-make"
                    className="mb-1 block text-xs font-medium text-slate-300"
                  >
                    Make
                  </label>
                  <input
                    id="veh-make"
                    list="chibori-makes-list"
                    type="text"
                    placeholder="e.g. BMW, Honda"
                    value={quote.vehicle.make}
                    onChange={(e) =>
                      onUpdateQuote((p) => ({
                        ...p,
                        vehicle: { ...p.vehicle, make: e.target.value },
                      }))
                    }
                    className="h-11 w-full rounded-xl border border-white/12 bg-[#070B14] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#1C69D4] focus:outline-none"
                  />
                  <datalist id="chibori-makes-list">
                    {POPULAR_MAKES.map((m) => (
                      <option key={m} value={m} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label
                    htmlFor="veh-model"
                    className="mb-1 block text-xs font-medium text-slate-300"
                  >
                    Model
                  </label>
                  <input
                    id="veh-model"
                    type="text"
                    placeholder="e.g. 540i, CR-V"
                    value={quote.vehicle.model}
                    onChange={(e) =>
                      onUpdateQuote((p) => ({
                        ...p,
                        vehicle: { ...p.vehicle, model: e.target.value },
                      }))
                    }
                    className="h-11 w-full rounded-xl border border-white/12 bg-[#070B14] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#1C69D4] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="veh-trim"
                    className="mb-1 block text-xs font-medium text-slate-300"
                  >
                    Trim / Engine
                  </label>
                  <input
                    id="veh-trim"
                    type="text"
                    placeholder="e.g. M-Sport, AWD"
                    value={quote.vehicle.trim}
                    onChange={(e) =>
                      onUpdateQuote((p) => ({
                        ...p,
                        vehicle: { ...p.vehicle, trim: e.target.value },
                      }))
                    }
                    className="h-11 w-full rounded-xl border border-white/12 bg-[#070B14] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#1C69D4] focus:outline-none"
                  />
                </div>
              </div>

              {/* Quick Make Chips */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-[11px] font-medium text-slate-400">
                  Quick tap:
                </span>
                {['BMW', 'Audi', 'Mercedes-Benz', 'Porsche', 'VW', 'Toyota', 'Honda', 'Ford'].map(
                  (quickMake) => {
                    const active =
                      quote.vehicle.make.toLowerCase() ===
                      quickMake.toLowerCase();
                    return (
                      <button
                        key={quickMake}
                        type="button"
                        onClick={() =>
                          onUpdateQuote((p) => ({
                            ...p,
                            vehicle: { ...p.vehicle, make: quickMake },
                          }))
                        }
                        className={`min-h-[32px] cursor-pointer rounded-full px-3 text-xs font-medium transition-colors ${
                          active
                            ? 'bg-[#1C69D4] text-white'
                            : 'bg-white/[0.06] text-slate-300 hover:bg-white/[0.12] hover:text-white'
                        }`}
                      >
                        {quickMake}
                      </button>
                    );
                  }
                )}
              </div>

              {/* Smart BMW / European Auto-Detection Banner */}
              <AnimatePresence>
                {euroDetected && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                    exit={{ opacity: 0, y: -8, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div
                      id="euro-detected-badge"
                      className="mt-4 flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#1C69D4]/45 bg-[#1C69D4]/15 p-3.5 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1C69D4] text-white">
                          <ShieldCheck className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm font-bold text-white">
                              BMW / European Specialty Available
                            </p>
                            <span className="rounded-full bg-[#0EA5E9]/20 px-2 py-0.5 text-[11px] font-semibold text-[#7DD3FC]">
                              Auto-Detected: {quote.vehicle.make}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-200">
                            BimmerCode / BimmerLink coding, Launch X431 Euro
                            module resets &amp; AGM battery registration ($85)
                            ready in your driveway.
                          </p>
                        </div>
                      </div>
                      {!hasService('euro-specialty') && (
                        <button
                          type="button"
                          onClick={() => toggleService('euro-specialty')}
                          className="min-h-[38px] shrink-0 cursor-pointer rounded-full bg-white px-3.5 text-xs font-bold text-[#070B14] transition-colors hover:bg-slate-100"
                        >
                          + Add Euro Tier
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Town Selector Pills */}
              <div className="mt-5 border-t border-white/[0.08] pt-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-300">
                  <MapPin className="h-3.5 w-3.5 text-[#0EA5E9]" />
                  <span>Select Your NW Chicagoland Town</span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {[
                    ...OFFICIAL_TOWNS.map((t) => t.name),
                    'Other Nearby Town',
                  ].map((townName) => {
                    const selected = quote.vehicle.town === townName;
                    return (
                      <button
                        key={townName}
                        type="button"
                        id={`config-town-${townName.toLowerCase().replace(/\s+/g, '-')}`}
                        onClick={() =>
                          onUpdateQuote((p) => ({
                            ...p,
                            vehicle: { ...p.vehicle, town: townName },
                          }))
                        }
                        className={`min-h-[40px] cursor-pointer rounded-full px-3.5 text-xs font-semibold transition-all sm:text-sm ${
                          selected
                            ? 'bg-[#1C69D4] text-white shadow-sm shadow-[#1C69D4]/40'
                            : 'border border-white/10 bg-[#070B14]/80 text-slate-300 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        {townName}
                      </button>
                    );
                  })}
                </div>

                {quote.vehicle.town === 'Other Nearby Town' && (
                  <div className="mt-3 max-w-sm">
                    <label
                      htmlFor="custom-town-input"
                      className="mb-1 block text-xs text-slate-400"
                    >
                      Enter your nearby Illinois town or ZIP
                    </label>
                    <input
                      id="custom-town-input"
                      type="text"
                      placeholder="e.g. Cary, Palatine, Dundee, McHenry"
                      value={quote.vehicle.customTown}
                      onChange={(e) =>
                        onUpdateQuote((p) => ({
                          ...p,
                          vehicle: { ...p.vehicle, customTown: e.target.value },
                        }))
                      }
                      className="h-11 w-full rounded-xl border border-white/15 bg-[#070B14] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#1C69D4] focus:outline-none"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* STEP 2: Parts Preference Toggle */}
            <div className="slate-card rounded-3xl p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1C69D4] text-xs font-bold text-white tabular-nums">
                  2
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Parts Preference ($0 Markup Either Way)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Bring your own oil, pads, or rotors—or let Christopher pick
                    up OEM/spec parts at exact store receipt cost.
                  </p>
                </div>
              </div>

              <div
                role="radiogroup"
                aria-label="Parts Preference"
                className="mt-4 grid gap-2 rounded-2xl border border-white/10 bg-[#070B14] p-1.5 sm:grid-cols-2"
              >
                {(
                  [
                    {
                      id: 'customer-supplied' as PartsPreference,
                      title: "I'll Supply My Own Parts ($0 Markup)",
                      sub: 'Zero surcharge — labor-only workmanship coverage.',
                    },
                    {
                      id: 'source-oem' as PartsPreference,
                      title: 'Source OEM/Spec Parts for Me (Receipt Cost — $0 Markup)',
                      sub: 'Exact receipt cost — carries manufacturer parts warranty.',
                    },
                  ] as const
                ).map((option) => {
                  const active = quote.partsPreference === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      id={`parts-option-${option.id}`}
                      onClick={() =>
                        onUpdateQuote((p) => ({
                          ...p,
                          partsPreference: option.id,
                        }))
                      }
                      className="relative min-h-[68px] cursor-pointer rounded-xl px-4 py-3 text-left transition-colors"
                    >
                      {active && (
                        <motion.span
                          layoutId="parts-segmented-pill"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-xl bg-[#1C69D4] shadow-md shadow-[#1C69D4]/30"
                        />
                      )}
                      <span className="relative z-10 flex items-start gap-2.5">
                        <Package
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            active ? 'text-white' : 'text-slate-400'
                          }`}
                        />
                        <span>
                          <span
                            className={`block text-sm font-bold leading-snug ${
                              active ? 'text-white' : 'text-slate-200'
                            }`}
                          >
                            {option.title}
                          </span>
                          <span
                            className={`mt-0.5 block text-xs ${
                              active ? 'text-blue-100' : 'text-slate-400'
                            }`}
                          >
                            {option.sub}
                          </span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 3: Service Selection + Dynamic Upsells & Bundles (Compact 2-Col Grid) */}
            <div className="slate-card rounded-3xl p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1C69D4] text-xs font-bold text-white tabular-nums">
                  3
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Select Flat-Rate Services or Bundles
                  </h3>
                  <p className="text-xs text-slate-400">
                    Tap any bundle or service card below to add it to your live
                    quote.
                  </p>
                </div>
              </div>

              {/* 1-Click Bundle Quick Bar */}
              <div className="mt-4 rounded-2xl border border-white/[0.08] bg-[#070B14]/75 p-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  1-Click Bundles
                </p>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  {BUNDLES.map((b) => {
                    const active = quote.activeBundleId === b.id;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => onApplyBundle(b.id)}
                        className={`flex min-h-[46px] cursor-pointer flex-col items-start justify-center rounded-xl border px-3 py-2 text-left transition-all ${
                          active
                            ? 'border-[#0EA5E9] bg-[#1C69D4]/25 text-white'
                            : 'border-white/10 bg-white/[0.03] text-slate-200 hover:border-white/25 hover:bg-white/[0.07]'
                        }`}
                      >
                        <span className="flex w-full items-center justify-between gap-1 text-xs font-bold">
                          <span className="truncate">{b.name}</span>
                          <span className="flex items-baseline gap-1 tabular-nums">
                            {b.regularPrice > b.bundlePrice && b.id === 'full-stopping-power' && (
                              <span className="text-[10px] font-normal text-slate-400 line-through">
                                ${b.regularPrice}
                              </span>
                            )}
                            <span className="text-[#34D399]">{b.priceDisplay}</span>
                          </span>
                        </span>
                        <span className="mt-0.5 text-[11px] text-slate-400">
                          {b.savingsNote}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 7 Approved Flat-Rate Service Cards in Compact Responsive Grid */}
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {SERVICES.map((service) => {
                  const selected = hasService(service.id);
                  const isBundledAirFilter =
                    service.id === 'air-filter' && hasService('oil-change');
                  const isWide = service.id === 'brakes';

                  return (
                    <div
                      key={service.id}
                      className={`rounded-2xl border p-4 transition-all ${
                        isWide ? 'md:col-span-2' : ''
                      } ${
                        selected
                          ? 'border-[#1C69D4] bg-[#1C69D4]/[0.14]'
                          : 'border-white/[0.09] bg-[#070B14]/70 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2.5">
                        <button
                          type="button"
                          id={`service-toggle-${service.id}`}
                          onClick={() => toggleService(service.id)}
                          className="flex flex-1 cursor-pointer items-start gap-3 text-left"
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                              selected
                                ? 'border-[#1C69D4] bg-[#1C69D4] text-white'
                                : 'border-white/25 bg-white/[0.04] text-transparent'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-display text-sm font-bold text-white">
                                {service.name}
                              </span>
                              {service.badge && (
                                <span className="rounded-full bg-[#E11D48]/25 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#FDA4AF]">
                                  {service.badge}
                                </span>
                              )}
                              {isBundledAirFilter && (
                                <span className="rounded-full bg-[#10B981]/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#34D399]">
                                  $25 Bundled (-$10)
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-slate-300">
                              {service.description}
                            </p>
                          </div>
                        </button>

                        <div className="shrink-0 text-right">
                          <p className="font-display text-sm font-extrabold text-white tabular-nums sm:text-base">
                            {isBundledAirFilter ? '$25' : service.priceDisplay}
                          </p>
                          <p className="text-[11px] text-slate-400">
                            {service.durationLabel} · {service.partsNote}
                          </p>
                        </div>
                      </div>

                      {/* Inline Option Pickers for Brakes, Battery & Euro Specialty */}
                      {service.id === 'brakes' && (
                        <div className="mt-3 flex flex-wrap gap-2 border-t border-white/[0.08] pt-3 pl-8">
                          {(
                            [
                              { id: 'front' as BrakeVariant, label: 'Front Axle · $210' },
                              { id: 'rear' as BrakeVariant, label: 'Rear Axle · $210' },
                              {
                                id: 'all4' as BrakeVariant,
                                label: 'All 4 Wheels · $400 (Reg. $450 · Save $50)',
                              },
                            ] as const
                          ).map((opt) => {
                            const active =
                              selected && quote.brakeVariant === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                id={`brake-variant-${opt.id}`}
                                onClick={() => setBrakeVariant(opt.id)}
                                className={`min-h-[36px] cursor-pointer rounded-full px-3.5 text-xs font-semibold transition-all tabular-nums ${
                                  active
                                    ? 'bg-white text-slate-950'
                                    : 'border border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/[0.1]'
                                }`}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {service.id === 'battery' && (
                        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-3 pl-8">
                          {(
                            [
                              {
                                id: 'standard' as BatteryVariant,
                                label: 'Standard · $65',
                              },
                              {
                                id: 'euro-reg' as BatteryVariant,
                                label: 'BMW / Euro Reg · $85',
                              },
                            ] as const
                          ).map((opt) => {
                            const active =
                              selected && quote.batteryVariant === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                id={`battery-variant-${opt.id}`}
                                onClick={() => setBatteryVariant(opt.id)}
                                className={`min-h-[34px] cursor-pointer rounded-full px-3 text-xs font-semibold transition-all tabular-nums ${
                                  active
                                    ? 'bg-white text-slate-950'
                                    : 'border border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/[0.1]'
                                }`}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {service.id === 'euro-specialty' && (
                        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-3 pl-8">
                          {(
                            [
                              {
                                id: 'tier-15' as EuroTierVariant,
                                label: 'Euro Tier · +$15',
                              },
                              {
                                id: 'tier-25' as EuroTierVariant,
                                label: 'Euro Plus · +$25',
                              },
                              {
                                id: 'coding-quote' as EuroTierVariant,
                                label: 'BimmerCode Custom',
                              },
                            ] as const
                          ).map((opt) => {
                            const active =
                              selected && quote.euroTierVariant === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                id={`euro-variant-${opt.id}`}
                                onClick={() => setEuroTierVariant(opt.id)}
                                className={`min-h-[34px] cursor-pointer rounded-full px-3 text-xs font-semibold transition-all tabular-nums ${
                                  active
                                    ? 'bg-white text-slate-950'
                                    : 'border border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/[0.1]'
                                }`}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* SMART CONTEXTUAL IN-CART UPSELLS */}
              <div className="mt-3.5 space-y-2.5">
                <AnimatePresence>
                  {showOilAirFilterUpsell && (
                    <motion.div
                      key="upsell-air-filter"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#0EA5E9]/35 bg-[#0EA5E9]/[0.1] p-3.5 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-start gap-2.5">
                        <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#0EA5E9]" />
                        <div>
                          <p className="text-sm font-bold text-white">
                            Add Cabin Air Filter while I&apos;m already at your car
                          </p>
                          <p className="mt-0.5 text-xs text-slate-200">
                            Normally +$35 — drops to{' '}
                            <strong className="text-[#34D399]">
                              +$25 ($100 Driveway Refresh bundle)
                            </strong>{' '}
                            and saves $60+ vs. quick-lube shops.
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        id="upsell-add-cabin-filter"
                        onClick={() => onApplyBundle('driveway-refresh')}
                        className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 text-xs font-bold text-slate-950 transition-colors hover:bg-slate-100"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add for +$25</span>
                      </button>
                    </motion.div>
                  )}

                  {showSingleAxleUpgrade && (
                    <motion.div
                      key="upsell-all4-brakes"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#E11D48]/35 bg-[#E11D48]/[0.1] p-3.5 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-start gap-2.5">
                        <Wrench className="mt-0.5 h-5 w-5 shrink-0 text-[#FB7185]" />
                        <div>
                          <p className="text-sm font-bold text-white">
                            Upgrade to All 4 Wheels &amp; Save $50 ($400 Limited-Time — Reg. $450)
                          </p>
                          <p className="mt-0.5 text-xs text-slate-200">
                            Knock out front &amp; rear pads + rotors in one
                            visit with full slide-pin service and torque
                            verification.
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        id="upsell-upgrade-all4"
                        onClick={() => setBrakeVariant('all4')}
                        className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#E11D48] px-4 text-xs font-bold text-white transition-colors hover:bg-[#BE123C]"
                      >
                        <span>Upgrade to $400</span>
                      </button>
                    </motion.div>
                  )}

                  {showJackStandOilUpsell && (
                    <motion.div
                      key="upsell-jackstand-oil"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#10B981]/35 bg-[#10B981]/[0.1] p-3.5 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-start gap-2.5">
                        <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#34D399]" />
                        <div>
                          <p className="text-sm font-bold text-white">
                            + Add Oil Change While on Jack Stands for $65 (Save $10)
                          </p>
                          <p className="mt-0.5 text-xs text-slate-200">
                            Your car is already safely lifted for 4-wheel
                            brakes—bundle an oil &amp; filter change for $65
                            instead of $75.
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        id="upsell-jackstand-oil-btn"
                        onClick={() =>
                          onUpdateQuote((p) => ({
                            ...p,
                            jackStandOilAddon: true,
                          }))
                        }
                        className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#10B981] px-4 text-xs font-bold text-slate-950 transition-colors hover:bg-[#34D399]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add Oil for $65</span>
                      </button>
                    </motion.div>
                  )}

                  {showObdCreditReassurance && (
                    <motion.div
                      key="reassurance-obd-credit"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex items-center gap-2.5 rounded-2xl border border-[#10B981]/30 bg-[#10B981]/[0.08] px-4 py-2.5 text-xs text-emerald-100"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#34D399]" />
                      <span>
                        <strong className="font-bold text-white">
                          $25 of this scan is automatically credited if you book
                          the repair.
                        </strong>{' '}
                        {totals.scanCreditApplied
                          ? 'Credit is already applied (-$25) in your live total!'
                          : 'Add any repair service now or book it after your scan to redeem.'}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* MULTI-CAR HOUSEHOLD SAVER TOGGLE */}
              <div className="mt-4 rounded-2xl border border-white/10 bg-[#070B14]/85 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#10B981]/15 text-[#34D399]">
                      <CarFront className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-bold text-white">
                          Multi-Car Household Saver
                        </p>
                        <span className="rounded-full bg-[#10B981]/20 px-2 py-0.5 text-[10px] font-bold text-[#34D399]">
                          -$15 Off 2nd Vehicle
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Add a 2nd car at the same driveway visit and save $15
                        automatically.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={quote.secondVehicle.enabled}
                    id="config-second-vehicle-switch"
                    onClick={() =>
                      onUpdateQuote((p) => ({
                        ...p,
                        secondVehicle: {
                          ...p.secondVehicle,
                          enabled: !p.secondVehicle.enabled,
                        },
                      }))
                    }
                    className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                      quote.secondVehicle.enabled
                        ? 'bg-[#10B981]'
                        : 'bg-white/15'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                        quote.secondVehicle.enabled
                          ? 'translate-x-6'
                          : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <AnimatePresence>
                  {quote.secondVehicle.enabled && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3.5 grid gap-3 border-t border-white/10 pt-3.5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="second-veh-label"
                            className="mb-1 block text-xs text-slate-300"
                          >
                            2nd Vehicle (Year / Make / Model)
                          </label>
                          <input
                            id="second-veh-label"
                            type="text"
                            placeholder="e.g. 2022 Toyota RAV4"
                            value={quote.secondVehicle.label}
                            onChange={(e) =>
                              onUpdateQuote((p) => ({
                                ...p,
                                secondVehicle: {
                                  ...p.secondVehicle,
                                  label: e.target.value,
                                },
                              }))
                            }
                            className="h-11 w-full rounded-xl border border-white/12 bg-[#0B1120] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#10B981] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="second-veh-service"
                            className="mb-1 block text-xs text-slate-300"
                          >
                            2nd Vehicle Service (-$15 Already Deducted)
                          </label>
                          <select
                            id="second-veh-service"
                            value={quote.secondVehicle.serviceId}
                            onChange={(e) =>
                              onUpdateQuote((p) => ({
                                ...p,
                                secondVehicle: {
                                  ...p.secondVehicle,
                                  serviceId: e.target
                                    .value as QuoteState['secondVehicle']['serviceId'],
                                },
                              }))
                            }
                            className="h-11 w-full rounded-xl border border-white/12 bg-[#0B1120] px-3 text-sm text-white focus:border-[#10B981] focus:outline-none"
                          >
                            {SECOND_VEHICLE_JOBS.map((job) => (
                              <option key={job.id} value={job.id}>
                                {job.label} — ${job.discountedPrice} (Reg. $
                                {job.regularPrice})
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* STEP 4: Referral Code, Lead Source Attribution & YouTube Opt-In */}
            <div className="slate-card rounded-3xl p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1C69D4] text-xs font-bold text-white tabular-nums">
                  4
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Referral Code, How You Found Us &amp; YouTube Opt-In
                  </h3>
                  <p className="text-xs text-slate-400">
                    Attach an ambassador code, let us know where you found us,
                    or opt in for ChiBori Garage YouTube.
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-3.5">
                {/* Side-by-side Referral Code + How Did You Hear About Us? */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-[#070B14]/75 p-4">
                    <label
                      htmlFor="referral-code-input"
                      className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-300"
                    >
                      <Tag className="h-3.5 w-3.5 text-[#0EA5E9]" />
                      <span>Ambassador / Referral Code</span>
                    </label>
                    <input
                      id="referral-code-input"
                      type="text"
                      placeholder="e.g., ADAM15"
                      value={quote.referralCode}
                      onChange={(e) =>
                        onUpdateQuote((p) => ({
                          ...p,
                          referralCode: e.target.value.toUpperCase(),
                        }))
                      }
                      className="mt-2 h-11 w-full rounded-xl border border-white/12 bg-[#0B1120] px-3.5 font-mono text-sm uppercase tracking-wider text-white placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-500 focus:border-[#1C69D4] focus:outline-none"
                    />
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#070B14]/75 p-4">
                    <label
                      htmlFor="lead-source-select"
                      className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-300"
                    >
                      <Megaphone className="h-3.5 w-3.5 text-[#0EA5E9]" />
                      <span>How did you hear about us?</span>
                    </label>
                    <select
                      id="lead-source-select"
                      value={quote.leadSource}
                      onChange={(e) =>
                        onUpdateQuote((p) => ({
                          ...p,
                          leadSource: e.target.value,
                        }))
                      }
                      className="mt-2 h-11 w-full rounded-xl border border-white/12 bg-[#0B1120] px-3 text-sm text-white focus:border-[#1C69D4] focus:outline-none"
                    >
                      <option value="">Select an option (Optional)</option>
                      {LEAD_SOURCE_OPTIONS.map((source) => (
                        <option key={source} value={source}>
                          {source}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* YouTube Feature Opt-In Toggle Card */}
                <div
                  className={`rounded-2xl border p-4 transition-colors ${
                    quote.youtubeOptIn
                      ? 'border-[#E11D48]/50 bg-[#E11D48]/[0.1]'
                      : 'border-white/10 bg-[#070B14]/75'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <Film className="mt-0.5 h-4 w-4 shrink-0 text-[#FB7185]" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide text-[#FDA4AF]">
                          ChiBori Garage YouTube
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-200">
                          Want your car featured on ChiBori Garage YouTube? Opt
                          in for a chance to have your service filmed—includes a{' '}
                          <strong className="text-white">
                            free digital torque &amp; health summary!
                          </strong>
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={quote.youtubeOptIn}
                      id="youtube-optin-switch"
                      onClick={() =>
                        onUpdateQuote((p) => ({
                          ...p,
                          youtubeOptIn: !p.youtubeOptIn,
                        }))
                      }
                      className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                        quote.youtubeOptIn ? 'bg-[#E11D48]' : 'bg-white/15'
                      }`}
                    >
                      <span
                        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                          quote.youtubeOptIn ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* STEP 5: Preferred Window Picker & 1-Tap Submission */}
            <div className="slate-card rounded-3xl p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1C69D4] text-xs font-bold text-white tabular-nums">
                  5
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Preferred Window &amp; 1-Tap Quote Submission
                  </h3>
                  <p className="text-xs text-slate-400">
                    Pick your ideal service window—Christopher will confirm
                    exact arrival time by text.
                  </p>
                </div>
              </div>

              {/* Visual Slot Cards */}
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {TIME_WINDOWS.map((slot) => {
                  const selected = quote.preferredWindow === slot.id;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      id={`window-slot-${slot.id}`}
                      onClick={() =>
                        onUpdateQuote((p) => ({
                          ...p,
                          preferredWindow: slot.id as TimeWindowId,
                        }))
                      }
                      className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-3.5 text-left transition-all ${
                        selected
                          ? 'border-[#1C69D4] bg-[#1C69D4]/20 ring-1 ring-[#1C69D4]'
                          : 'border-white/10 bg-[#070B14]/75 hover:border-white/25'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <CalendarClock
                            className={`h-4 w-4 ${
                              slot.id === 'weekend'
                                ? 'text-[#34D399]'
                                : 'text-[#0EA5E9]'
                            }`}
                          />
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              slot.id === 'weekend'
                                ? 'bg-[#10B981]/20 text-[#34D399]'
                                : 'bg-white/10 text-slate-300'
                            }`}
                          >
                            {slot.badge}
                          </span>
                        </div>
                        <p className="font-display mt-2.5 text-sm font-bold text-white">
                          {slot.title}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-[#7DD3FC]">
                          {slot.schedule}
                        </p>
                      </div>
                      <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
                        {slot.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Optional Contact Details */}
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cust-name"
                    className="mb-1 block text-xs font-medium text-slate-300"
                  >
                    Your Name (Optional)
                  </label>
                  <input
                    id="cust-name"
                    type="text"
                    placeholder="First & Last Name"
                    value={quote.customerName}
                    onChange={(e) =>
                      onUpdateQuote((p) => ({
                        ...p,
                        customerName: e.target.value,
                      }))
                    }
                    className="h-11 w-full rounded-xl border border-white/12 bg-[#070B14] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#1C69D4] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cust-phone"
                    className="mb-1 block text-xs font-medium text-slate-300"
                  >
                    Best Cell Number for Text Confirmation
                  </label>
                  <input
                    id="cust-phone"
                    type="tel"
                    placeholder="(224) 555-0199"
                    value={quote.customerPhone}
                    onChange={(e) =>
                      onUpdateQuote((p) => ({
                        ...p,
                        customerPhone: e.target.value,
                      }))
                    }
                    className="h-11 w-full rounded-xl border border-white/12 bg-[#070B14] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#1C69D4] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-3">
                <label
                  htmlFor="cust-notes"
                  className="mb-1 block text-xs font-medium text-slate-300"
                >
                  Symptoms, Part Numbers, or Driveway Notes (Optional)
                </label>
                <textarea
                  id="cust-notes"
                  rows={2}
                  placeholder="e.g. Already ordered Akebono pads & Zimmerman rotors, or check engine light P0302..."
                  value={quote.customerNotes}
                  onChange={(e) =>
                    onUpdateQuote((p) => ({
                      ...p,
                      customerNotes: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-white/12 bg-[#070B14] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#1C69D4] focus:outline-none"
                />
              </div>

              {/* Submit Buttons */}
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  id="generate-quote-submit"
                  disabled={submitting}
                  className="inline-flex min-h-[50px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1C69D4] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#1C69D4]/30 transition-all hover:bg-[#2563EB] active:scale-[0.98] disabled:opacity-60"
                >
                  <CheckCircle2 className="h-5 w-5" />
                  <span>
                    {submitting
                      ? 'Building Quote Summary...'
                      : `Lock In My $${totals.finalTotal}${totals.hasCustomQuote ? '+' : ''} Quote Summary`}
                  </span>
                </button>

                <button
                  type="button"
                  id="save-dispatch-inbox-btn"
                  disabled={savingToInbox}
                  onClick={handleSaveToDispatchInbox}
                  className="inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-xs font-bold text-white transition-all hover:border-white/30 hover:bg-white/[0.12] disabled:opacity-60 sm:text-sm"
                >
                  <Inbox className="h-4 w-4 text-[#0EA5E9]" />
                  <span>
                    {savingToInbox
                      ? 'Saving...'
                      : user
                        ? 'Save to Dispatch Inbox'
                        : 'Save & Track Status'}
                  </span>
                </button>
              </div>

              {saveAuthFallback && (
                <div className="mt-3 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-xs text-amber-100">
                  <p>{saveAuthFallback.message}</p>
                  <a
                    href={saveAuthFallback.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 font-bold text-[#7DD3FC] hover:underline"
                  >
                    <span>Open in Browser to Sign In</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}

              {/* Crisp Copy-Ready Quote Summary Card */}
              <AnimatePresence>
                {submittedResult && (
                  <motion.div
                    id="quote-submission-result"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-5 overflow-hidden rounded-2xl border border-[#10B981]/40 bg-[#070B14] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-[#34D399]" />
                        <h4 className="font-display text-base font-bold text-white">
                          {savedRefCode
                            ? `Quote Saved to Dispatch (${savedRefCode})`
                            : 'Your Quote Summary Is Ready to Send'}
                        </h4>
                      </div>
                      <span className="rounded-full bg-[#10B981]/20 px-2.5 py-1 text-[11px] font-semibold text-[#34D399]">
                        {savedRefCode
                          ? 'Live Status Tracking Active'
                          : submittedResult.mode === 'webhook' &&
                              submittedResult.ok
                            ? 'Sent to Dispatch + Ready for Text'
                            : '1-Tap Text or Email Ready'}
                      </span>
                    </div>

                    <pre className="mt-3.5 max-h-96 overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-white/[0.03] p-4 font-mono text-xs leading-relaxed text-slate-200">
                      {savedRefCode
                        ? `Reference #: ${savedRefCode}\n${summaryText}`
                        : summaryText}
                    </pre>

                    <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                      <a
                        href={smsHref}
                        id="result-send-sms"
                        className="flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#10B981] px-4 py-2.5 text-xs font-bold text-slate-950 transition-colors hover:bg-[#34D399]"
                      >
                        <MessageSquareText className="h-4 w-4" />
                        <span>Send via Text (SMS)</span>
                      </a>
                      <a
                        href={mailtoHref}
                        id="result-send-email"
                        className="flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#1C69D4] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#2563EB]"
                      >
                        <Mail className="h-4 w-4" />
                        <span>Send via Email</span>
                      </a>
                      <button
                        type="button"
                        id="result-copy-quote"
                        onClick={handleCopySummary}
                        className="flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white/[0.12]"
                      >
                        {copied ? (
                          <>
                            <ClipboardCheck className="h-4 w-4 text-[#34D399]" />
                            <span className="text-[#34D399]">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            <span>Copy Summary</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                      {savedRefCode ? (
                        <button
                          type="button"
                          onClick={onOpenDispatchInbox}
                          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#7DD3FC] hover:underline"
                        >
                          <Inbox className="h-3.5 w-3.5" />
                          <span>View in Saved Quotes / Dispatch Inbox →</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={savingToInbox}
                          onClick={handleSaveToDispatchInbox}
                          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#7DD3FC] hover:underline disabled:opacity-60"
                        >
                          <Inbox className="h-3.5 w-3.5" />
                          <span>
                            {savingToInbox
                              ? 'Saving to Dispatch Inbox...'
                              : 'Also save to Dispatch Inbox with Google Sign-In →'}
                          </span>
                        </button>
                      )}
                      <span className="text-[11px] text-slate-400">
                        Zero upfront fees · Paid after torque verification
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right 4 Columns: Persistent Sticky Quote Build Sheet (Desktop) */}
          <aside className="hidden lg:col-span-4 lg:block">
            {renderQuoteSpecSheet(false)}
          </aside>
        </form>
      </div>

      {/* Smooth Mobile Bottom-Sheet Quote Drawer */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-50 flex items-end lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobileDrawer}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="relative z-10 w-full"
            >
              {renderQuoteSpecSheet(true)}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
