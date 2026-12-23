import { ArrowUpRight, Mail, MapPin, Phone, Star } from 'lucide-react';
import { BUSINESS, GOOGLE_REVIEW_URL, OFFICIAL_TOWNS } from '../data/services';
import { BrandLogo } from './BrandLogo';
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

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onOpenDispatchInbox: () => void;
}

export function Footer({ onOpenDispatchInbox }: FooterProps) {
  const hasGoogleReviewLink = Boolean(GOOGLE_REVIEW_URL.trim());

  return (
    <footer className="border-t border-white/[0.08] bg-[#070B14] pb-24 pt-12 text-slate-300 lg:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-3.5">
              <BrandLogo size={48} className="ring-1 ring-white/15" />
              <div>
                <p className="font-display text-lg font-extrabold text-white">
                  {BUSINESS.name}
                </p>
                <p className="text-xs text-slate-400">
                  {BUSINESS.owner} · {BUSINESS.role}
                </p>
              </div>
            </div>
            <div className="mt-3.5">
              <MotorsportRule size="sm" />
            </div>
            <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-slate-400">
              Flat-rate mobile automotive maintenance, brake service, BMW /
              European specialty, and Launch X431 PROS ELITE diagnostics
              delivered straight to your Northwest Chicagoland driveway.
            </p>
            <p className="mt-2.5 text-xs font-medium text-slate-400">
              Accepted Payments: {BUSINESS.payments.join(' · ')}
            </p>
          </div>

          {/* Operating Hours (H2 for clean heading hierarchy without H2->H3 skip) */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Operating Hours
            </h2>
            <ul className="mt-3.5 space-y-2 text-sm">
              <li className="rounded-xl border border-[#10B981]/25 bg-[#10B981]/[0.08] p-3">
                <p className="font-bold text-[#34D399]">Sat – Sun: 9:00 AM – 5:00 PM</p>
                <p className="mt-0.5 text-xs text-slate-300">
                  Open weekends when 4 out of 5 local shops are closed
                </p>
              </li>
              <li className="pt-1">
                <p className="font-semibold text-white">Mon – Fri: 9:00 AM – 5:00 PM</p>
                <p className="mt-0.5 text-xs text-slate-400">
                  5:00 PM – 7:00 PM by appointment for quick jobs
                </p>
              </li>
            </ul>
          </div>

          {/* Service Area (Service-Area Business — NO Street Address) */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Official Service Area
            </h2>
            <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#0EA5E9]">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span>Mobile Service-Area Business · NW Chicagoland, IL</span>
            </p>
            <ul className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-slate-400">
              {OFFICIAL_TOWNS.map((town) => (
                <li key={town.name}>
                  {town.name}, {town.state}
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Approved Channels ONLY (YouTube, Google Reviews, Instant Booking) */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Connect &amp; Book
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li>
                <a
                  href={`tel:${BUSINESS.phoneRaw}`}
                  className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-[#0EA5E9] tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#0EA5E9]" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="inline-flex items-center gap-2 whitespace-nowrap text-xs text-slate-300 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#0EA5E9]" />
                  <span>{BUSINESS.email}</span>
                </a>
              </li>
              <li className="pt-0.5">
                <a
                  href={BUSINESS.youtube.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#FDA4AF] transition-colors hover:text-white"
                >
                  <YouTubeMark className="h-4 w-4 text-[#E11D48]" />
                  <span>ChiBori Garage YouTube</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                {hasGoogleReviewLink ? (
                  <a
                    href={GOOGLE_REVIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="footer-google-review-link"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-slate-200 transition-colors hover:text-white"
                  >
                    <Star className="h-4 w-4 text-amber-400" />
                    <span>Leave a Google Review</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <a
                    href="#reviews-faq"
                    id="footer-google-review-link"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-slate-200 transition-colors hover:text-white"
                  >
                    <Star className="h-4 w-4 text-amber-400" />
                    <span>Leave a Google Review</span>
                  </a>
                )}
              </li>
              <li>
                <a
                  href="#configurator"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#0EA5E9] transition-colors hover:text-white"
                >
                  <span>Instant Driveway Quote →</span>
                </a>
              </li>
              <li>
                <button
                  type="button"
                  id="footer-dispatch-portal-btn"
                  onClick={onOpenDispatchInbox}
                  className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-400 transition-colors hover:text-white"
                >
                  <span>Owner Dispatch &amp; Saved Quotes</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-5 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} {BUSINESS.name}. All rights reserved. Mobile
            Service-Area Business serving Northwest Chicagoland, IL.
          </p>
          <p>Flat-rate labor · Zero parts markup · Torque-verified</p>
        </div>
      </div>
    </footer>
  );
}
