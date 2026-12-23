import { CalendarClock, Check, CreditCard, Gauge, MapPin, ShieldCheck, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';
import { BUSINESS } from '../data/services';
import { MotorsportRule } from './MotorsportRule';

export function TrustBento() {
  return (
    <section
      id="why-chibori"
      className="scroll-mt-20 bg-[#F8FAFC] py-12 text-slate-900 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <MotorsportRule />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1C69D4]">
              Shop-Grade Standards · Zero Shop Overhead
            </span>
          </div>
          <h2 className="font-display mt-2.5 text-3xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-4xl">
            Built like an M-Sport bay. Delivered to your concrete.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            Factory-level diagnostic hardware, calibrated torque verification,
            receipt-only parts pricing, and full weekend availability across
            Northwest Chicagoland.
          </p>
        </div>

        {/* Apple-Style Asymmetric Bento Grid */}
        <div className="mt-8 grid gap-4 lg:grid-cols-12">
          {/* Card 1: Launch X431 PROS ELITE Diagnostics */}
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4 }}
            className="apple-light-card group overflow-hidden rounded-3xl lg:col-span-7"
          >
            <div className="relative h-44 overflow-hidden bg-[#070B14] sm:h-52">
              <img
                src="/assets/launch-x431-diagnostics.jpg"
                alt="Launch X431 PROS ELITE bi-directional diagnostic scanner displaying live module data"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/85 via-[#070B14]/20 to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                  Launch X431 PROS ELITE
                </span>
                <span className="rounded-full bg-[#10B981] px-3 py-1 text-xs font-bold text-white tabular-nums">
                  $65 Scan · $25 Credited Toward Repair
                </span>
              </div>
            </div>
            <div className="p-5 sm:p-6">
              <h3 className="font-display text-lg font-bold text-slate-950 sm:text-xl">
                Full Multi-Module Diagnostics — Not a $20 Code Reader
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Read live fuel trims, ABS wheel speeds, transmission pressures,
                misfire counters, and BMW / European battery registration right
                in your driveway.
              </p>
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {[
                  'Engine & Transmission',
                  'ABS / SRS / Body Modules',
                  'BMW Battery Registration',
                  'BimmerCode / BimmerLink',
                ].map((spec) => (
                  <span
                    key={spec}
                    className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>

          {/* Card 2: Split-Beam Torque Verification */}
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="apple-light-card group overflow-hidden rounded-3xl lg:col-span-5"
          >
            <div className="relative h-44 overflow-hidden bg-slate-900 sm:h-52">
              <img
                src="/assets/driveway-brake-torque.jpg"
                alt="Freshly installed brake rotor, painted caliper, and chrome split-beam torque wrench"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/80 via-transparent to-transparent" />
              <div className="absolute bottom-3.5 left-4">
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                  Split-Beam Calibrated Spec
                </span>
              </div>
            </div>
            <div className="p-5 sm:p-6">
              <h3 className="font-display text-lg font-bold text-slate-950 sm:text-xl">
                Split-Beam Torque Verification
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                No impact-gun guesswork. Every wheel lug nut, caliper bracket
                bolt, and oil drain plug is torqued to factory spec—and slide
                pins are cleaned and silicone-lubed on every brake job.
              </p>
              <div className="mt-3.5 flex items-center gap-2 text-xs font-semibold text-[#1C69D4]">
                <ShieldCheck className="h-4 w-4" />
                <span>Zero stripped drain plugs. Zero warped rotors.</span>
              </div>
            </div>
          </motion.article>

          {/* Card 3: Zero Parts Markup */}
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="apple-light-card flex flex-col justify-between rounded-3xl p-5 sm:p-6 lg:col-span-6"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                  Radical Price Transparency
                </span>
                <span className="rounded-full bg-[#10B981]/12 px-3 py-1 text-xs font-bold text-[#059669]">
                  $0 Parts Markup
                </span>
              </div>
              <h3 className="font-display mt-2.5 text-lg font-bold text-slate-950 sm:text-xl">
                Bring Your Own Parts — or Pay Exact Receipt Cost
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Traditional repair shops mark up brake rotors, pads, oil, and
                batteries by 40% to 100%. With Chibori Auto Works, you pay our
                flat labor rate—period.
              </p>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#1C69D4]">
                  Option A · Customer Supplied
                </p>
                <p className="mt-0.5 font-display text-base font-bold text-slate-950">
                  $0 Surcharge
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Order from FCP Euro, RockAuto, or your favorite store.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#059669]">
                  Option B · We Source For You
                </p>
                <p className="mt-0.5 font-display text-base font-bold text-slate-950">
                  Exact Receipt Cost
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  OEM or OE-spec parts billed at receipt cost with $0 markup.
                </p>
              </div>
            </div>
          </motion.article>

          {/* Card 4: Weekend Driveway Service Edge */}
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#070B14] p-5 text-white sm:p-6 lg:col-span-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0EA5E9]">
                  <CalendarClock className="h-4 w-4" />
                  Our #1 Scheduling Edge
                </span>
                <span className="rounded-full bg-[#10B981]/20 px-3 py-1 text-xs font-semibold text-[#34D399]">
                  Open Both Weekend Days
                </span>
              </div>
              <h3 className="font-display mt-2.5 text-lg font-bold text-white sm:text-xl">
                Open Sat &amp; Sun — When 4 Out of 5 Local Shops Are Closed
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                Stop burning PTO or juggling rides on a weekday. Book a Saturday
                or Sunday driveway slot, or a weekday evening quick-job visit.
              </p>
            </div>

            <div className="mt-4 space-y-2 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-white">Saturday – Sunday</span>
                <span className="font-bold text-[#34D399] tabular-nums">
                  9:00 AM – 5:00 PM
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-white/[0.08] pt-2">
                <span className="text-slate-300">Monday – Friday</span>
                <span className="font-semibold text-white tabular-nums">
                  9:00 AM – 5:00 PM
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-white/[0.08] pt-2 text-xs text-slate-300">
                <span>Weekday Evening Quick-Jobs</span>
                <span className="font-medium text-[#0EA5E9] tabular-nums">
                  5:00 PM – 7:00 PM (By Appt)
                </span>
              </div>
            </div>
          </motion.article>
        </div>

        {/* Compact 3-Step Process Strip */}
        <div className="mt-6 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col justify-between gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1C69D4]">
                How Mobile Driveway Service Works
              </p>
              <h3 className="font-display mt-0.5 text-lg font-bold text-slate-950 sm:text-xl">
                Three friction-free steps from quote to torque-verified keys.
              </h3>
            </div>
            <p className="text-xs font-medium text-slate-500">
              Pay only when finished: {BUSINESS.payments.join(' · ')}
            </p>
          </div>

          <div className="mt-4 grid gap-5 md:grid-cols-3">
            {[
              {
                step: '01',
                icon: Gauge,
                title: 'Build Your Quote (60 sec)',
                body: 'Select your vehicle, town, parts choice, and flat-rate labor below with zero mystery shop fees.',
              },
              {
                step: '02',
                icon: MapPin,
                title: 'We Come to Your Driveway',
                body: 'Christopher arrives across NW Chicagoland with full cordless tooling, jacks, and Launch X431 diagnostics.',
              },
              {
                step: '03',
                icon: CreditCard,
                title: 'Torque-Verified Work & Tap-to-Pay',
                body: 'Inspect the finished job together, receive your written record, and pay via Square, Zelle, or Cash.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="flex gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#1C69D4]/10 text-[#1C69D4]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-[#1C69D4] tabular-nums">
                      STEP {item.step}
                    </span>
                    <h4 className="font-display mt-0.5 text-sm font-bold text-slate-950 sm:text-base">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {item.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-100 pt-3.5 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <Wrench className="h-3.5 w-3.5 text-[#1C69D4]" />
              Drip-free protective driveway mats on every visit
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-[#10B981]" />
              Upfront approval before any rust/seized-bolt extras
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
