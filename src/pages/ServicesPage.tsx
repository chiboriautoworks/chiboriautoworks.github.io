import {
  ArrowRight,
  Check,
  Clock,
  Cpu,
  Plus,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  BMW_CODING_PACKAGE,
  EMERGENCY_SURCHARGES,
  QUICK_ADDONS,
  SERVICES,
  WORKMANSHIP_GUARANTEE,
} from '../data/services';
import { RouteLink } from '../lib/router';
import { MotorsportRule } from '../components/MotorsportRule';
import type { EmergencySurchargeId, ServiceId } from '../types/quote';

interface ServicesPageProps {
  selectedServices: ServiceId[];
  selectedAddons: string[];
  emergencySurcharge: EmergencySurchargeId;
  onToggleService: (id: ServiceId) => void;
  onToggleAddon: (addonId: string) => void;
  onSelectEmergencySurcharge: (id: EmergencySurchargeId) => void;
  onOpenQuote: () => void;
}

const ADDON_CATEGORIES = [
  'Appearance & Quick Wins',
  'Preventative Maintenance',
  'Under-Hood & Fluids',
] as const;

export function ServicesPage({
  selectedServices,
  selectedAddons,
  emergencySurcharge,
  onToggleService,
  onToggleAddon,
  onSelectEmergencySurcharge,
  onOpenQuote,
}: ServicesPageProps) {
  return (
    <div className="bg-[#F8FAFC] text-slate-900">
      {/* Obsidian Header */}
      <section className="obsidian-surface relative overflow-hidden py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <MotorsportRule size="md" />
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0EA5E9]">
                  Full Flat-Rate Menu &amp; On-Site Upgrades
                </span>
              </div>
              <h1 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
                Flat-Rate Services &amp; Quick Driveway Add-Ons.
              </h1>
              <p className="mt-3.5 text-base leading-relaxed text-slate-300 sm:text-lg">
                Every core repair, high-value on-site add-on, and BMW / European
                coding package — priced transparently upfront with $0 parts
                markup and{' '}
                <strong className="text-white">
                  limited-time $400 all-4 wheel brake labor (reg. $450)
                </strong>
                .
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <RouteLink
                to="/bmw-euro"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#0EA5E9]/40 bg-[#1C69D4]/20 px-5 text-sm font-semibold text-white hover:bg-[#1C69D4]/35"
              >
                <Cpu className="h-4 w-4 text-[#38BDF8]" />
                <span>BMW / Euro Coding ({BMW_CODING_PACKAGE.priceRangeDisplay})</span>
              </RouteLink>
              <RouteLink
                to="/inspections"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 text-sm font-semibold text-white hover:bg-white/[0.12]"
              >
                <span>Buyer &amp; Seller Inspections ($110)</span>
              </RouteLink>
            </div>
          </div>
        </div>
      </section>

      {/* Core Flat-Rate Menu */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-slate-950 sm:text-3xl">
                Core Flat-Rate Labor Menu
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Tap any service to add it directly to your live driveway quote.
              </p>
            </div>
            <RouteLink
              to="/warranty"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#059669] hover:underline"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>{WORKMANSHIP_GUARANTEE.badge} Included →</span>
            </RouteLink>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const added = selectedServices.includes(service.id);
              return (
                <article
                  key={service.id}
                  className={`apple-light-card flex flex-col justify-between rounded-3xl p-5 transition-all ${
                    added ? 'ring-2 ring-[#1C69D4]' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-slate-950">
                        {service.name}
                      </h3>
                      <span className="shrink-0 font-display text-base font-extrabold text-[#1C69D4] tabular-nums">
                        {service.priceDisplay}
                      </span>
                    </div>
                    {service.badge && (
                      <span className="mt-2 inline-flex rounded-full bg-[#E11D48]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#BE123C]">
                        {service.badge}
                      </span>
                    )}
                    <p className="mt-2 text-xs text-slate-500">
                      {service.durationLabel} · {service.partsNote}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                      {service.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    id={`services-page-toggle-${service.id}`}
                    onClick={() => onToggleService(service.id)}
                    className={`mt-5 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-all ${
                      added
                        ? 'bg-[#10B981] text-slate-950 hover:bg-[#34D399]'
                        : 'bg-[#070B14] text-white hover:bg-[#1C69D4]'
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>In Your Quote</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" />
                        <span>Add to Quote</span>
                      </>
                    )}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* High-Margin Quick On-Site Add-Ons */}
      <section className="border-t border-slate-200/80 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <MotorsportRule />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1C69D4]">
                While We&apos;re Already in Your Driveway
              </span>
            </div>
            <h2 className="font-display mt-2.5 text-2xl font-extrabold tracking-[-0.025em] text-slate-950 sm:text-3xl">
              Quick On-Site Add-Ons &amp; Preventative Packages
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Knock out hazy headlights, weak key-fob batteries, tire rotations,
              spark plugs, or fluid flushes during the same visit—saving time
              and avoiding extra callout fees.
            </p>
          </div>

          <div className="mt-8 space-y-8">
            {ADDON_CATEGORIES.map((category) => {
              const items = QUICK_ADDONS.filter((a) => a.category === category);
              return (
                <div key={category}>
                  <h3 className="font-display flex items-center gap-2 text-lg font-bold text-slate-950">
                    <Sparkles className="h-4 w-4 text-[#1C69D4]" />
                    <span>{category}</span>
                  </h3>
                  <div className="mt-3.5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {items.map((addon) => {
                      const added = selectedAddons.includes(addon.id);
                      return (
                        <article
                          key={addon.id}
                          className={`flex flex-col justify-between rounded-3xl border p-5 transition-all ${
                            added
                              ? 'border-[#1C69D4] bg-[#1C69D4]/[0.05] ring-1 ring-[#1C69D4]'
                              : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-300'
                          }`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-display text-base font-bold text-slate-950">
                                {addon.name}
                              </h4>
                              <span className="shrink-0 rounded-full bg-[#070B14] px-2.5 py-1 text-xs font-bold text-white tabular-nums">
                                {addon.priceDisplay}
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs font-medium text-slate-500">
                              {addon.durationLabel} · {addon.partsNote}
                            </p>
                            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                              {addon.description}
                            </p>
                          </div>

                          <button
                            type="button"
                            id={`addon-toggle-${addon.id}`}
                            onClick={() => onToggleAddon(addon.id)}
                            className={`mt-4 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-all ${
                              added
                                ? 'bg-[#10B981] text-slate-950 hover:bg-[#34D399]'
                                : 'border border-slate-300 bg-white text-slate-900 hover:border-[#1C69D4] hover:text-[#1C69D4]'
                            }`}
                          >
                            {added ? (
                              <>
                                <Check className="h-4 w-4" />
                                <span>Added to Quote</span>
                              </>
                            ) : (
                              <>
                                <Plus className="h-4 w-4" />
                                <span>Add to Quote</span>
                              </>
                            )}
                          </button>
                        </article>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Emergency, After-Hours & Holiday Dispatch Options */}
      <section className="obsidian-surface py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#FDA4AF]">
                <Clock className="h-4 w-4 text-[#E11D48]" />
                <span>Optional Priority Dispatch</span>
              </div>
              <h2 className="font-display mt-2.5 text-2xl font-extrabold text-white sm:text-3xl">
                Emergency, After-Hours &amp; Holiday Callout Pricing
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Standard hours (Mon–Sun 9 AM–5 PM &amp; Mon–Fri 5–7 PM
                appointments) never carry a surcharge. Need an urgent no-start
                battery swap after 7 PM, a same-day rush slot, or holiday
                rescue? Pick an optional tier upfront with zero surprise fees.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-[#1C69D4] px-5 text-sm font-semibold text-white hover:bg-[#2563EB]"
                >
                  <span>Review Your Live Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <RouteLink
                  to="/policies"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 text-sm font-semibold text-white hover:bg-white/[0.12]"
                >
                  <Wrench className="h-4 w-4 text-[#0EA5E9]" />
                  <span>View Dispatch Policies</span>
                </RouteLink>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {EMERGENCY_SURCHARGES.map((option) => {
                const active = emergencySurcharge === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    id={`services-surcharge-${option.id}`}
                    onClick={() => onSelectEmergencySurcharge(option.id)}
                    className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? 'border-[#0EA5E9] bg-[#1C69D4]/20 ring-1 ring-[#0EA5E9]'
                        : 'border-white/10 bg-[#0B1120] hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-display text-sm font-bold text-white">
                        {option.label.replace(/\s*\(\+?\$?\d+\)$/, '')}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums ${
                          option.amount === 0
                            ? 'bg-[#10B981]/20 text-[#34D399]'
                            : 'bg-[#E11D48]/25 text-[#FDA4AF]'
                        }`}
                      >
                        {option.amount === 0 ? '$0' : `+$${option.amount}`}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {option.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
