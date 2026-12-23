import {
  ArrowRight,
  BookOpenCheck,
  ClipboardCheck,
  Cpu,
  FileText,
  Gift,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { BMW_CODING_PACKAGE, BOOKING_DEPOSIT, WORKMANSHIP_GUARANTEE } from '../data/services';
import { RouteLink } from '../lib/router';
import { MotorsportRule } from './MotorsportRule';

const PRIMARY_TEASERS = [
  {
    to: '/services/',
    icon: Wrench,
    accent: 'text-[#1C69D4] bg-[#1C69D4]/10',
    badge: '$400 All-4 Brakes (Reg. $450)',
    title: 'Flat-Rate Services & Add-Ons',
    summary:
      'Oil ($75), Brakes ($210/axle · $400 all 4), Launch X431 scans ($65), plus 9 quick driveway add-ons.',
    cta: 'Full Menu',
  },
  {
    to: '/bmw-euro/',
    icon: Cpu,
    accent: 'text-[#0284C7] bg-[#0EA5E9]/12',
    badge: `Coding ${BMW_CODING_PACKAGE.priceRangeDisplay}`,
    title: 'BMW / European Coding & Care',
    summary:
      'G30/G20 & E90/F10/F30 BimmerCode unlocks with zero parts cost plus $85 AGM battery registration.',
    cta: 'Explore Coding',
  },
  {
    to: '/inspections/',
    icon: ClipboardCheck,
    accent: 'text-[#059669] bg-[#10B981]/12',
    badge: 'Buyer or Seller · $110',
    title: 'Dual-Sided $110 Inspections',
    summary:
      'Buyer Pre-Purchase Inspection (+$25 credit) OR Seller stamped PDF scorecard for listings.',
    cta: 'See Scorecard',
  },
] as const;

const SECONDARY_TEASERS = [
  {
    to: '/warranty/',
    icon: ShieldCheck,
    title: WORKMANSHIP_GUARANTEE.badge,
    note: '3-Part coverage: Parts+Labor vs. BYOP',
  },
  {
    to: '/policies/',
    icon: FileText,
    title: 'Clear Service Policies',
    note: `$${BOOKING_DEPOSIT} credited deposit · 24h reschedule`,
  },
  {
    to: '/gift-cards/',
    icon: Gift,
    title: 'Digital Gift Cards',
    note: '$50–$200+ obsidian vouchers',
  },
  {
    to: '/guides/',
    icon: BookOpenCheck,
    title: 'Paid DIY Guides ($5–$15)',
    note: 'Chrysler 300 & BMW G30 PDFs',
  },
] as const;

export function HomePageTeasers() {
  return (
    <section
      id="explore-pages"
      className="scroll-mt-20 border-b border-slate-200/80 bg-[#F8FAFC] py-9 text-slate-900 sm:py-11"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <MotorsportRule />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1C69D4]">
                Shop-Grade Craft · Straight to Your Concrete
              </span>
            </div>
            <h2 className="font-display mt-2 text-2xl font-extrabold tracking-[-0.025em] text-slate-950 sm:text-3xl">
              Everything You Need — One Tap Away.
            </h2>
          </div>
          <p className="text-xs font-medium text-slate-500">
            Jump straight into full pricing, coding, inspections, warranty &amp; guides.
          </p>
        </div>

        {/* 1-Row Core Services Teasers (Services · BMW/Euro · Inspections) */}
        <div className="mt-5 grid gap-3.5 lg:grid-cols-3">
          {PRIMARY_TEASERS.map((card) => {
            const Icon = card.icon;
            return (
              <RouteLink
                key={card.to}
                to={card.to}
                className="apple-light-card group flex flex-col justify-between rounded-2xl p-4 transition-all hover:border-[#1C69D4]/40 hover:shadow-md sm:p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${card.accent}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-800 tabular-nums">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="font-display mt-3 text-base font-bold text-slate-950 group-hover:text-[#1C69D4]">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {card.summary}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#1C69D4]">
                  <span>{card.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </RouteLink>
            );
          })}
        </div>

        {/* 1-Row Secondary Dedicated-Page Teasers (Warranty · Policies · Gift Cards · Guides) */}
        <div className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SECONDARY_TEASERS.map((item) => {
            const Icon = item.icon;
            return (
              <RouteLink
                key={item.to}
                to={item.to}
                className="group flex min-h-[60px] items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-3 transition-all hover:border-[#1C69D4]/40 hover:shadow-sm"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#070B14] text-[#0EA5E9]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display truncate text-sm font-bold text-slate-950 group-hover:text-[#1C69D4]">
                      {item.title}
                    </h3>
                    <p className="truncate text-[11px] text-slate-500">
                      {item.note}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#1C69D4]" />
              </RouteLink>
            );
          })}
        </div>
      </div>
    </section>
  );
}
