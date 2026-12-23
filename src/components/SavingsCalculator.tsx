import { useState } from 'react';
import { ArrowRight, Clock, ShieldCheck, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { SAVINGS_COMPARISONS } from '../data/services';
import type { ServiceId } from '../types/quote';
import { MotorsportRule } from './MotorsportRule';

interface SavingsCalculatorProps {
  onLoadServiceFromSavings: (serviceId: ServiceId, all4Brakes?: boolean) => void;
}

export function SavingsCalculator({
  onLoadServiceFromSavings,
}: SavingsCalculatorProps) {
  const [selectedId, setSelectedId] = useState(SAVINGS_COMPARISONS[0].id);
  const [shopTier, setShopTier] = useState(75);

  const job =
    SAVINGS_COMPARISONS.find((item) => item.id === selectedId) ??
    SAVINGS_COMPARISONS[0];

  const comparisonCost = Math.round(
    job.shopLow + ((job.dealerAvg - job.shopLow) * shopTier) / 100
  );
  const dollarsSaved = Math.max(0, comparisonCost - job.chiboriLabor);
  const percentSaved = Math.round((dollarsSaved / comparisonCost) * 100);

  const tierLabel =
    shopTier < 35
      ? 'Independent NW Suburbs Shop'
      : shopTier < 70
        ? 'Mid-Tier Chain / Service Center'
        : 'Chicagoland Dealership Rate';

  return (
    <section
      id="savings-calculator"
      className="scroll-mt-20 bg-[#F8FAFC] py-12 text-slate-900 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <MotorsportRule />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1C69D4]">
              Dealership vs. Chibori Auto Works
            </span>
          </div>
          <h2 className="font-display mt-2.5 text-3xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-4xl">
            See What You Keep in Your Pocket — and Your Weekend.
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Pick a job and slide between independent shop and dealership pricing
            to compare real labor cost and waiting-room hours lost.
          </p>
        </div>

        {/* Job Selector Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {SAVINGS_COMPARISONS.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                id={`savings-job-${item.id}`}
                onClick={() => setSelectedId(item.id)}
                className={`min-h-[42px] cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  active
                    ? 'bg-[#070B14] text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-950'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Comparison Board */}
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          {/* Left: Shop / Dealership Column + Slider */}
          <div className="apple-light-card flex flex-col justify-between rounded-3xl p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Traditional Shop / Dealer
                </span>
                <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-[#E11D48]">
                  {job.shopHoursLost} Lost
                </span>
              </div>

              <div className="mt-4">
                <p className="text-xs font-medium text-slate-500">{tierLabel}</p>
                <p className="font-display mt-1 text-4xl font-extrabold text-slate-900 tabular-nums">
                  ${comparisonCost}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Typical labor + shop supply fees (before parts markup)
                </p>
              </div>

              <div className="mt-5 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-3.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>Local Shop (${job.shopLow})</span>
                  <span>Dealer Avg (${job.dealerAvg})</span>
                </div>
                <input
                  id="savings-tier-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={shopTier}
                  onChange={(e) => setShopTier(Number(e.target.value))}
                  aria-label="Compare local shop versus dealership labor rate"
                  className="chibori-slider mt-3 w-full bg-slate-200"
                />
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2.5 border-t border-slate-100 pt-3.5 text-xs text-slate-600">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D48]" />
              <span>
                Includes drop-off commute, waiting room or rideshare hassle, and
                weekday-only shop schedules.
              </span>
            </div>
          </div>

          {/* Middle: Chibori Flat-Rate Card */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#070B14] p-5 text-white sm:p-6 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0EA5E9]">
                  Chibori Auto Works
                </span>
                <span className="rounded-full bg-[#10B981]/20 px-3 py-1 text-xs font-bold text-[#34D399]">
                  0 Waiting Room Hours
                </span>
              </div>

              <div className="mt-4">
                <p className="text-xs font-medium text-slate-400">
                  {job.regularPrice
                    ? 'Limited-Time Driveway Flat Labor'
                    : 'Upfront Driveway Flat Labor'}
                </p>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <p className="font-display text-4xl font-extrabold text-white tabular-nums">
                    ${job.chiboriLabor}
                  </p>
                  {job.regularPrice && (
                    <span className="text-base font-semibold text-slate-400 line-through tabular-nums">
                      Reg. ${job.regularPrice}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {job.note}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
                <ShieldCheck className="h-4 w-4 text-[#10B981]" />
                <span>Done right in your driveway · Open Sat &amp; Sun</span>
              </div>
              <button
                type="button"
                id="savings-load-job-cta"
                onClick={() =>
                  onLoadServiceFromSavings(
                    job.serviceId,
                    job.brakeVariant === 'all4'
                  )
                }
                className="flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1C69D4] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
              >
                <span>Lock In ${job.chiboriLabor} Flat Rate</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right: Animated Emerald Savings Highlight */}
          <motion.div
            key={`${job.id}-${dollarsSaved}`}
            initial={{ scale: 0.98, opacity: 0.9 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col justify-between rounded-3xl border border-[#10B981]/30 bg-emerald-50/75 p-5 sm:p-6 lg:col-span-3"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#10B981] text-white">
                <TrendingDown className="h-5 w-5" />
              </div>
              <p className="mt-3.5 text-xs font-bold uppercase tracking-wider text-[#047857]">
                Instant Estimated Savings
              </p>
              <p className="font-display mt-1 text-4xl font-extrabold text-[#065F46] tabular-nums sm:text-5xl">
                ${dollarsSaved}
              </p>
              <p className="mt-1 text-sm font-bold text-[#059669] tabular-nums">
                Save ~{percentSaved}% on labor alone
              </p>
            </div>

            <div className="mt-5 rounded-2xl bg-white/90 p-3.5 text-xs leading-relaxed text-slate-700 shadow-xs">
              <strong className="font-bold text-slate-950">
                Plus {job.shopHoursLost} back in your day
              </strong>{' '}
              — and another $60–$300+ saved with{' '}
              <strong className="text-[#059669]">$0 parts markup</strong>.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
