import { ArrowUpRight, Mail, MapPin, Phone, Star } from 'lucide-react';
import { BUSINESS, GOOGLE_REVIEW_URL, OFFICIAL_TOWNS } from '../data/services';
import { RouteLink } from '../lib/router';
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

const SITE_LINKS = [
  { label: 'Services & Add-Ons', to: '/services/' },
  { label: 'BMW / Euro Coding', to: '/bmw-euro/' },
  { label: 'Buyer & Seller Inspections', to: '/inspections/' },
  { label: '3-Part Warranty', to: '/warranty/' },
  { label: 'Business Policies', to: '/policies/' },
  { label: 'Digital Gift Cards', to: '/gift-cards/' },
  { label: 'Paid DIY Guides', to: '/guides/' },
];

export function Footer({ onOpenDispatchInbox }: FooterProps) {
  const hasGoogleReviewLink = Boolean(GOOGLE_REVIEW_URL.trim());

  return (
    <footer className="border-t border-white/[0.08] bg-[#070B14] pb-24 pt-12 text-slate-300 lg:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-3">
            <RouteLink to="/" className="flex items-center gap-3.5">
              <BrandLogo size={48} className="ring-1 ring-white/15" />
              <div>
                <p className="font-display text-lg font-extrabold text-white">
                  {BUSINESS.name}
                </p>
                <p className="text-xs text-slate-400">
                  {BUSINESS.owner} · {BUSINESS.role}
                </p>
              </div>
            </RouteLink>
            <div className="mt-3.5">
              <MotorsportRule size="sm" />
            </div>
            <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-slate-400">
              Flat-rate mobile automotive maintenance, brake service, BMW /
              European coding, and Launch X431 PROS ELITE diagnostics delivered
              straight to your Northwest Chicagoland driveway.
            </p>
            <p className="mt-2.5 text-xs font-medium text-slate-400">
              Accepted Payments: {BUSINESS.payments.join(' · ')}
            </p>
          </div>

          {/* Services, Warranty, Policies & Storefront */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Services &amp; Policies
            </h2>
            <ul className="mt-3.5 space-y-2 text-xs">
              {SITE_LINKS.map((item) => (
                <li key={item.to}>
                  <RouteLink
                    to={item.to}
                    className="font-medium text-slate-300 transition-colors hover:text-[#0EA5E9]"
                  >
                    {item.label}
                  </RouteLink>
                </li>
              ))}
            </ul>
            <div className="mt-4 rounded-xl border border-[#10B981]/25 bg-[#10B981]/[0.08] p-3 text-xs">
              <p className="font-bold text-[#34D399]">Sat – Sun: 9:00 AM – 5:00 PM</p>
              <p className="mt-0.5 text-slate-300">
                Mon – Fri: 9–5 PM (5–7 PM quick-job appts)
              </p>
            </div>
          </div>

          {/* Service Area — Clickable 8-Town Local Pages (NO Street Address) */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Official Service Area
            </h2>
            <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#0EA5E9]">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span>Mobile Service-Area Business · NW Chicagoland, IL</span>
            </p>
            <ul className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
              {OFFICIAL_TOWNS.map((town) => (
                <li key={town.slug}>
                  <RouteLink
                    to={`/${town.slug}/`}
                    className="text-slate-400 transition-colors hover:text-white hover:underline"
                  >
                    {town.name}, {town.state}
                  </RouteLink>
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
                  <RouteLink
                    to="/#reviews-faq"
                    id="footer-google-review-link"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-slate-200 transition-colors hover:text-white"
                  >
                    <Star className="h-4 w-4 text-amber-400" />
                    <span>Leave a Google Review</span>
                  </RouteLink>
                )}
              </li>
              <li>
                <RouteLink
                  to="/#configurator"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#0EA5E9] transition-colors hover:text-white"
                >
                  <span>Instant Driveway Quote →</span>
                </RouteLink>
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
          <div className="flex flex-wrap items-center gap-4">
            <RouteLink to="/warranty/" className="hover:text-slate-300">
              Warranty
            </RouteLink>
            <RouteLink to="/policies/" className="hover:text-slate-300">
              Policies &amp; Privacy
            </RouteLink>
            <span>Flat-rate labor · Zero parts markup · Torque-verified</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
