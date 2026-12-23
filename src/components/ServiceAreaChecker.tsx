import { useState } from 'react';
import { ArrowRight, CalendarCheck2, CheckCircle2, MapPin, Search, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  BUSINESS,
  NEARBY_ZIPS,
  OFFICIAL_TOWNS,
  WORKMANSHIP_GUARANTEE,
} from '../data/services';
import { RouteLink } from '../lib/router';
import { MotorsportRule } from './MotorsportRule';

interface ServiceAreaCheckerProps {
  selectedTown: string;
  onSelectTownForQuote: (townName: string, customTown?: string) => void;
}

export function ServiceAreaChecker({
  selectedTown,
  onSelectTownForQuote,
}: ServiceAreaCheckerProps) {
  const [activeTownName, setActiveTownName] = useState<string>(
    OFFICIAL_TOWNS.some((t) => t.name === selectedTown)
      ? selectedTown
      : 'Barrington'
  );
  const [zipInput, setZipInput] = useState('');
  const [zipMatch, setZipMatch] = useState<{
    status: 'official' | 'nearby' | 'check';
    label: string;
    townValue: string;
    customTown?: string;
    note: string;
  } | null>(null);

  const activeTownObj =
    OFFICIAL_TOWNS.find((t) => t.name === activeTownName) ?? OFFICIAL_TOWNS[1];

  const handleZipChange = (raw: string) => {
    const cleaned = raw.replace(/\D/g, '').slice(0, 5);
    setZipInput(cleaned);

    if (cleaned.length < 5) {
      setZipMatch(null);
      return;
    }

    const official = OFFICIAL_TOWNS.find((t) =>
      (t.zips as readonly string[]).includes(cleaned)
    );
    if (official) {
      setActiveTownName(official.name);
      setZipMatch({
        status: 'official',
        label: `${official.name}, IL (${cleaned})`,
        townValue: official.name,
        note: official.driveNote,
      });
      return;
    }

    if (NEARBY_ZIPS[cleaned]) {
      const nearbyName = NEARBY_ZIPS[cleaned];
      setZipMatch({
        status: 'nearby',
        label: `${nearbyName}, IL (${cleaned})`,
        townValue: 'Other Nearby Town',
        customTown: `${nearbyName} (${cleaned})`,
        note: 'Surrounding NW Chicagoland coverage confirmed — Weekend & weekday driveway slots open.',
      });
      return;
    }

    setZipMatch({
      status: 'check',
      label: `ZIP ${cleaned}`,
      townValue: 'Other Nearby Town',
      customTown: `ZIP ${cleaned}`,
      note: `Outside our 8 core towns—text Christopher at ${BUSINESS.phoneDisplay} or submit a quote and we'll confirm mobile availability right away.`,
    });
  };

  const displayTitle = zipMatch
    ? zipMatch.status === 'check'
      ? `Nearby NW Chicagoland Check (${zipMatch.label})`
      : `Yes! Mobile driveway service is available in ${zipMatch.label} — Weekend slots open.`
    : `Yes! Mobile driveway service is available in ${activeTownObj.name}, ${activeTownObj.state} — Weekend slots open.`;

  const displayNote = zipMatch ? zipMatch.note : activeTownObj.driveNote;

  return (
    <section
      id="service-area"
      className="scroll-mt-20 bg-[#F8FAFC] py-12 text-slate-900 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Town Pills + ZIP Checker */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <MotorsportRule />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1C69D4]">
                NW Chicagoland Service-Area Business
              </span>
            </div>
            <h2 className="font-display mt-2.5 text-3xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-4xl">
              We Roll Straight to Your Driveway Across NW Chicagoland.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              Tap your town or enter your Illinois ZIP code to confirm mobile
              availability and launch a pre-filled quote—zero shop drop-off
              required.
            </p>

            {/* ZIP Code Input */}
            <div className="mt-5 max-w-md">
              <label
                htmlFor="service-area-zip"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500"
              >
                Check Your 5-Digit ZIP Code
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="service-area-zip"
                  type="text"
                  inputMode="numeric"
                  placeholder="Enter ZIP (e.g. 60010, 60102, 60014, 60142)"
                  value={zipInput}
                  onChange={(e) => handleZipChange(e.target.value)}
                  className="h-11 w-full rounded-2xl border border-slate-200 bg-white pl-11 pr-4 text-sm font-medium text-slate-950 shadow-xs placeholder:text-slate-400 focus:border-[#1C69D4] focus:outline-none tabular-nums"
                />
              </div>
            </div>

            {/* Official 8 Towns Interactive Pills */}
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                8 Core Illinois Service Communities
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {OFFICIAL_TOWNS.map((town) => {
                  const isActive =
                    !zipMatch && activeTownName === town.name;
                  return (
                    <button
                      key={town.name}
                      type="button"
                      id={`area-town-${town.name.toLowerCase().replace(/\s+/g, '-')}`}
                      onClick={() => {
                        setZipInput('');
                        setZipMatch(null);
                        setActiveTownName(town.name);
                      }}
                      className={`inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                        isActive
                          ? 'bg-[#070B14] text-white shadow-sm'
                          : 'border border-slate-200 bg-white text-slate-700 hover:border-[#1C69D4]/40 hover:text-slate-950'
                      }`}
                    >
                      <MapPin
                        className={`h-3.5 w-3.5 ${
                          isActive ? 'text-[#0EA5E9]' : 'text-slate-400'
                        }`}
                      />
                      <span>{town.name}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 text-xs text-slate-500">
                Plus surrounding Northwest Chicagoland communities (Cary,
                Dundee, Hoffman Estates, Palatine, McHenry &amp; nearby).
              </p>
            </div>
          </div>

          {/* Right Column: Instant Confirmation Card + Workmanship Guarantee */}
          <div className="lg:col-span-5">
            <motion.div
              key={displayTitle}
              initial={{ opacity: 0.85, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="apple-light-card overflow-hidden rounded-3xl p-5 sm:p-6"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#10B981]/15 text-[#059669]">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#059669]">
                    Service Area Confirmed
                  </p>
                  <p className="text-xs text-slate-500">
                    Mobile Driveway Dispatch · Illinois
                  </p>
                </div>
              </div>

              <h3
                id="service-area-confirmation-heading"
                className="font-display mt-4 text-lg font-bold leading-snug text-slate-950 sm:text-xl"
              >
                {displayTitle}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {displayNote}
              </p>

              <div className="mt-4 space-y-1.5 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-3.5 text-xs text-slate-700">
                <div className="flex items-center gap-2 font-semibold text-slate-900">
                  <CalendarCheck2 className="h-4 w-4 text-[#1C69D4]" />
                  <span>{BUSINESS.hours.weekend} (Prime Weekend Service)</span>
                </div>
                <p className="pl-6 text-slate-600">
                  {BUSINESS.hours.weekday} · {BUSINESS.hours.weekdayEvening}
                </p>
              </div>

              <div className="mt-3.5 flex items-start gap-2 rounded-2xl border border-[#10B981]/25 bg-emerald-50/70 p-3 text-xs text-slate-700">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                <span>
                  {WORKMANSHIP_GUARANTEE.fullText}{' '}
                  <RouteLink
                    to="/warranty"
                    className="font-bold text-[#065F46] underline underline-offset-2 hover:text-[#1C69D4]"
                  >
                    Read 3-Part Warranty →
                  </RouteLink>
                </span>
              </div>

              <button
                type="button"
                id="service-area-launch-configurator"
                onClick={() =>
                  onSelectTownForQuote(
                    zipMatch ? zipMatch.townValue : activeTownObj.name,
                    zipMatch?.customTown
                  )
                }
                className="mt-5 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1C69D4] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#1C69D4]/30 transition-all hover:bg-[#2563EB] active:scale-[0.98]"
              >
                <span>
                  Build Quote for{' '}
                  {zipMatch
                    ? zipMatch.customTown || zipMatch.townValue
                    : activeTownObj.name}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>

              {!zipMatch && (
                <RouteLink
                  to={`/${activeTownObj.slug}`}
                  className="mt-2.5 flex min-h-[40px] w-full items-center justify-center rounded-full text-xs font-semibold text-[#1C69D4] hover:underline"
                >
                  View {activeTownObj.name}, {activeTownObj.state} Local Service Page →
                </RouteLink>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
