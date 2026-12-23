import { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  SearchCheck,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import { BUSINESS } from '../data/services';
import { BrandLogo } from '../components/BrandLogo';
import { MotorsportRule } from '../components/MotorsportRule';
import type { InspectionVariant } from '../types/quote';

interface InspectionsPageProps {
  onBookInspection: (variant: InspectionVariant) => void;
}

const INSPECTION_CHECKLIST = [
  {
    item: 'Launch X431 PROS ELITE Full Multi-Module OBD-II Scan',
    detail: 'Reads engine, ABS, SRS airbag, transmission & body codes + checks if monitors were recently cleared.',
    score: 'PASS · 0 Faults',
  },
  {
    item: 'Battery Load & Alternator Charging Test',
    detail: 'Measures resting voltage, cold-cranking health, and charging output before winter.',
    score: '12.6V / 14.2V',
  },
  {
    item: 'Brakes — Pad Thickness, Rotor Lip & Fluid Condition',
    detail: 'Visual pad mm estimate, rotor scoring/warping check, and brake fluid moisture condition.',
    score: '8mm F · 7mm R',
  },
  {
    item: 'Tires — 32nds Tread Depth, Wear Pattern & Date Codes',
    detail: 'Checks uneven alignment wear, dry rot, and remaining tread across all four corners.',
    score: '7/32" · Even',
  },
  {
    item: 'Engine Oil, Coolant, Transmission & Brake Fluids',
    detail: 'Checks levels, clarity, contamination, and signs of neglected intervals.',
    score: 'Clean · Full',
  },
  {
    item: 'Underbody Leaks, Oil Pan, Valve Cover & Rust Check',
    detail: 'Checks Illinois road-salt frame/subframe rust and active seepage.',
    score: 'Dry · Solid',
  },
  {
    item: 'Suspension, Ball Joints, Tie Rods & CV Boots',
    detail: 'Inspects torn boots, leaking struts, sway-bar links, and front-end clunk items.',
    score: 'Tight · No Play',
  },
];

export function InspectionsPage({ onBookInspection }: InspectionsPageProps) {
  const [mode, setMode] = useState<InspectionVariant>('seller');

  return (
    <div className="bg-[#F8FAFC] text-slate-900">
      {/* Obsidian Header */}
      <section className="obsidian-surface relative overflow-hidden py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <MotorsportRule size="md" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#34D399]">
                Dual-Sided $110 Driveway Inspection
              </span>
            </div>
            <h1 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
              Buy With Confidence. Or Sell Faster With Proof.
            </h1>
            <p className="mt-3.5 text-base leading-relaxed text-slate-300 sm:text-lg">
              One transparent <strong className="text-white">$110 flat rate</strong>{' '}
              covers both sides of a private-party car deal: on-site{' '}
              <strong className="text-white">Pre-Purchase Inspections</strong>{' '}
              for used-car buyers AND stamped{' '}
              <strong className="text-white">
                Seller Inspection-Ready Reports
              </strong>{' '}
              for Craigslist, AutoTrader, and private listings.
            </p>

            {/* Buyer vs. Seller Segmented Toggle */}
            <div
              role="tablist"
              aria-label="Inspection Mode"
              className="mt-7 inline-grid w-full max-w-md grid-cols-2 gap-1.5 rounded-2xl border border-white/15 bg-[#0B1120] p-1.5"
            >
              <button
                type="button"
                role="tab"
                id="inspections-tab-buyer"
                aria-selected={mode === 'buyer'}
                onClick={() => setMode('buyer')}
                className={`min-h-[44px] cursor-pointer rounded-xl px-4 text-xs font-bold transition-all sm:text-sm ${
                  mode === 'buyer'
                    ? 'bg-[#1C69D4] text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Used-Car Buyers ($110)
              </button>
              <button
                type="button"
                role="tab"
                id="inspections-tab-seller"
                aria-selected={mode === 'seller'}
                onClick={() => setMode('seller')}
                className={`min-h-[44px] cursor-pointer rounded-xl px-4 text-xs font-bold transition-all sm:text-sm ${
                  mode === 'seller'
                    ? 'bg-[#10B981] text-slate-950 shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Used-Car Sellers ($110)
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split View: Active Mode Value Prop + Stamped PDF Scorecard Preview */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Left 6 Columns: Dual-Sided Cards */}
            <div className="space-y-5 lg:col-span-6">
              {/* Seller Spotlight Card */}
              <article
                className={`rounded-3xl border p-6 transition-all ${
                  mode === 'seller'
                    ? 'border-[#10B981] bg-white shadow-lg shadow-emerald-950/[0.06] ring-2 ring-[#10B981]/20'
                    : 'border-slate-200 bg-white/80'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#065F46]">
                    <Tag className="h-3.5 w-3.5" />
                    For Private Sellers · Stand Out Instantly
                  </span>
                  <span className="font-display text-2xl font-extrabold text-slate-950 tabular-nums">
                    $110
                  </span>
                </div>
                <h2 className="font-display mt-3.5 text-2xl font-bold text-slate-950">
                  Inspection-Ready Report — $110
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Selling privately on Craigslist, AutoTrader, or Cars.com?
                  Tired of lowballers claiming &ldquo;it probably needs
                  brakes&rdquo;? Attach a third-party{' '}
                  <strong className="text-slate-950">
                    stamped Chibori PDF scorecard
                  </strong>{' '}
                  directly to your listing to build instant buyer trust and sell
                  faster for top dollar.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                    <span>
                      Stamped digital PDF scorecard covering OBD-II scan,
                      battery test, brakes, tires, fluids, leaks &amp;
                      suspension.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                    <span>
                      Completed right in your driveway in ~1 hour — zero trips
                      to a shop or dealer.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                    <span>
                      Includes a clean summary photo card you can upload as
                      Slide 2 on your Craigslist / AutoTrader listing.
                    </span>
                  </li>
                </ul>
                <button
                  type="button"
                  id="book-seller-inspection-btn"
                  onClick={() => onBookInspection('seller')}
                  className="mt-5 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#10B981] px-5 text-sm font-bold text-slate-950 transition-colors hover:bg-[#34D399]"
                >
                  <FileCheck2 className="h-4 w-4" />
                  <span>Book Seller Inspection-Ready Report ($110)</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </article>

              {/* Buyer Spotlight Card */}
              <article
                className={`rounded-3xl border p-6 transition-all ${
                  mode === 'buyer'
                    ? 'border-[#1C69D4] bg-white shadow-lg shadow-blue-950/[0.06] ring-2 ring-[#1C69D4]/20'
                    : 'border-slate-200 bg-white/80'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1C69D4]/12 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#1C69D4]">
                    <SearchCheck className="h-3.5 w-3.5" />
                    For Used-Car Buyers · Avoid Hidden Repairs
                  </span>
                  <span className="font-display text-2xl font-extrabold text-slate-950 tabular-nums">
                    $110
                  </span>
                </div>
                <h2 className="font-display mt-3.5 text-2xl font-bold text-slate-950">
                  Pre-Purchase / Suspension Inspection — $110
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Buying a used car in NW Chicagoland? We meet you at the
                  seller&apos;s driveway or dealer lot to uncover cleared
                  check-engine codes, Midwest frame rust, worn brakes, or fluid
                  leaks before you hand over cash.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1C69D4]" />
                    <span>
                      Full Launch X431 PROS ELITE scan catches hidden module
                      faults &amp; recently cleared OBD-II readiness monitors.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1C69D4]" />
                    <span>
                      Straight-talk repair cost breakdown so you can negotiate
                      down or walk away with confidence.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1C69D4]" />
                    <span>
                      Includes a{' '}
                      <strong className="text-slate-950">
                        $25 credit toward your first post-purchase maintenance
                        visit
                      </strong>{' '}
                      with Chibori Auto Works.
                    </span>
                  </li>
                </ul>
                <button
                  type="button"
                  id="book-buyer-inspection-btn"
                  onClick={() => onBookInspection('buyer')}
                  className="mt-5 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1C69D4] px-5 text-sm font-bold text-white transition-colors hover:bg-[#2563EB]"
                >
                  <ClipboardCheck className="h-4 w-4" />
                  <span>Book Buyer Pre-Purchase Inspection ($110)</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </article>
            </div>

            {/* Right 6 Columns: Stamped Chibori PDF Scorecard Visual Preview */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#070B14] text-white shadow-xl">
                {/* PDF Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0B1120] px-5 py-4">
                  <div className="flex items-center gap-3">
                    <BrandLogo size={38} className="ring-1 ring-white/15" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0EA5E9]">
                        Sample Stamped PDF Scorecard
                      </p>
                      <h3 className="font-display text-base font-bold text-white">
                        {mode === 'seller'
                          ? 'Chibori Inspection-Ready Report'
                          : 'Chibori Pre-Purchase Inspection Report'}
                      </h3>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/40 bg-[#10B981]/15 px-3 py-1 text-[11px] font-bold text-[#34D399]">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    <span>VERIFIED · NW IL</span>
                  </span>
                </div>

                {/* 7-Point Inspection Checklist Breakdown */}
                <div className="divide-y divide-white/[0.07] px-5 py-3">
                  {INSPECTION_CHECKLIST.map((row) => (
                    <div
                      key={row.item}
                      className="flex items-start justify-between gap-3 py-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white sm:text-sm">
                          {row.item}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-slate-400">
                          {row.detail}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-1 font-mono text-[11px] font-bold text-[#34D399] tabular-nums">
                        {row.score}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Stamped Footer */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0B1120] px-5 py-3.5 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                    <ShieldCheck className="h-4 w-4 text-[#0EA5E9]" />
                    <span>
                      Signed by {BUSINESS.owner} · {BUSINESS.phoneDisplay}
                    </span>
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Ready to attach to listings or keep in records
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
