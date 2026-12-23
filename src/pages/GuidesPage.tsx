import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  CheckCircle2,
  Download,
  FileText,
  Mail,
  MessageSquareText,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  BUSINESS,
  DIGITAL_GUIDES,
  type DigitalGuideItem,
} from '../data/services';
import { RouteLink } from '../lib/router';
import { MotorsportRule } from '../components/MotorsportRule';

export function GuidesPage() {
  const [activeGuide, setActiveGuide] = useState<DigitalGuideItem | null>(null);

  return (
    <div className="bg-[#F8FAFC] text-slate-900">
      {/* Dark Obsidian Storefront Hero */}
      <section className="obsidian-surface relative overflow-hidden py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <MotorsportRule size="md" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0EA5E9]">
                ChiBori Garage Digital DIY Storefront
              </span>
            </div>
            <h1 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
              Field-Tested PDF Guides &amp; Torque Checklists ($5–$15).
            </h1>
            <p className="mt-3.5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Clean, printable driveway playbooks compiled from accredited
              sources —{' '}
              <strong className="text-white">
                OEM factory specs, NHTSA recall/TSB data, and ASE industry
                standards
              </strong>{' '}
              — built from real builds we film on ChiBori Garage YouTube.
            </p>

            {/* Accredited Source Trust Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                'OEM Factory Torque & Fluid Specs',
                'NHTSA Recalls & TSB Citations',
                'ASE / SAE Service Standards',
                'Printable Glovebox PDFs',
              ].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-slate-100"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#34D399]" />
                  <span>{pill}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Guide Catalog Grid */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-slate-950 sm:text-3xl">
                Downloadable PDF Playbooks
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Save hours of forum guesswork with verified fastener specs, tool
                lists, and step-by-step checklists.
              </p>
            </div>
            <a
              href={BUSINESS.youtube.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C69D4] hover:underline"
            >
              <span>Watch matching builds on ChiBori Garage YouTube</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {DIGITAL_GUIDES.map((guide) => {
              const hasDirectCheckout = Boolean(guide.checkoutUrl.trim());
              return (
                <article
                  key={guide.id}
                  id={`guide-card-${guide.id}`}
                  className="apple-light-card flex flex-col justify-between rounded-3xl p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#070B14] px-3 py-1 text-[11px] font-bold text-[#7DD3FC]">
                        <FileText className="h-3.5 w-3.5" />
                        <span>{guide.pagesLabel}</span>
                      </span>
                      <span className="font-display text-2xl font-extrabold text-slate-950 tabular-nums">
                        ${guide.price}
                      </span>
                    </div>

                    <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-[#1C69D4]">
                      {guide.platform}
                    </p>
                    <h3 className="font-display mt-1 text-xl font-bold leading-snug text-slate-950">
                      {guide.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {guide.description}
                    </p>

                    {/* Accredited Citations */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {guide.sources.map((src) => (
                        <span
                          key={src}
                          className="rounded-full border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                        >
                          {src}
                        </span>
                      ))}
                    </div>

                    {/* Key Contents */}
                    <ul className="mt-4 space-y-2 border-t border-slate-200/80 pt-4 text-sm text-slate-700">
                      {guide.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    {hasDirectCheckout ? (
                      <a
                        href={guide.checkoutUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#1C69D4] px-5 text-sm font-bold text-white transition-colors hover:bg-[#2563EB]"
                      >
                        <Download className="h-4 w-4" />
                        <span>Buy &amp; Download PDF — ${guide.price}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        id={`guide-buy-${guide.id}`}
                        onClick={() => setActiveGuide(guide)}
                        className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#070B14] px-5 text-sm font-bold text-white transition-colors hover:bg-[#1C69D4]"
                      >
                        <Download className="h-4 w-4" />
                        <span>Get Instant PDF Copy — ${guide.price}</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Prefer We Wrench Instead Strip */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl bg-[#070B14] p-6 text-white sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1C69D4]/20 text-[#0EA5E9]">
                <BookOpenCheck className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-white">
                  Rather Have Christopher Handle It in Your Driveway?
                </h2>
                <p className="mt-1 text-sm text-slate-300">
                  Live in NW Chicagoland? Skip crawling under jack stands and
                  book flat-rate mobile service 7 days a week.
                </p>
              </div>
            </div>
            <RouteLink
              to="/#configurator"
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full bg-[#1C69D4] px-5 text-sm font-bold text-white hover:bg-[#2563EB]"
            >
              <span>Build Driveway Quote</span>
              <ArrowRight className="h-4 w-4" />
            </RouteLink>
          </div>
        </div>
      </section>

      {/* Clean Checkout Stub Modal (Ready to Wire to Stripe / Gumroad / Lemon Squeezy) */}
      {activeGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Order ${activeGuide.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-3xl border border-white/15 bg-[#0B1120] p-6 text-white shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0EA5E9]">
                  Digital PDF Delivery · ${activeGuide.price}
                </span>
                <h3 className="font-display mt-1 text-lg font-bold text-white">
                  {activeGuide.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close guide dialog"
                onClick={() => setActiveGuide(null)}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-slate-200 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-300">
              Request this printable PDF directly via Text or Email — Christopher
              will reply with a quick Square/Zelle link and deliver the PDF
              straight to your inbox.
            </p>

            <div className="mt-5 space-y-2.5">
              <a
                href={`sms:${BUSINESS.phoneRaw}?&body=${encodeURIComponent(
                  `Hi Christopher! I'd like to grab the "${activeGuide.title}" PDF guide ($${activeGuide.price}).`
                )}`}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#1C69D4] px-5 text-sm font-bold text-white hover:bg-[#2563EB]"
              >
                <MessageSquareText className="h-4 w-4" />
                <span>Request via Text (${activeGuide.price})</span>
              </a>
              <a
                href={`mailto:${BUSINESS.email}?subject=${encodeURIComponent(
                  `DIY Guide Request: ${activeGuide.title} ($${activeGuide.price})`
                )}&body=${encodeURIComponent(
                  `Hi Christopher,\n\nPlease send the payment link and PDF copy for:\n${activeGuide.title} ($${activeGuide.price}).`
                )}`}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 text-sm font-semibold text-white hover:bg-white/[0.12]"
              >
                <Mail className="h-4 w-4 text-[#0EA5E9]" />
                <span>Request via Email</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
