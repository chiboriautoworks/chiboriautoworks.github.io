import { ArrowRight, CarFront, Check, ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { BUNDLES, WORKMANSHIP_GUARANTEE } from '../data/services';
import { RouteLink } from '../lib/router';
import type { BundleId } from '../types/quote';
import { MotorsportRule } from './MotorsportRule';

interface BundleCardsProps {
  activeBundleId: BundleId | null;
  secondVehicleEnabled: boolean;
  onSelectBundle: (bundleId: BundleId, withJackStandOil?: boolean) => void;
  onToggleMultiCar: () => void;
}

export function BundleCards({
  activeBundleId,
  secondVehicleEnabled,
  onSelectBundle,
  onToggleMultiCar,
}: BundleCardsProps) {
  return (
    <section
      id="bundles"
      className="scroll-mt-20 border-t border-slate-200/80 bg-white py-12 text-slate-900 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <MotorsportRule />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E11D48]">
                High-Value Driveway Packages
              </span>
            </div>
            <h2 className="font-display mt-2.5 text-3xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-4xl">
              Curated Bundles Engineered to Maximize Every Visit.
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              One tap loads any bundle straight into the Driveway Configurator
              below—including our limited-time{' '}
              <strong className="font-semibold text-slate-950">
                $400 4-wheel brake special (reg. $450)
              </strong>
              .
            </p>
          </div>
          <a
            href="#configurator"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C69D4] hover:text-[#2563EB]"
          >
            <span>Or build custom a-la-carte</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* 3 Curated Bundles */}
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {BUNDLES.map((bundle, idx) => {
            const isSelected = activeBundleId === bundle.id;
            const badgeClasses =
              bundle.badgeStyle === 'crimson'
                ? 'bg-[#E11D48] text-white'
                : bundle.badgeStyle === 'blue'
                  ? 'bg-[#1C69D4] text-white'
                  : 'bg-[#10B981] text-white';

            return (
              <motion.article
                key={bundle.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={`relative flex flex-col justify-between rounded-3xl border p-5 transition-all sm:p-6 ${
                  isSelected
                    ? 'border-[#1C69D4] bg-[#F8FAFC] ring-2 ring-[#1C69D4]/20'
                    : 'border-slate-200/90 bg-[#F8FAFC] hover:border-slate-300 hover:shadow-lg hover:shadow-slate-900/[0.05]'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${badgeClasses}`}
                    >
                      {bundle.badge}
                    </span>
                    <span className="text-xs font-semibold text-[#059669]">
                      {bundle.savingsNote}
                    </span>
                  </div>

                  <h3 className="font-display mt-3.5 text-xl font-bold text-slate-950">
                    {bundle.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {bundle.tagline}
                  </p>

                  {/* Price Callout */}
                  <div className="mt-4 flex items-baseline gap-2.5 border-y border-slate-200/80 py-3.5">
                    <span className="font-display text-4xl font-extrabold text-slate-950 tabular-nums">
                      {bundle.priceDisplay}
                    </span>
                    <span className="text-sm font-medium text-slate-500">
                      flat labor
                    </span>
                    {bundle.regularPrice > bundle.bundlePrice && (
                      <span className="ml-auto text-sm font-semibold text-slate-400 line-through tabular-nums">
                        Reg. ${bundle.regularPrice}
                      </span>
                    )}
                  </div>

                  {/* Included Bullet List */}
                  <ul className="mt-4 space-y-2">
                    {bundle.includedItems.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action CTAs */}
                <div className="mt-5 space-y-2">
                  <button
                    type="button"
                    id={`bundle-select-${bundle.id}`}
                    onClick={() => onSelectBundle(bundle.id, false)}
                    className={`flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all active:scale-[0.98] ${
                      isSelected
                        ? 'bg-[#070B14] text-white'
                        : 'bg-[#1C69D4] text-white hover:bg-[#2563EB]'
                    }`}
                  >
                    <span>
                      {isSelected
                        ? 'Loaded in Configurator'
                        : `Select ${bundle.name}`}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  {bundle.bonusCallout && (
                    <button
                      type="button"
                      id="bundle-brakes-plus-oil"
                      onClick={() => onSelectBundle(bundle.id, true)}
                      className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#E11D48]/25 bg-[#E11D48]/[0.06] px-4 py-2 text-xs font-bold text-[#BE123C] transition-colors hover:bg-[#E11D48]/12"
                    >
                      <Sparkles className="h-3.5 w-3.5 shrink-0" />
                      <span>{bundle.bonusCallout}</span>
                    </button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Multi-Car Household Saver + Workmanship Guarantee Strip */}
        <div className="mt-6 grid gap-4 lg:grid-cols-12">
          <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-[#070B14] p-5 text-white sm:flex-row sm:items-center sm:p-6 lg:col-span-7">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1C69D4]/20 text-[#0EA5E9]">
                <CarFront className="h-5 w-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-base font-bold text-white sm:text-lg">
                    Multi-Car Household Saver
                  </h3>
                  <span className="rounded-full bg-[#10B981]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#34D399]">
                    Auto -$15 Off 2nd Car
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  Add a 2nd family car at the same driveway visit and save{' '}
                  <strong className="font-semibold text-white">$15 off</strong>{' '}
                  the 2nd vehicle&apos;s labor.
                </p>
              </div>
            </div>

            <button
              type="button"
              id="bundle-multi-car-toggle"
              onClick={onToggleMultiCar}
              className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all active:scale-[0.98] sm:text-sm ${
                secondVehicleEnabled
                  ? 'bg-[#10B981] text-slate-950 hover:bg-[#34D399]'
                  : 'bg-white text-slate-950 hover:bg-slate-100'
              }`}
            >
              <span>
                {secondVehicleEnabled ? '2nd Car Active (-$15)' : 'Add 2nd Car (-$15)'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div
            id="pricing-workmanship-guarantee"
            className="flex items-start gap-3.5 rounded-3xl border border-[#10B981]/30 bg-emerald-50/75 p-5 sm:p-6 lg:col-span-5"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#10B981] text-white">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-[#065F46]">
                {WORKMANSHIP_GUARANTEE.badge}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">
                {WORKMANSHIP_GUARANTEE.fullText}{' '}
                <RouteLink
                  to="/warranty"
                  className="font-bold text-[#065F46] underline underline-offset-2 hover:text-[#1C69D4]"
                >
                  Full 3-Part Warranty →
                </RouteLink>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
