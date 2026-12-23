import {
  ArrowRight,
  CalendarClock,
  CloudRainWind,
  CreditCard,
  Lock,
  Phone,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import {
  BOOKING_DEPOSIT,
  BUSINESS,
  EMERGENCY_SURCHARGES,
} from '../data/services';
import { RouteLink } from '../lib/router';
import { MotorsportRule } from '../components/MotorsportRule';

export function PoliciesPage() {
  const paidSurcharges = EMERGENCY_SURCHARGES.filter((s) => s.amount > 0);

  return (
    <div className="bg-[#F8FAFC] text-slate-900">
      {/* Dark Obsidian Page Header */}
      <section className="obsidian-surface relative overflow-hidden py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <MotorsportRule size="md" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0EA5E9]">
                Transparent Driveway Standards
              </span>
            </div>
            <h1 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
              6 Essential Business Policies. Clear Upfront.
            </h1>
            <p className="mt-3.5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Good business runs on clear expectations. Here is how deposits,
              Illinois weather, rusted hardware, flat-rate pricing, after-hours
              dispatch, and your personal data are handled on every visit.
            </p>
          </div>
        </div>
      </section>

      {/* 6 Policy Cards */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Policy 1: Booking Deposit, Cancellation & No-Show */}
            <article className="apple-light-card rounded-3xl p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1C69D4]/12 text-[#1C69D4]">
                  <CalendarClock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1C69D4]">
                    Policy 01
                  </p>
                  <h2 className="font-display text-lg font-bold text-slate-950">
                    Booking Deposit, Cancellation &amp; No-Show
                  </h2>
                </div>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
                <li>
                  • A{' '}
                  <strong className="text-slate-950 tabular-nums">
                    ${BOOKING_DEPOSIT} booking deposit
                  </strong>{' '}
                  secures your driveway slot and is{' '}
                  <strong className="text-slate-950">
                    credited 100% straight toward your final bill
                  </strong>
                  .
                </li>
                <li>
                  •{' '}
                  <strong className="text-slate-950">
                    Free reschedule with 24+ hours&apos; notice
                  </strong>{' '}
                  — simply text or call Christopher to move your window.
                </li>
                <li>
                  • The ${BOOKING_DEPOSIT} deposit is forfeited on a no-show
                  (vehicle unavailable or inaccessible on arrival) or a
                  cancellation after technician dispatch.
                </li>
              </ul>
            </article>

            {/* Policy 2: Driveway Safety & Illinois Weather */}
            <article className="apple-light-card rounded-3xl p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0EA5E9]/15 text-[#0369A1]">
                  <CloudRainWind className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0369A1]">
                    Policy 02
                  </p>
                  <h2 className="font-display text-lg font-bold text-slate-950">
                    Driveway Safety &amp; Illinois Weather
                  </h2>
                </div>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
                <li>
                  • Mobile work requires a{' '}
                  <strong className="text-slate-950">
                    flat, paved, safe parking area off live traffic lanes
                  </strong>{' '}
                  (private driveway, garage bay, or HOA-approved lot with room
                  for jack stands). We do not work on active roadways or soft
                  mud/steep hills.
                </li>
                <li>
                  • Safety comes first: Chibori Auto Works reserves the right to
                  reschedule at no penalty to you during{' '}
                  <strong className="text-slate-950">
                    lightning, heavy rain, ice, or unsafe sub-freezing cold
                  </strong>
                  . Your ${BOOKING_DEPOSIT} deposit transfers cleanly to the
                  next open slot.
                </li>
              </ul>
            </article>

            {/* Policy 3: Rust, Seized Hardware & Additional Repairs */}
            <article className="apple-light-card rounded-3xl p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-800">
                  <Wrench className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                    Policy 03
                  </p>
                  <h2 className="font-display text-lg font-bold text-slate-950">
                    Rust, Seized Hardware &amp; Additional Repairs
                  </h2>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-700">
                Midwest road salt is real, and routine hub-face wire brushing
                and slide-pin prep are already built into our flat rates. If
                severely seized caliper brackets, stripped bolts, snapped
                bleeders, or unrelated safety defects are discovered mid-job:
              </p>
              <div className="mt-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs font-medium text-amber-950">
                Work is always <strong>paused, photographed, explained, and approved by you in writing/text</strong> before a single dollar of additional labor or replacement hardware is added.
              </div>
            </article>

            {/* Policy 4: Payment & Pricing */}
            <article className="apple-light-card rounded-3xl p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#10B981]/15 text-[#065F46]">
                  <CreditCard className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#065F46]">
                    Policy 04
                  </p>
                  <h2 className="font-display text-lg font-bold text-slate-950">
                    Payment &amp; Pricing Transparency
                  </h2>
                </div>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
                <li>
                  • <strong className="text-slate-950">Flat-rate labor</strong>{' '}
                  quoted upfront — zero mystery shop supply or environmental
                  junk fees.
                </li>
                <li>
                  • <strong className="text-slate-950">$0 parts markup:</strong>{' '}
                  bring your own parts or have us source OEM/spec parts with the
                  exact store receipt shown.
                </li>
                <li>
                  • <strong className="text-slate-950">OBD-II Scan Rule:</strong>{' '}
                  $65 flat diagnostic scan with{' '}
                  <strong className="text-slate-950">
                    $25 automatically credited
                  </strong>{' '}
                  toward your repair when booked.
                </li>
                <li>
                  • Balance due upon completion via{' '}
                  <strong className="text-slate-950">
                    Zelle, Square Tap-to-Pay / card, or Cash
                  </strong>
                  .
                </li>
              </ul>
            </article>

            {/* Policy 5: Emergency, After-Hours & Holiday Surcharges */}
            <article className="apple-light-card rounded-3xl p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E11D48]/12 text-[#BE123C]">
                  <ShieldAlert className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#BE123C]">
                    Policy 05
                  </p>
                  <h2 className="font-display text-lg font-bold text-slate-950">
                    Emergency, After-Hours &amp; Holiday Surcharges
                  </h2>
                </div>
              </div>
              <p className="mt-3.5 text-sm leading-relaxed text-slate-700">
                Standard hours (Mon–Sun 9:00 AM–5:00 PM &amp; Mon–Fri 5:00–7:00
                PM appointments) carry <strong>$0 surcharge</strong>. When
                priority dispatch is requested outside standard windows, exact
                surcharges are disclosed and approved upfront before dispatch:
              </p>
              <ul className="mt-3.5 space-y-2 text-xs text-slate-700">
                {paidSurcharges.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3.5 py-2.5"
                  >
                    <div>
                      <p className="font-bold text-slate-950">
                        {item.label.replace(/\s*\(\+\$\d+\)$/, '')}
                      </p>
                      <p className="text-slate-500">{item.description}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#E11D48]/10 px-2.5 py-1 font-bold text-[#BE123C] tabular-nums">
                      +${item.amount}
                    </span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Policy 6: Privacy Policy */}
            <article className="apple-light-card rounded-3xl p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-white">
                  <Lock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Policy 06
                  </p>
                  <h2 className="font-display text-lg font-bold text-slate-950">
                    Plain-English Privacy Policy
                  </h2>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-700">
                Information you share through our instant quote builder, text
                messages, or email — including your{' '}
                <strong className="text-slate-950">
                  name, phone number, email address, service town, vehicle / VIN
                  details, and any uploaded photos
                </strong>{' '}
                — is used strictly to prepare accurate estimates, verify OEM
                part fitment, dispatch to your driveway, and maintain your
                written service history.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                <strong className="text-slate-950">
                  Your data is never sold, rented, or shared with third-party
                  marketers or spam lists.
                </strong>{' '}
                YouTube filming on ChiBori Garage is strictly opt-in only, and
                license plates or private home addresses are never published
                without permission.
              </p>
            </article>
          </div>

          {/* Bottom Cross-Links */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl bg-[#070B14] p-6 text-white sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Ready to Book With Clear Upfront Terms?
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Also review our{' '}
                <RouteLink
                  to="/warranty"
                  className="font-semibold text-[#34D399] underline underline-offset-2 hover:text-white"
                >
                  3-Part Workmanship Warranty
                </RouteLink>{' '}
                or text {BUSINESS.phoneDisplay} with any special driveway notes.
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
                <span>Open Quote Builder</span>
                <ArrowRight className="h-4 w-4" />
              </RouteLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
