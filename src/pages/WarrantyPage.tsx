import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Package,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import {
  BUSINESS,
  WARRANTY_MILES,
  WARRANTY_MONTHS,
  WORKMANSHIP_GUARANTEE,
} from '../data/services';
import { RouteLink } from '../lib/router';
import { MotorsportRule } from '../components/MotorsportRule';
import type { PartsPreference } from '../types/quote';

interface WarrantyPageProps {
  partsPreference: PartsPreference;
  onSelectPartsAndQuote: (pref: PartsPreference) => void;
}

export function WarrantyPage({
  partsPreference,
  onSelectPartsAndQuote,
}: WarrantyPageProps) {
  const milesFormatted = WARRANTY_MILES.toLocaleString();

  return (
    <div className="bg-[#F8FAFC] text-slate-900">
      {/* Dark Obsidian Page Header */}
      <section className="obsidian-surface relative overflow-hidden py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <MotorsportRule size="md" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#34D399]">
                Written Workmanship Protection
              </span>
            </div>
            <h1 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
              Clear 3-Part Warranty. Zero Fine-Print Games.
            </h1>
            <p className="mt-3.5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Every job performed by Chibori Auto Works is torque-verified and
              backed by written service records. Whether we source your parts at
              exact receipt cost or you supply your own, you know exactly what is
              covered before a wrench ever turns.
            </p>

            {/* Quick Warranty Stat Strip */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:max-w-xl">
              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-3.5">
                <p className="font-display text-2xl font-extrabold text-[#34D399] tabular-nums">
                  {WARRANTY_MONTHS} Months
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  Workmanship Coverage
                </p>
              </div>
              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-3.5">
                <p className="font-display text-2xl font-extrabold text-white tabular-nums">
                  {milesFormatted} Mi
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  Whichever Comes First
                </p>
              </div>
              <div className="col-span-2 rounded-2xl border border-white/12 bg-white/[0.04] p-3.5 sm:col-span-1">
                <p className="font-display text-2xl font-extrabold text-[#0EA5E9] tabular-nums">
                  $0 Markup
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  Receipt Shown on Parts
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main 3-Part Warranty Breakdown */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-slate-950 sm:text-3xl">
                How Coverage Applies to Your Service
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Your live Quote Drawer automatically displays Part A or Part B
                based on your Parts Preference toggle.
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700">
              <ShieldCheck className="h-4 w-4 text-[#059669]" />
              Current Quote Setting:{' '}
              <strong className="text-slate-950">
                {partsPreference === 'source-oem'
                  ? 'Chibori-Sourced (Parts + Labor)'
                  : 'BYOP (Labor-Only)'}
              </strong>
            </span>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {/* Part A — Chibori-Sourced Parts + Labor */}
            <article className="apple-light-card flex flex-col justify-between rounded-3xl p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#065F46]">
                    Part A · Best Protection
                  </span>
                  <ShieldCheck className="h-5 w-5 text-[#10B981]" />
                </div>
                <h3 className="font-display mt-4 text-xl font-bold text-slate-950">
                  Chibori-Sourced Parts + Labor
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  When Chibori Auto Works picks up OEM or OEM-spec parts for you
                  at exact store receipt cost ($0 markup), you receive complete
                  two-layer coverage:
                </p>

                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                    <span>
                      <strong className="text-slate-950">
                        {WARRANTY_MONTHS} months / {milesFormatted} miles
                      </strong>{' '}
                      on workmanship and installation labor (whichever comes
                      first).
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                    <span>
                      <strong className="text-slate-950">
                        Full manufacturer / store warranty
                      </strong>{' '}
                      on supplied parts (OEM dealers, AutoZone, O&apos;Reilly,
                      NAPA, FCP Euro — exact receipt provided to you).
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                    <span>
                      If a Chibori-sourced part fails within coverage, we help
                      handle the store exchange and honor our workmanship.
                    </span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                id="warranty-select-sourced-btn"
                onClick={() => onSelectPartsAndQuote('source-oem')}
                className="mt-6 flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1C69D4] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
              >
                <span>Quote with Chibori-Sourced Parts</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </article>

            {/* Part B — Customer-Supplied Parts (BYOP) */}
            <article className="apple-light-card flex flex-col justify-between rounded-3xl p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1C69D4]/12 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#1C69D4]">
                    Part B · Bring Your Own Parts
                  </span>
                  <Package className="h-5 w-5 text-[#1C69D4]" />
                </div>
                <h3 className="font-display mt-4 text-xl font-bold text-slate-950">
                  Customer-Supplied Parts (BYOP)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  We happily install customer-supplied oil, filters, batteries,
                  and brake kits with zero surcharge or attitude. Because we did
                  not purchase or inspect the supply chain of those parts:
                </p>

                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1C69D4]" />
                    <span>
                      <strong className="text-slate-950">
                        Labor / workmanship coverage only
                      </strong>{' '}
                      for {WARRANTY_MONTHS} months / {milesFormatted} miles on
                      our installation, torque verification, and assembly.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                    <span>
                      Does <strong className="text-slate-950">not</strong> cover
                      premature part failure, manufacturing defects, brake pad
                      squeal/noise, or wrong fitment on customer-supplied parts.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1C69D4]" />
                    <span>
                      Text Christopher your VIN &amp; part numbers ahead of time
                      and we will gladly confirm fitment for free.
                    </span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                id="warranty-select-byop-btn"
                onClick={() => onSelectPartsAndQuote('customer-supplied')}
                className="mt-6 flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-[#1C69D4] hover:text-[#1C69D4]"
              >
                <span>Quote with Your Own Parts (BYOP)</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </article>

            {/* Part C — Plain-English Exclusions */}
            <article className="apple-light-card flex flex-col justify-between rounded-3xl p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-900">
                    Part C · Plain English
                  </span>
                  <AlertTriangle className="h-5 w-5 text-amber-600" />
                </div>
                <h3 className="font-display mt-4 text-xl font-bold text-slate-950">
                  Honest Exclusions
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  To keep flat-rate pricing fair for every NW Chicagoland
                  driver, the following common sense items fall outside warranty:
                </p>

                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                    <span>
                      <strong className="text-slate-950">
                        Normal wear items
                      </strong>{' '}
                      (friction wear on brake pads/rotors, wiper blades, fluids,
                      filters, bulbs, and belts).
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                    <span>
                      <strong className="text-slate-950">
                        Pre-existing rust or seized hardware
                      </strong>{' '}
                      caused by Illinois winter road salt, corrosion, or prior
                      cross-threaded fasteners.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                    <span>
                      <strong className="text-slate-950">
                        Racing, track days, or commercial abuse
                      </strong>{' '}
                      beyond normal street driving conditions.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                    <span>
                      <strong className="text-slate-950">
                        Repairs altered afterward
                      </strong>{' '}
                      or disassembled by another shop or third party without
                      notifying Chibori Auto Works first.
                    </span>
                  </li>
                </ul>
              </div>

              <RouteLink
                to="/policies"
                className="mt-6 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#070B14] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
              >
                <span>Read Full Service Policies</span>
                <ArrowRight className="h-4 w-4" />
              </RouteLink>
            </article>
          </div>

          {/* Honest Factory Warranty Note (Magnuson-Moss) */}
          <div className="mt-8 rounded-3xl border border-[#1C69D4]/25 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1C69D4]/12 text-[#1C69D4]">
                <FileCheck2 className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <h2 className="font-display text-xl font-bold text-slate-950">
                  Will Mobile Maintenance Void My Factory Vehicle Warranty?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                  <strong className="text-slate-950">
                    No — documented routine maintenance does not void your
                    factory vehicle warranty.
                  </strong>{' '}
                  Under federal law (the Magnuson-Moss Warranty Act), a
                  dealership cannot deny warranty coverage simply because you
                  had routine maintenance (such as oil changes, filters,
                  brakes, or battery service) performed by an independent mobile
                  technician using spec-correct parts and fluids. Every Chibori
                  Auto Works visit includes a clear written service record with
                  mileage, date, parts/fluid specs, and torque verification to
                  keep in your glovebox.
                </p>
                <p className="mt-3 text-xs text-slate-500">
                  {WORKMANSHIP_GUARANTEE.fullText}
                </p>
              </div>
            </div>
          </div>

          {/* Direct Warranty Claim / Question Strip */}
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-3xl bg-[#070B14] p-6 text-white sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Questions About Coverage or Need a Warranty Check?
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Text or call Christopher directly at {BUSINESS.phoneDisplay} —
                no call centers, no runaround.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 text-sm font-semibold text-white hover:bg-white/[0.12]"
              >
                <Phone className="h-4 w-4 text-[#0EA5E9]" />
                <span className="tabular-nums">{BUSINESS.phoneDisplay}</span>
              </a>
              <RouteLink
                to="/#configurator"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1C69D4] px-5 text-sm font-semibold text-white hover:bg-[#2563EB]"
              >
                <span>Build Your Quote</span>
                <ArrowRight className="h-4 w-4" />
              </RouteLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
