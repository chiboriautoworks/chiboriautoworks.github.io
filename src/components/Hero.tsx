import { ArrowRight, CheckCircle2, Play, ShieldCheck } from 'lucide-react';
import { WORKMANSHIP_GUARANTEE } from '../data/services';
import { RouteLink } from '../lib/router';
import { BrandLogo } from './BrandLogo';
import { MotorsportRule } from './MotorsportRule';

interface HeroProps {
  onStartQuote: () => void;
}

const TRUST_ITEMS: { label: string; to?: string }[] = [
  { label: 'Launch X431 Diagnostics' },
  { label: 'Torque-Verified Work' },
  { label: WORKMANSHIP_GUARANTEE.badge, to: '/warranty/' },
  { label: 'Customer Parts Welcome' },
  { label: 'Open Sat & Sun 9–5' },
];

export function Hero({ onStartQuote }: HeroProps) {
  return (
    <section
      id="top"
      className="relative scroll-mt-20 overflow-hidden bg-[#070B14] text-white"
    >
      {/* Left Editorial Column (Above Full-Bleed Artwork on Desktop, Above BMW Card on Mobile) */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-6 pt-8 sm:px-6 sm:pt-12 lg:px-8 lg:pb-10 lg:pt-14">
        <div className="lg:max-w-xl xl:max-w-[600px]">
          {/* Brand Hero Badge (Logo + Motorsport Hairline) */}
          <div className="mb-5 flex items-center gap-3.5">
            <BrandLogo
              size={50}
              className="shadow-lg shadow-black/50 ring-1 ring-white/20"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">
                Chibori Auto Works · NW Chicagoland
              </p>
              <div className="mt-1.5 flex items-center gap-2.5">
                <MotorsportRule size="sm" />
                <span className="text-xs font-medium text-slate-300">
                  Led by Christopher Niemi
                </span>
              </div>
            </div>
          </div>

          {/* Crisp Apple-Grade Headline */}
          <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-[54px]">
            Dealership-Level Precision. Right in Your Driveway.
          </h1>

          {/* Exact Brand Subheadline */}
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Upfront flat-rate mobile mechanic serving Algonquin, Barrington,
            Crystal Lake, Elgin &amp; surrounding NW Chicagoland. Zero mystery
            shop fees. Zero parts markup. Open Saturdays &amp; Sundays.
          </p>

          {/* Dual High-Contrast CTAs */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              id="hero-build-quote-cta"
              onClick={onStartQuote}
              className="group inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#1C69D4] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#1C69D4]/30 transition-all hover:bg-[#2563EB] active:scale-[0.98] sm:text-[15px]"
            >
              <span>Build Your Instant Quote</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <a
              href="#youtube-hub"
              id="hero-watch-youtube-cta"
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full border border-white/20 bg-white/[0.08] px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-white/35 hover:bg-white/[0.14] sm:text-[15px]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E11D48] text-white">
                <Play className="h-3 w-3 fill-current" />
              </span>
              <span>Watch Proof of Work (YouTube)</span>
            </a>
          </div>

          {/* Key Value Snapshot */}
          <div className="mt-7 grid grid-cols-3 gap-3 border-t border-white/12 pt-5 sm:max-w-lg">
            <div>
              <p className="font-display text-xl font-bold text-white tabular-nums sm:text-2xl">
                $0
              </p>
              <p className="mt-0.5 text-xs text-slate-300">Parts Markup</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-white tabular-nums sm:text-2xl">
                Sat–Sun
              </p>
              <p className="mt-0.5 text-xs text-slate-300">Open 9–5 PM</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-[#34D399] tabular-nums sm:text-2xl">
                $400
              </p>
              <p className="mt-0.5 text-xs text-slate-300">
                All-4 Brakes <span className="line-through text-slate-400">$450</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Single Responsive BMW 540i + Chicago Skyline Artwork (Zero duplicate hidden 0x0 img) */}
      <div className="relative mx-4 overflow-hidden rounded-2xl border border-white/12 bg-[#0B1120] sm:mx-6 lg:pointer-events-none lg:absolute lg:inset-0 lg:z-0 lg:mx-0 lg:rounded-none lg:border-0">
        <img
          src="/assets/hero-bmw-chicago.jpg"
          alt="Phytonic Blue BMW 540i in front of the Chicago twilight skyline"
          className="aspect-[16/9] h-full w-full object-cover object-[74%_center] opacity-95 lg:aspect-auto"
        />
        {/* Desktop seamless obsidian editorial fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:block"
          style={{
            background:
              'linear-gradient(90deg, #070B14 0%, #070B14 34%, rgba(7,11,20,0.82) 48%, rgba(7,11,20,0.18) 68%, rgba(7,11,20,0.08) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-32 lg:block"
          style={{
            background:
              'linear-gradient(180deg, rgba(7,11,20,0) 0%, rgba(7,11,20,0.88) 72%, #070B14 100%)',
          }}
        />
        {/* Mobile caption overlay */}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#070B14] via-[#070B14]/75 to-transparent px-4 py-3 text-xs text-white lg:hidden">
          <span className="flex items-center gap-1.5 font-medium">
            <ShieldCheck className="h-4 w-4 text-[#38BDF8]" />
            BMW / Euro &amp; Daily Driver Specialist
          </span>
          <span className="font-semibold text-[#34D399]">Sat &amp; Sun Open</span>
        </div>
      </div>

      {/* Live Trust Bar — Full Brightness Immediately on Load (No Dim Fade-In) */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-8 pt-5 sm:px-6 lg:px-8 lg:pb-10 lg:pt-2">
        <div className="rounded-2xl border border-white/15 bg-[#0B1120]/92 px-4 py-3.5 backdrop-blur-xl">
          <ul className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2.5">
            {TRUST_ITEMS.map((item) => (
              <li
                key={item.label}
                className="flex items-center gap-2 text-xs font-semibold text-white sm:text-sm"
              >
                <CheckCircle2
                  className={`h-4 w-4 shrink-0 ${
                    item.to ? 'text-[#34D399]' : 'text-[#38BDF8]'
                  }`}
                />
                {item.to ? (
                  <RouteLink
                    to={item.to}
                    id="hero-warranty-trust-link"
                    className="underline decoration-[#34D399]/60 underline-offset-4 transition-colors hover:text-[#34D399]"
                  >
                    {item.label}
                  </RouteLink>
                ) : (
                  <span>{item.label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
