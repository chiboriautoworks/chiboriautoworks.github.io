import { useState } from 'react';
import {
  ChevronDown,
  ExternalLink,
  Film,
  Play,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BUSINESS, FEATURED_BUILDS, TRUSTED_TOOLS } from '../data/services';
import { MotorsportRule } from './MotorsportRule';

function YouTubeMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.25 3.6-6.25 3.6Z" />
    </svg>
  );
}

interface YouTubeCinemaHubProps {
  onSubmitCarForEpisode: () => void;
}

export function YouTubeCinemaHub({
  onSubmitCarForEpisode,
}: YouTubeCinemaHubProps) {
  const [playingEmbed, setPlayingEmbed] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);

  return (
    <section
      id="youtube-hub"
      className="relative scroll-mt-20 overflow-hidden bg-[#070B14] py-12 text-white sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cinema Section Header */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <MotorsportRule size="md" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FB7185]">
                Watch Us Wrench · Proof of Work
              </span>
            </div>
            <h2 className="font-display mt-2.5 text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl">
              ChiBori Garage on YouTube.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
              Watch real diagnostics, revivals, BMW B58 craftsmanship, and
              honest driveway maintenance in action.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BUSINESS.youtube.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="youtube-subscribe-cta"
              className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[#E11D48] px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#E11D48]/25 transition-all hover:bg-[#BE123C] active:scale-[0.98]"
            >
              <YouTubeMark className="h-5 w-5" />
              <span>Subscribe on YouTube</span>
            </a>

            <button
              type="button"
              id="youtube-submit-car-cta"
              onClick={onSubmitCarForEpisode}
              className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:border-white/30 hover:bg-white/[0.12]"
            >
              <Film className="h-4 w-4 text-[#0EA5E9]" />
              <span>Submit Your Car for an Episode</span>
            </button>
          </div>
        </div>

        {/* Featured Ep. 1 Cinema Frame */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-white/12 bg-[#0B1120] shadow-2xl shadow-black/60">
          <div className="grid lg:grid-cols-12">
            {/* 16:9 Cinema Video Player — Centered Overlay Play Button (Zero Clipping) */}
            <div className="relative aspect-video w-full overflow-hidden bg-black lg:col-span-8">
              {playingEmbed ? (
                <iframe
                  title={BUSINESS.youtube.featuredTitle}
                  src={`https://www.youtube.com/embed/${BUSINESS.youtube.featuredVideoId}?autoplay=1&rel=0`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <button
                  type="button"
                  id="youtube-play-ep1"
                  onClick={() => setPlayingEmbed(true)}
                  aria-label={`Play ${BUSINESS.youtube.featuredTitle}`}
                  className="group relative block h-full w-full cursor-pointer overflow-hidden text-left"
                >
                  <img
                    src="/assets/chrysler-300-revival.jpg"
                    alt="2014 Chrysler 300 revival episode preview"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B14]/90 via-[#070B14]/25 to-[#070B14]/35" />
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#E11D48] text-white shadow-2xl shadow-[#E11D48]/50 transition-transform duration-200 group-hover:scale-110">
                      <Play className="ml-1 h-8 w-8 fill-current" />
                    </span>
                  </div>
                  <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full bg-[#070B14]/85 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-[#E11D48]" />
                    <span>{BUSINESS.youtube.featuredEpisodeLabel}</span>
                  </div>
                  <div className="pointer-events-none absolute bottom-4 left-4 right-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#38BDF8]">
                      Featured Video · Click to Play
                    </p>
                    <p className="font-display mt-0.5 text-base font-bold text-white sm:text-xl">
                      {BUSINESS.youtube.featuredTitle}
                    </p>
                  </div>
                </button>
              )}
            </div>

            {/* Right Cinema Editorial Panel */}
            <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E11D48]/20 px-3 py-1 text-xs font-bold text-[#FDA4AF]">
                  <YouTubeMark className="h-3.5 w-3.5" />
                  @ChiBoriGarage · Ep. 1
                </span>
                <h3 className="font-display mt-3 text-lg font-bold leading-snug text-white sm:text-xl">
                  {BUSINESS.youtube.featuredTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  Real troubleshooting, zero fake drama. Follow along as
                  Christopher inspects fluids, tests charging &amp; battery
                  systems, runs live diagnostics, and brings a 4-year parked
                  Chrysler 300 back to life.
                </p>

                <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#34D399]">
                    <Sparkles className="h-4 w-4" />
                    <span>Feature Your Car &amp; Get a Bonus</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Opt in during booking to be considered for ChiBori Garage
                    and receive a{' '}
                    <strong className="text-white">
                      free digital torque &amp; health summary
                    </strong>
                    .
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-2">
                <button
                  type="button"
                  onClick={onSubmitCarForEpisode}
                  className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1C69D4] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
                >
                  <Film className="h-4 w-4" />
                  <span>Submit Your Car for an Episode</span>
                </button>
                <a
                  href={BUSINESS.youtube.featuredVideoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white"
                >
                  <span>Open Ep. 1 Directly on YouTube</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Scrollable Showcase of Featured Garage Builds */}
        <div className="mt-8">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-white sm:text-lg">
              Featured &amp; Upcoming Garage Builds
            </h3>
            <span className="text-xs text-slate-400 md:hidden">Swipe →</span>
          </div>

          <div className="no-scrollbar mt-3.5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 md:grid md:grid-cols-3 md:overflow-visible">
            {FEATURED_BUILDS.map((build) => (
              <a
                key={build.id}
                href={build.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-w-[275px] snap-start overflow-hidden rounded-2xl border border-white/10 bg-[#0B1120] transition-all hover:border-white/25 md:min-w-0"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
                  <img
                    src={build.image}
                    alt={build.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/85 via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-[#070B14]/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                    {build.tag}
                  </span>
                </div>
                <div className="p-4">
                  <h4 className="font-display text-sm font-bold text-white group-hover:text-[#0EA5E9] sm:text-base">
                    {build.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {build.subtitle}
                  </p>
                  <span className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0EA5E9]">
                    <span>{build.cta}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Collapsible "Tools & Parts We Trust" Strip with FTC Disclosure */}
        <div className="mt-7 overflow-hidden rounded-2xl border border-white/10 bg-[#0B1120]">
          <button
            type="button"
            id="tools-trust-toggle"
            aria-expanded={toolsOpen}
            onClick={() => setToolsOpen((v) => !v)}
            className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-white/[0.03] sm:px-6"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1C69D4]/20 text-[#0EA5E9]">
                <Wrench className="h-4 w-4" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-white sm:text-base">
                  Tools &amp; Parts We Trust in the ChiBori Mobile Kit
                </p>
                <p className="text-xs text-slate-400">
                  See the exact diagnostic, torque, and coding gear featured on
                  ChiBori Garage.
                </p>
              </div>
            </div>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                toolsOpen ? 'rotate-180 text-white' : ''
              }`}
            />
          </button>

          <AnimatePresence>
            {toolsOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden border-t border-white/10"
              >
                <div className="p-5 sm:p-6">
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {TRUSTED_TOOLS.map((tool) => (
                      <a
                        key={tool.name}
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer sponsored"
                        className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#070B14] p-4 transition-colors hover:border-[#0EA5E9]/40"
                      >
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#0EA5E9]">
                            {tool.category}
                          </span>
                          <h4 className="font-display mt-1.5 text-sm font-bold text-white">
                            {tool.name}
                          </h4>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                            {tool.why}
                          </p>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-slate-200 hover:text-white">
                          <span>View Gear Slot</span>
                          <ExternalLink className="h-3 w-3" />
                        </span>
                      </a>
                    ))}
                  </div>
                  <p className="mt-4 text-[11px] text-slate-400">
                    FTC Disclosure: As an Amazon Associate, ChiBori Garage earns
                    from qualifying purchases. We only list equipment and
                    consumables we genuinely use on client and shop vehicles.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
