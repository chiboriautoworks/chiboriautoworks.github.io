import { useState } from 'react';
import type { User } from 'firebase/auth';
import { Inbox, MapPin, Menu, Phone, ReceiptText, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BUSINESS, OFFICIAL_TOWNS } from '../data/services';
import { isOwnerAdmin } from '../lib/firebase';
import { RouteLink } from '../lib/router';
import { normalizePathname, useRouter } from '../lib/router-context';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  quoteItemCount: number;
  quoteTotal: number;
  hasCustomQuote: boolean;
  user: User | null;
  inboxBadgeCount: number;
  onOpenQuote: () => void;
  onOpenDispatchInbox: () => void;
}

/**
 * Desktop top bar intentionally limited to 5 core interactive items:
 * Services, BMW / Euro, Inspections, (224) 634-4206, and Quote 0 $0.
 * Gift Cards, Guides, Warranty, Policies & all 8 /[town]-il/ links live cleanly
 * in the Footer and the mobile hamburger drawer.
 */
const DESKTOP_NAV_LINKS = [
  { label: 'Services', to: '/services/' },
  { label: 'BMW / Euro', to: '/bmw-euro/' },
  { label: 'Inspections', to: '/inspections/' },
];

const MOBILE_NAV_LINKS = [
  { label: 'Home & Instant Quote', to: '/#configurator' },
  { label: 'Services & Add-Ons', to: '/services/' },
  { label: 'BMW / Euro Coding', to: '/bmw-euro/' },
  { label: 'Buyer & Seller Inspections ($110)', to: '/inspections/' },
  { label: 'Digital Gift Cards', to: '/gift-cards/' },
  { label: 'Paid DIY Guides ($5–$15)', to: '/guides/' },
  { label: '3-Part Warranty', to: '/warranty/' },
  { label: 'Service Policies', to: '/policies/' },
];

export function Navbar({
  quoteItemCount,
  quoteTotal,
  hasCustomQuote,
  user,
  inboxBadgeCount,
  onOpenQuote,
  onOpenDispatchInbox,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useRouter();
  const admin = isOwnerAdmin(user);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#070B14]/88 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        {/* Brand + Live Weekend Availability Dot */}
        <RouteLink
          to="/"
          id="nav-brand-link"
          onClick={() => setMobileMenuOpen(false)}
          className="group flex min-w-0 items-center gap-2.5 sm:gap-3 focus:outline-none"
        >
          <BrandLogo
            size={36}
            className="ring-1 ring-white/15 transition-transform duration-200 group-hover:scale-105 sm:h-10 sm:w-10"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-display whitespace-nowrap text-[14px] font-bold tracking-tight text-white sm:text-base">
                Chibori Auto Works
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-300">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              <span className="whitespace-nowrap">
                Weekend Slots Open
                <span className="hidden sm:inline"> · Sat &amp; Sun 9–5</span>
              </span>
            </div>
          </div>
        </RouteLink>

        {/* Desktop Core Navigation (3 links + Phone + Live Quote = 5 core items) */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {DESKTOP_NAV_LINKS.map((link) => {
            const active = pathname === normalizePathname(link.to);
            return (
              <RouteLink
                key={link.to}
                to={link.to}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-white/12 text-white'
                    : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                {link.label}
              </RouteLink>
            );
          })}
        </nav>

        {/* Right Actions: Direct Phone (desktop) + Live Quote Pill + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <a
            href={`tel:${BUSINESS.phoneRaw}`}
            id="nav-phone-link"
            className="hidden min-h-[40px] items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-sm font-semibold text-slate-100 transition-colors hover:border-white/25 hover:bg-white/[0.1] hover:text-white lg:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-[#0EA5E9]" />
            <span className="tabular-nums">{BUSINESS.phoneDisplay}</span>
          </a>

          <button
            type="button"
            id="nav-quote-pill"
            onClick={onOpenQuote}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-[#1C69D4] px-3 py-2 text-xs font-semibold text-white shadow-sm shadow-[#1C69D4]/30 transition-all hover:bg-[#2563EB] active:scale-[0.98] sm:gap-2 sm:px-4 sm:text-sm"
          >
            <ReceiptText className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span className="hidden sm:inline">Quote</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white/20 px-1.5 text-[11px] font-bold tabular-nums">
              {quoteItemCount}
            </span>
            <span className="border-l border-white/25 pl-1.5 font-bold tabular-nums sm:pl-2">
              ${quoteTotal}
              {hasCustomQuote ? '+' : ''}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            id="nav-mobile-menu-toggle"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/[0.08] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation (All Pages + 8 Service Towns + Dispatch Inbox) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            aria-label="Mobile Navigation"
            className="max-h-[82vh] overflow-y-auto border-t border-white/[0.08] bg-[#0B1120] lg:hidden"
          >
            <div className="space-y-1 px-4 py-3">
              {MOBILE_NAV_LINKS.map((link) => {
                const active = pathname === normalizePathname(link.to);
                return (
                  <RouteLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#1C69D4]/20 text-white'
                        : 'text-slate-200 hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="text-xs text-slate-400">Open →</span>
                  </RouteLink>
                );
              })}

              {/* 8 Official NW Chicagoland Town Links */}
              <div className="mt-2 rounded-xl border border-white/10 bg-white/[0.02] p-3">
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0EA5E9]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>NW Chicagoland Service Towns</span>
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {OFFICIAL_TOWNS.map((town) => (
                    <RouteLink
                      key={town.slug}
                      to={`/${town.slug}/`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="rounded-full border border-white/10 bg-[#070B14] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#0EA5E9]/50 hover:text-white"
                    >
                      {town.name}
                    </RouteLink>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDispatchInbox();
                }}
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-xl px-3.5 text-sm font-semibold text-[#7DD3FC] hover:bg-white/[0.06]"
              >
                <span className="inline-flex items-center gap-2">
                  <Inbox className="h-4 w-4" />
                  <span>
                    {admin
                      ? 'Owner Dispatch Inbox'
                      : user
                        ? 'My Saved Quotes'
                        : 'Saved Quotes / Owner Inbox'}
                  </span>
                </span>
                {inboxBadgeCount > 0 && (
                  <span className="rounded-full bg-[#10B981] px-2 py-0.5 text-[11px] font-bold text-slate-950 tabular-nums">
                    {inboxBadgeCount}
                  </span>
                )}
              </button>

              <div className="mt-2 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-slate-300">
                <span>Call or Text Christopher</span>
                <a
                  href={`tel:${BUSINESS.phoneRaw}`}
                  className="font-semibold text-[#0EA5E9] tabular-nums"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
