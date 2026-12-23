import { useState } from 'react';
import {
  ArrowRight,
  BatteryCharging,
  Check,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Sliders,
  Sparkles,
} from 'lucide-react';
import {
  BMW_CODING_GENERATIONS,
  BMW_CODING_PACKAGE,
} from '../data/services';
import { RouteLink } from '../lib/router';
import { MotorsportRule } from '../components/MotorsportRule';

interface BmwEuroPageProps {
  onBookCodingPackage: (selectedToggles: string[], includeBatteryReg: boolean) => void;
}

export function BmwEuroPage({ onBookCodingPackage }: BmwEuroPageProps) {
  const [selectedToggles, setSelectedToggles] = useState<string[]>([
    'Active Sound Design (ASD) Off',
    'iDrive Legal Disclaimer Off',
    'Auto Start-Stop Memory / Default Off',
    'Auto-Fold Mirrors on Lock',
  ]);
  const [includeBatteryReg, setIncludeBatteryReg] = useState(false);

  const toggleFeature = (name: string) => {
    setSelectedToggles((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  return (
    <div className="bg-[#070B14] text-white">
      {/* Cinematic BMW / Euro Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.08] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <MotorsportRule size="md" />
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0EA5E9]">
                  BMW · Audi · VW · Mercedes · Porsche · MINI
                </span>
              </div>
              <h1 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.035em] text-white sm:text-5xl">
                BMW &amp; European Coding + Driveway Specialty.
              </h1>
              <p className="mt-3.5 text-base leading-relaxed text-slate-300 sm:text-lg">
                Built by a G30 BMW 540i B58 owner who actually knows these
                platforms inside and out. Unlock factory-hidden features in your
                driveway with{' '}
                <strong className="text-white">zero parts cost</strong> — plus
                dealer-grade AGM battery registration, Launch X431 Euro scans,
                and $0-markup OEM brake &amp; fluid maintenance.
              </p>

              {/* Price Badges */}
              <div className="mt-6 flex flex-wrap gap-3">
                <div className="rounded-2xl border border-[#1C69D4]/40 bg-[#1C69D4]/15 px-4 py-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#7DD3FC]">
                    BMW / Euro Coding Package
                  </p>
                  <p className="font-display mt-0.5 text-2xl font-extrabold text-white tabular-nums">
                    {BMW_CODING_PACKAGE.priceRangeDisplay}{' '}
                    <span className="text-xs font-semibold text-[#34D399]">
                      Flat · Zero Parts Cost
                    </span>
                  </p>
                </div>
                <div className="rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    AGM Battery Reg + Install
                  </p>
                  <p className="font-display mt-0.5 text-2xl font-extrabold text-white tabular-nums">
                    ${BMW_CODING_PACKAGE.batteryRegPrice}{' '}
                    <span className="text-xs font-medium text-slate-300">
                      vs. $250–$400+ dealer
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/12 bg-[#0B1120]">
                <img
                  src="/assets/bmw-540i-chicago.jpg"
                  alt="Chibori Auto Works Phytonic Blue BMW 540i G30 flagship"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="flex items-center justify-between gap-2 px-4 py-3 text-xs text-slate-300">
                  <span className="flex items-center gap-1.5 font-semibold text-white">
                    <ShieldCheck className="h-4 w-4 text-[#0EA5E9]" />
                    BimmerCode · BimmerLink · Launch X431
                  </span>
                  <span className="font-semibold text-[#34D399]">
                    30–45 Min Mobile
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Toggle Builder for G-Series & E/F-Series + VW/Audi */}
      <section className="bg-[#F8FAFC] py-12 text-slate-900 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1C69D4]">
                <Sliders className="h-4 w-4" />
                <span>Interactive Coding Menu</span>
              </div>
              <h2 className="font-display mt-2 text-2xl font-extrabold tracking-[-0.025em] text-slate-950 sm:text-3xl">
                Pick the Coding Unlocks You Want — Bundled into One Flat Visit.
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Check off every tweak you want enabled on your BMW, MINI, VW, or
                Audi. One button loads your custom list straight into the
                Driveway Configurator.
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#070B14] px-4 py-2 text-xs font-bold text-white tabular-nums">
              <Cpu className="h-4 w-4 text-[#0EA5E9]" />
              <span>{selectedToggles.length} Unlocks Selected</span>
            </span>
          </div>

          <div className="mt-8 space-y-8">
            {BMW_CODING_GENERATIONS.map((gen) => (
              <div
                key={gen.id}
                className="apple-light-card rounded-3xl p-5 sm:p-7"
              >
                <div className="border-b border-slate-200/80 pb-4">
                  <h3 className="font-display text-xl font-bold text-slate-950">
                    {gen.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{gen.subtitle}</p>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {gen.features.map((feat) => {
                    const checked = selectedToggles.includes(feat.name);
                    return (
                      <button
                        key={feat.id}
                        type="button"
                        id={`coding-feat-${feat.id}`}
                        onClick={() => toggleFeature(feat.name)}
                        className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                          checked
                            ? 'border-[#1C69D4] bg-[#1C69D4]/[0.07] ring-1 ring-[#1C69D4]'
                            : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-300'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-display text-sm font-bold leading-snug text-slate-950">
                              {feat.name}
                            </span>
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                                checked
                                  ? 'border-[#1C69D4] bg-[#1C69D4] text-white'
                                  : 'border-slate-300 bg-white text-transparent'
                              }`}
                            >
                              <Check className="h-3.5 w-3.5" />
                            </span>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-slate-600">
                            {feat.detail}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* AGM Battery Registration + Launch Configurator Action Bar */}
          <div className="mt-8 rounded-3xl bg-[#070B14] p-6 text-white sm:p-8">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#34D399]">
                  <Sparkles className="h-4 w-4" />
                  <span>Zero Parts Cost · High-Value Driveway Upgrade</span>
                </div>
                <h2 className="font-display mt-2 text-2xl font-bold text-white">
                  Load Your Custom BMW / Euro Coding Package ({BMW_CODING_PACKAGE.priceRangeDisplay})
                </h2>
                <p className="mt-2 text-sm text-slate-300">
                  We back up your factory module coding before making any
                  changes so everything is safe, clean, and reversible.
                </p>

                <label className="mt-4 inline-flex cursor-pointer items-center gap-2.5 rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-3 text-sm text-slate-100">
                  <input
                    type="checkbox"
                    id="bmw-include-battery-reg"
                    checked={includeBatteryReg}
                    onChange={(e) => setIncludeBatteryReg(e.target.checked)}
                    className="h-4 w-4 accent-[#1C69D4]"
                  />
                  <BatteryCharging className="h-4 w-4 text-[#0EA5E9]" />
                  <span>
                    Also include{' '}
                    <strong>
                      BMW / Euro AGM Battery Replacement &amp; Registration ($
                      {BMW_CODING_PACKAGE.batteryRegPrice})
                    </strong>
                  </span>
                </label>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5">
                <button
                  type="button"
                  id="bmw-load-coding-quote-btn"
                  onClick={() =>
                    onBookCodingPackage(selectedToggles, includeBatteryReg)
                  }
                  className="flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1C69D4] px-6 text-sm font-bold text-white shadow-lg shadow-[#1C69D4]/30 transition-all hover:bg-[#2563EB]"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>
                    Send {selectedToggles.length} Unlocks to Quote Builder
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <RouteLink
                  to="/services"
                  className="flex min-h-[44px] w-full items-center justify-center rounded-full border border-white/15 bg-white/[0.05] px-5 text-xs font-semibold text-slate-200 hover:bg-white/[0.1]"
                >
                  Browse Full Maintenance &amp; Fluid Services →
                </RouteLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
