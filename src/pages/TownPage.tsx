import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import {
  BUSINESS,
  OFFICIAL_TOWNS,
  WORKMANSHIP_GUARANTEE,
  type OfficialTown,
} from '../data/services';
import { RouteLink } from '../lib/router';
import { MotorsportRule } from '../components/MotorsportRule';

interface TownPageProps {
  town: OfficialTown;
  onBuildQuoteForTown: (townName: string) => void;
}

export function TownPage({ town, onBuildQuoteForTown }: TownPageProps) {
  const otherTowns = OFFICIAL_TOWNS.filter((t) => t.slug !== town.slug);

  return (
    <div className="bg-[#F8FAFC] text-slate-900">
      {/* Dark Obsidian Town Hero (Service-Area Business — NO Street Address) */}
      <section className="obsidian-surface relative overflow-hidden py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <MotorsportRule size="md" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0EA5E9]">
                Mobile Service-Area Dispatch · {town.county}
              </span>
            </div>
            <h1 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
              Flat-Rate Mobile Mechanic in {town.name}, {town.state}.
            </h1>
            <p className="mt-3.5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {town.localHighlight} Serving ZIP{town.zips.length > 1 ? 's' : ''}{' '}
              <strong className="text-white tabular-nums">
                {town.zips.join(', ')}
              </strong>{' '}
              with zero parts markup, split-beam torque verification, and open
              Saturday &amp; Sunday appointments.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                id={`town-quote-cta-${town.slug}`}
                onClick={() => onBuildQuoteForTown(town.name)}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-[#1C69D4] px-6 text-sm font-bold text-white shadow-lg shadow-[#1C69D4]/30 hover:bg-[#2563EB]"
              >
                <span>Build Instant Quote for {town.name}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 text-sm font-semibold text-white hover:bg-white/[0.12]"
              >
                <Phone className="h-4 w-4 text-[#0EA5E9]" />
                <span className="tabular-nums">Text / Call {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Local Highlights + Popular Services + Hours */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Popular Services in This Town */}
            <div className="apple-light-card rounded-3xl p-6 lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1C69D4]">
                <Wrench className="h-4 w-4" />
                <span>Most Booked in {town.name}, IL</span>
              </div>
              <h2 className="font-display mt-2 text-2xl font-extrabold text-slate-950">
                Upfront Flat-Rate Services Delivered to Your {town.name} Driveway
              </h2>
              <p className="mt-2 text-sm text-slate-600">{town.driveNote}.</p>

              <ul className="mt-5 space-y-3">
                {town.popularServices.map((svc) => (
                  <li
                    key={svc}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-slate-900"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                    <span>{svc}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <RouteLink
                  to="/services"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 text-xs font-bold text-slate-900 hover:border-[#1C69D4] hover:text-[#1C69D4]"
                >
                  <span>See All Services &amp; Quick Add-Ons</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </RouteLink>
                <RouteLink
                  to="/bmw-euro"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 text-xs font-bold text-slate-900 hover:border-[#1C69D4] hover:text-[#1C69D4]"
                >
                  <span>BMW / Euro Coding</span>
                </RouteLink>
                <RouteLink
                  to="/inspections"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 text-xs font-bold text-slate-900 hover:border-[#1C69D4] hover:text-[#1C69D4]"
                >
                  <span>Buyer / Seller Inspections</span>
                </RouteLink>
              </div>
            </div>

            {/* Hours & Warranty Card */}
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-3xl bg-[#070B14] p-6 text-white">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#34D399]">
                  <CalendarCheck2 className="h-4 w-4" />
                  <span>Open 7 Days a Week</span>
                </div>
                <h3 className="font-display mt-2 text-xl font-bold text-white">
                  {town.name} Service Hours
                </h3>
                <div className="mt-4 space-y-2.5 text-sm">
                  <div className="rounded-2xl border border-[#10B981]/30 bg-[#10B981]/10 p-3.5">
                    <p className="font-bold text-[#34D399]">
                      {BUSINESS.hours.weekend}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-200">
                      {BUSINESS.hours.weekendEdge}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                    <p className="font-semibold text-white">
                      {BUSINESS.hours.weekday}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {BUSINESS.hours.weekdayEvening}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-[#10B981]/30 bg-emerald-50/80 p-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#065F46]">
                  <ShieldCheck className="h-4 w-4 text-[#059669]" />
                  <span>{WORKMANSHIP_GUARANTEE.badge}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  {WORKMANSHIP_GUARANTEE.fullText}
                </p>
                <RouteLink
                  to="/warranty"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#065F46] hover:underline"
                >
                  <span>Read Full 3-Part Warranty →</span>
                </RouteLink>
              </div>
            </div>
          </div>

          {/* Nearby NW Chicagoland Town Links */}
          <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              <MapPin className="h-4 w-4 text-[#1C69D4]" />
              <span>Nearby Official Service Communities</span>
            </div>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {otherTowns.map((t) => (
                <RouteLink
                  key={t.slug}
                  to={`/${t.slug}`}
                  className="inline-flex min-h-[40px] items-center rounded-full border border-slate-200 bg-[#F8FAFC] px-4 text-xs font-semibold text-slate-700 transition-colors hover:border-[#1C69D4] hover:text-[#1C69D4]"
                >
                  {t.name}, {t.state}
                </RouteLink>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
