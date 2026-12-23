import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ClipboardCheck,
  Clock,
  Copy,
  Mail,
  MessageSquareText,
  ReceiptText,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  BOOKING_DEPOSIT,
  BUSINESS,
  EMERGENCY_SURCHARGES,
  WORKMANSHIP_GUARANTEE,
  buildQuoteSummaryText,
} from '../data/services';
import { RouteLink } from '../lib/router';
import { useRouter } from '../lib/router-context';
import type {
  EmergencySurchargeId,
  PartsPreference,
  QuoteState,
  QuoteTotals,
} from '../types/quote';

interface QuoteSpecSheetProps {
  quote: QuoteState;
  totals: QuoteTotals;
  isDrawer?: boolean;
  onCloseDrawer?: () => void;
  onUpdateQuote: (updater: (prev: QuoteState) => QuoteState) => void;
}

export function QuoteSpecSheet({
  quote,
  totals,
  isDrawer = false,
  onCloseDrawer,
  onUpdateQuote,
}: QuoteSpecSheetProps) {
  const { navigate } = useRouter();
  const [copied, setCopied] = useState(false);
  const [policyWarning, setPolicyWarning] = useState(false);

  const summaryText = useMemo(
    () => buildQuoteSummaryText(quote, totals),
    [quote, totals]
  );

  const smsHref = useMemo(() => {
    const encoded = encodeURIComponent(summaryText);
    return `sms:${BUSINESS.phoneRaw}?&body=${encoded}`;
  }, [summaryText]);

  const mailtoHref = useMemo(() => {
    const vehicleTitle = [
      quote.vehicle.year,
      quote.vehicle.make,
      quote.vehicle.model,
    ]
      .filter(Boolean)
      .join(' ');
    const subject = encodeURIComponent(
      `Instant Driveway Quote Request${vehicleTitle ? ` — ${vehicleTitle}` : ''} ($${totals.finalTotal})`
    );
    const body = encodeURIComponent(summaryText);
    return `mailto:${BUSINESS.email}?subject=${subject}&body=${body}`;
  }, [quote.vehicle, totals.finalTotal, summaryText]);

  const townDisplay =
    quote.vehicle.town === 'Other Nearby Town'
      ? quote.vehicle.customTown.trim() || 'Other NW Chicagoland Town'
      : quote.vehicle.town || 'Select your town';

  const vehicleDisplay = [
    quote.vehicle.year,
    quote.vehicle.make,
    quote.vehicle.model,
    quote.vehicle.trim,
  ]
    .map((s) => s.trim())
    .filter(Boolean)
    .join(' ');

  const isChiboriSourced = quote.partsPreference === 'source-oem';
  const dynamicWarrantyHeading = isChiboriSourced
    ? 'Parts + Labor Covered (12 mo / 12k mi workmanship)'
    : 'Labor-Only Coverage';
  const dynamicWarrantyDetail = isChiboriSourced
    ? WORKMANSHIP_GUARANTEE.sourcedSummary
    : WORKMANSHIP_GUARANTEE.byopSummary;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handlePolicyGuardClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!quote.policyAccepted) {
      e.preventDefault();
      setPolicyWarning(true);
    }
  };

  const setPartsMode = (pref: PartsPreference) => {
    onUpdateQuote((prev) => ({ ...prev, partsPreference: pref }));
  };

  const setSurcharge = (id: EmergencySurchargeId) => {
    onUpdateQuote((prev) => ({ ...prev, emergencySurcharge: id }));
  };

  return (
    <div
      role={isDrawer ? 'dialog' : undefined}
      aria-modal={isDrawer ? true : undefined}
      aria-label={isDrawer ? 'Your Live Driveway Quote' : undefined}
      className={
        isDrawer
          ? 'flex max-h-[88vh] flex-col overflow-hidden rounded-t-3xl border-t border-white/15 bg-[#0B1120] text-white shadow-2xl [color-scheme:dark]'
          : 'slate-card sticky top-20 overflow-hidden rounded-3xl p-5 text-white'
      }
    >
      {isDrawer && (
        <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <ReceiptText className="h-5 w-5 text-[#0EA5E9]" />
            <div>
              <h3 className="font-display text-base font-bold text-white">
                Your Live Driveway Quote
              </h3>
              <p className="text-xs text-slate-400">
                Flat-rate labor · ${BOOKING_DEPOSIT} deposit credited to bill
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close quote drawer"
            onClick={onCloseDrawer}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-slate-200 hover:bg-white/15"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* Scrollable Body */}
      <div className={isDrawer ? 'no-scrollbar flex-1 overflow-y-auto px-5 py-4' : ''}>
        {!isDrawer && (
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0EA5E9]">
                Live Build Sheet
              </p>
              <h3 className="font-display mt-0.5 text-lg font-bold text-white">
                Driveway Quote Summary
              </h3>
            </div>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200 tabular-nums">
              {totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'}
            </span>
          </div>
        )}

        {/* Vehicle & Town Pill Summary */}
        <div
          className={`${isDrawer ? '' : 'mt-3.5'} space-y-1.5 rounded-2xl border border-white/[0.08] bg-[#070B14]/70 p-3 text-xs`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-400">Vehicle</span>
            <span className="truncate font-semibold text-white">
              {vehicleDisplay || 'Enter Year / Make / Model'}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-400">Service Town</span>
            <span className="font-semibold text-white">{townDisplay}</span>
          </div>

          {/* Inline Parts Mode Quick Toggle (drives Dynamic Warranty Tie-In immediately) */}
          <div className="border-t border-white/[0.08] pt-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-slate-400">Parts Mode ($0 Markup)</span>
              <div className="inline-flex rounded-full border border-white/12 bg-[#0B1120] p-0.5 text-[10px] font-bold">
                <button
                  type="button"
                  id={isDrawer ? 'drawer-parts-byop' : 'sidebar-parts-byop'}
                  onClick={() => setPartsMode('customer-supplied')}
                  className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
                    !isChiboriSourced
                      ? 'bg-[#1C69D4] text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  BYOP
                </button>
                <button
                  type="button"
                  id={isDrawer ? 'drawer-parts-sourced' : 'sidebar-parts-sourced'}
                  onClick={() => setPartsMode('source-oem')}
                  className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
                    isChiboriSourced
                      ? 'bg-[#10B981] text-slate-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Chibori Sourced
                </button>
              </div>
            </div>
          </div>

          {quote.leadSource && (
            <div className="flex items-center justify-between gap-2 border-t border-white/[0.08] pt-1.5">
              <span className="text-slate-400">Heard Via</span>
              <span className="font-semibold text-slate-200">
                {quote.leadSource}
              </span>
            </div>
          )}
          {quote.referralCode.trim() && (
            <div className="flex items-center justify-between gap-2 border-t border-white/[0.08] pt-1.5">
              <span className="text-slate-400">Referral Code</span>
              <span className="rounded bg-[#1C69D4]/25 px-2 py-0.5 font-mono text-[11px] font-bold text-[#60A5FA]">
                {quote.referralCode.trim().toUpperCase()}
              </span>
            </div>
          )}
          {quote.youtubeOptIn && (
            <div className="flex items-center justify-between gap-2 border-t border-white/[0.08] pt-1.5">
              <span className="text-slate-400">ChiBori Garage YT</span>
              <span className="font-semibold text-[#FB7185]">
                Opted In (+Free Health Summary)
              </span>
            </div>
          )}
        </div>

        {/* Itemized Line Items */}
        <div className="mt-3.5">
          {totals.lineItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-4 text-center">
              <p className="text-sm font-medium text-slate-200">
                Your quote cart is empty
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Tap a curated bundle, service, or on-site add-on to see your
                instant driveway total.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-white/[0.08]">
              {totals.lineItems.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start justify-between gap-3 py-2.5"
                >
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-semibold ${
                        item.isCredit ? 'text-[#34D399]' : 'text-white'
                      }`}
                    >
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 text-sm font-bold tabular-nums ${
                      item.isCredit
                        ? 'text-[#34D399]'
                        : item.isCustomQuote
                          ? 'text-[#0EA5E9]'
                          : 'text-white'
                    }`}
                  >
                    {item.isCustomQuote
                      ? 'Custom'
                      : item.amount < 0
                        ? `-$${Math.abs(item.amount)}`
                        : `$${item.amount}`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Optional Emergency / After-Hours / Holiday Surcharge Toggle inside Quote Drawer */}
        <div className="mt-3.5 rounded-2xl border border-white/10 bg-[#070B14]/75 p-3">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor={isDrawer ? 'drawer-surcharge-select' : 'sidebar-surcharge-select'}
              className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-300"
            >
              <Clock className="h-3.5 w-3.5 text-[#0EA5E9]" />
              <span>Optional Dispatch Speed</span>
            </label>
            <span className="text-[10px] font-semibold text-slate-400">
              Optional surcharge
            </span>
          </div>
          <select
            id={isDrawer ? 'drawer-surcharge-select' : 'sidebar-surcharge-select'}
            value={quote.emergencySurcharge}
            onChange={(e) =>
              setSurcharge(e.target.value as EmergencySurchargeId)
            }
            className="mt-2 h-10 w-full rounded-xl border border-white/12 bg-[#0B1120] px-3 text-xs font-medium text-white focus:border-[#1C69D4] focus:outline-none"
          >
            {EMERGENCY_SURCHARGES.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Dynamic Warranty Tie-In (Auto-switches based on Parts Preference) */}
        <div
          id={isDrawer ? 'drawer-warranty-badge' : 'sidebar-warranty-badge'}
          className={`mt-3 rounded-2xl border p-3 transition-colors ${
            isChiboriSourced
              ? 'border-[#10B981]/35 bg-[#10B981]/[0.09]'
              : 'border-[#0EA5E9]/30 bg-[#0EA5E9]/[0.08]'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div
              className={`flex items-center gap-1.5 text-[11px] font-bold ${
                isChiboriSourced ? 'text-[#34D399]' : 'text-[#7DD3FC]'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              <span>{dynamicWarrantyHeading}</span>
            </div>
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
            {dynamicWarrantyDetail}
          </p>
          <RouteLink
            to="/warranty/"
            onClick={() => onCloseDrawer?.()}
            className="mt-1.5 inline-block text-[11px] font-semibold text-[#7DD3FC] hover:underline"
          >
            View 3-Part Warranty Details →
          </RouteLink>
        </div>
      </div>

      {/* Pinned Total, Policy Agreement & 1-Tap Action Footer */}
      <div
        className={
          isDrawer
            ? 'shrink-0 border-t border-white/10 bg-[#070B14] px-5 pb-4 pt-3'
            : 'mt-3.5'
        }
      >
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
          {totals.savingsTotal > 0 && (
            <div className="mb-1 flex items-center justify-between text-xs font-semibold text-[#34D399]">
              <span>Limited-Time &amp; Bundle Savings</span>
              <span className="tabular-nums">-${totals.savingsTotal}</span>
            </div>
          )}
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-slate-300">
                Estimated Flat Labor
              </p>
              {totals.estimatedHours > 0 && (
                <p className="text-[11px] text-slate-400 tabular-nums">
                  Est. driveway time: ~{totals.estimatedHours} hrs
                </p>
              )}
            </div>
            <div className="text-right">
              <span className="font-display text-3xl font-extrabold text-white tabular-nums">
                ${totals.finalTotal}
                {totals.hasCustomQuote ? '+' : ''}
              </span>
            </div>
          </div>
        </div>

        {/* Required Business Policy Agreement Checkbox (Always Visible Above Send CTA) */}
        <div className="mt-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
          <label className="flex cursor-pointer items-start gap-2 text-[11px] leading-snug text-slate-200">
            <input
              type="checkbox"
              id={isDrawer ? 'drawer-policy-checkbox' : 'sidebar-policy-checkbox'}
              checked={quote.policyAccepted}
              onChange={(e) => {
                onUpdateQuote((prev) => ({
                  ...prev,
                  policyAccepted: e.target.checked,
                }));
                if (e.target.checked) setPolicyWarning(false);
              }}
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#1C69D4]"
            />
            <span>
              I agree to the{' '}
              <RouteLink
                to="/policies/"
                onClick={() => onCloseDrawer?.()}
                className="font-semibold text-[#7DD3FC] underline underline-offset-2 hover:text-white"
              >
                Service Policies
              </RouteLink>{' '}
              (${BOOKING_DEPOSIT} credited deposit, 24h reschedule &amp; driveway safety).
            </span>
          </label>
          {policyWarning && !quote.policyAccepted && (
            <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-[#FDA4AF]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>Please check the Service Policies box above to send.</span>
            </p>
          )}
        </div>

        <div className="mt-2.5 space-y-2">
          <a
            href={smsHref}
            id={isDrawer ? 'drawer-send-sms' : 'sidebar-send-sms'}
            onClick={handlePolicyGuardClick}
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#1C69D4] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#2563EB] active:scale-[0.98]"
          >
            <MessageSquareText className="h-4 w-4" />
            <span>Send Quote via Text (SMS)</span>
          </a>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={mailtoHref}
              id={isDrawer ? 'drawer-send-email' : 'sidebar-send-email'}
              onClick={handlePolicyGuardClick}
              className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-2 text-xs font-semibold text-slate-100 transition-colors hover:bg-white/[0.1]"
            >
              <Mail className="h-3.5 w-3.5 text-[#0EA5E9]" />
              <span>Send Email</span>
            </a>

            <button
              type="button"
              onClick={handleCopySummary}
              className="flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-2 text-xs font-semibold text-slate-100 transition-colors hover:bg-white/[0.1]"
            >
              {copied ? (
                <>
                  <ClipboardCheck className="h-3.5 w-3.5 text-[#34D399]" />
                  <span className="text-[#34D399]">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-300" />
                  <span>Copy Summary</span>
                </>
              )}
            </button>
          </div>

          {isDrawer && (
            <button
              type="button"
              onClick={() => {
                onCloseDrawer?.();
                navigate('/#configurator');
              }}
              className="flex min-h-[36px] w-full cursor-pointer items-center justify-center rounded-full text-xs font-semibold text-slate-300 hover:text-white"
            >
              Edit Full Services in Configurator →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
