import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CarFront,
  CheckCircle2,
  Gift,
  HeartHandshake,
  Mail,
  MessageSquareText,
  Sparkles,
} from 'lucide-react';
import {
  BUSINESS,
  GIFT_CARD_CHECKOUT_URL,
  GIFT_CARD_PRESETS,
} from '../data/services';
import { BrandLogo } from '../components/BrandLogo';
import { MotorsportRule } from '../components/MotorsportRule';

const OCCASIONS = [
  {
    icon: Gift,
    title: 'Holidays & Birthdays',
    detail:
      'Skip generic gift cards — give a stress-free driveway oil change, cabin filter refresh, or brake credit they will genuinely use.',
  },
  {
    icon: HeartHandshake,
    title: "Father's Day & Family",
    detail:
      'Treat Dad or a busy parent to zero-waiting-room weekend service right at home — including BMW & Euro coding or engine bay detailing.',
  },
  {
    icon: CarFront,
    title: "Teens' First Cars & College Drivers",
    detail:
      'Keep new drivers safe with a pre-winter battery check, brake inspection, and torque-verified maintenance right in your family driveway.',
  },
];

export function GiftCardsPage() {
  const [selectedPreset, setSelectedPreset] = useState<number | 'custom'>(100);
  const [customAmount, setCustomAmount] = useState('150');
  const [recipientName, setRecipientName] = useState('');
  const [senderName, setSenderName] = useState('');
  const [personalNote, setPersonalNote] = useState('');

  const displayAmount = useMemo(() => {
    if (selectedPreset !== 'custom') return selectedPreset;
    const parsed = Number.parseInt(customAmount.replace(/\D/g, ''), 10);
    if (!Number.isFinite(parsed) || parsed < 25) return 25;
    return Math.min(parsed, 2000);
  }, [selectedPreset, customAmount]);

  const requestSummary = useMemo(() => {
    const lines = [
      'CHIBORI AUTO WORKS — DIGITAL GIFT CARD REQUEST',
      '----------------------------------------------',
      `Gift Card Value: $${displayAmount}`,
      `Recipient: ${recipientName.trim() || 'To be provided'}`,
      `From: ${senderName.trim() || 'To be provided'}`,
      ...(personalNote.trim() ? [`Message: ${personalNote.trim()}`] : []),
      '',
      'Please send payment link (Square / Zelle) and digital gift card PDF/code.',
    ];
    return lines.join('\n');
  }, [displayAmount, recipientName, senderName, personalNote]);

  const smsHref = `sms:${BUSINESS.phoneRaw}?&body=${encodeURIComponent(requestSummary)}`;
  const mailtoHref = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
    `Chibori Auto Works Digital Gift Card — $${displayAmount}`
  )}&body=${encodeURIComponent(requestSummary)}`;

  const hasDirectCheckout = Boolean(GIFT_CARD_CHECKOUT_URL.trim());

  return (
    <div className="bg-[#F8FAFC] text-slate-900">
      {/* Dark Obsidian Hero */}
      <section className="obsidian-surface relative overflow-hidden py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <MotorsportRule size="md" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0EA5E9]">
                Digital Driveway Service Gift Cards
              </span>
            </div>
            <h1 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
              Gift Dealership-Level Care — Right in Their Driveway.
            </h1>
            <p className="mt-3.5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Redeemable toward oil changes, 4-wheel brake jobs, Launch X431
              diagnostics, BMW coding, inspections, and on-site add-ons across
              all 8 NW Chicagoland towns. Never expires.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Obsidian Card Preview + Amount Builder */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Left: Live Obsidian Metallic Gift Card Preview */}
            <div className="lg:col-span-6">
              <div
                id="gift-card-preview"
                className="relative overflow-hidden rounded-[28px] border border-white/15 bg-gradient-to-br from-[#070B14] via-[#0F172A] to-[#111827] p-6 text-white shadow-2xl sm:p-8"
              >
                {/* Subtle BMW Royal Blue & Cyan metallic sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#1C69D4]/25 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-[#0EA5E9]/15 blur-3xl"
                />

                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <BrandLogo size={52} className="ring-1 ring-white/25 shadow-lg" />
                    <div>
                      <p className="font-display text-base font-extrabold tracking-tight text-white sm:text-lg">
                        Chibori Auto Works
                      </p>
                      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#7DD3FC]">
                        Official Digital Gift Card
                      </p>
                    </div>
                  </div>
                  <MotorsportRule size="sm" />
                </div>

                <div className="relative z-10 mt-8 flex items-end justify-between gap-4 border-y border-white/10 py-5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Gift Value
                    </p>
                    <p
                      id="gift-card-live-amount"
                      className="font-display mt-1 text-4xl font-extrabold tracking-tight text-white tabular-nums sm:text-5xl"
                    >
                      ${displayAmount}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Prepared For
                    </p>
                    <p className="mt-1 max-w-[180px] truncate text-sm font-bold text-slate-100">
                      {recipientName.trim() || 'NW Chicagoland Driver'}
                    </p>
                  </div>
                </div>

                {personalNote.trim() && (
                  <p className="relative z-10 mt-4 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs italic text-slate-200">
                    &ldquo;{personalNote.trim()}&rdquo;
                  </p>
                )}

                <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                  <span>
                    {senderName.trim()
                      ? `From: ${senderName.trim()}`
                      : 'Valid 7 Days a Week · Sat & Sun Open'}
                  </span>
                  <span className="font-semibold text-[#34D399]">
                    Never Expires · {BUSINESS.phoneDisplay}
                  </span>
                </div>
              </div>

              {/* Suggested Value Guide */}
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { amt: '$50', note: 'Filter / Add-On Credit' },
                  { amt: '$75', note: 'Full Oil Change Labor' },
                  { amt: '$100', note: 'Driveway Refresh Pack' },
                  { amt: '$200', note: 'Brakes / Euro Coding' },
                ].map((tip) => (
                  <div
                    key={tip.amt}
                    className="rounded-2xl border border-slate-200 bg-white p-3 text-center"
                  >
                    <p className="font-display text-base font-extrabold text-[#1C69D4] tabular-nums">
                      {tip.amt}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-600">
                      {tip.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Configuration & Request / Checkout Flow */}
            <div className="apple-light-card rounded-3xl p-6 lg:col-span-6">
              <h2 className="font-display text-2xl font-extrabold text-slate-950">
                Customize Your Digital Gift Card
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Delivered cleanly by email or text with a printable obsidian
                voucher ready to hand over or forward.
              </p>

              {/* Amount Presets */}
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Choose Amount
                </p>
                <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-5">
                  {GIFT_CARD_PRESETS.map((amount) => {
                    const active = selectedPreset === amount;
                    return (
                      <button
                        key={amount}
                        type="button"
                        id={`gift-preset-${amount}`}
                        onClick={() => setSelectedPreset(amount)}
                        className={`min-h-[44px] cursor-pointer rounded-2xl text-sm font-bold transition-all tabular-nums ${
                          active
                            ? 'bg-[#1C69D4] text-white shadow-sm'
                            : 'border border-slate-200 bg-[#F8FAFC] text-slate-800 hover:border-[#1C69D4]/40'
                        }`}
                      >
                        ${amount}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    id="gift-preset-custom"
                    onClick={() => setSelectedPreset('custom')}
                    className={`min-h-[44px] cursor-pointer rounded-2xl text-sm font-bold transition-all ${
                      selectedPreset === 'custom'
                        ? 'bg-[#070B14] text-white shadow-sm'
                        : 'border border-slate-200 bg-[#F8FAFC] text-slate-800 hover:border-slate-400'
                    }`}
                  >
                    Custom
                  </button>
                </div>

                {selectedPreset === 'custom' && (
                  <div className="mt-3 max-w-xs">
                    <label
                      htmlFor="gift-custom-amount"
                      className="mb-1 block text-xs font-medium text-slate-600"
                    >
                      Custom Dollar Amount ($25 – $2,000)
                    </label>
                    <input
                      id="gift-custom-amount"
                      type="number"
                      min={25}
                      max={2000}
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-semibold text-slate-950 focus:border-[#1C69D4] focus:outline-none tabular-nums"
                    />
                  </div>
                )}
              </div>

              {/* Recipient & Message Fields */}
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="gift-recipient"
                    className="mb-1 block text-xs font-medium text-slate-600"
                  >
                    Recipient Name (Optional)
                  </label>
                  <input
                    id="gift-recipient"
                    type="text"
                    placeholder="e.g., Dad / Alex"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-950 focus:border-[#1C69D4] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="gift-sender"
                    className="mb-1 block text-xs font-medium text-slate-600"
                  >
                    Your Name (Optional)
                  </label>
                  <input
                    id="gift-sender"
                    type="text"
                    placeholder="Your Name"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-950 focus:border-[#1C69D4] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-3">
                <label
                  htmlFor="gift-note"
                  className="mb-1 block text-xs font-medium text-slate-600"
                >
                  Personal Gift Note (Optional)
                </label>
                <input
                  id="gift-note"
                  type="text"
                  maxLength={120}
                  placeholder="e.g., Happy Father's Day — no waiting room this year!"
                  value={personalNote}
                  onChange={(e) => setPersonalNote(e.target.value)}
                  className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-950 focus:border-[#1C69D4] focus:outline-none"
                />
              </div>

              {/* Checkout / Instant Request CTA */}
              <div className="mt-6 space-y-2.5">
                {hasDirectCheckout ? (
                  <a
                    href={GIFT_CARD_CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    id="gift-card-checkout-link"
                    className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#1C69D4] px-6 text-sm font-bold text-white shadow-sm hover:bg-[#2563EB]"
                  >
                    <span>Purchase ${displayAmount} Digital Gift Card</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <>
                    <a
                      href={smsHref}
                      id="gift-card-request-sms"
                      className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#1C69D4] px-6 text-sm font-bold text-white shadow-sm hover:bg-[#2563EB]"
                    >
                      <MessageSquareText className="h-4 w-4" />
                      <span>
                        Request ${displayAmount} Gift Card via Text (Square /
                        Zelle)
                      </span>
                    </a>
                    <a
                      href={mailtoHref}
                      id="gift-card-request-email"
                      className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-900 hover:border-[#1C69D4] hover:text-[#1C69D4]"
                    >
                      <Mail className="h-4 w-4 text-[#1C69D4]" />
                      <span>Request via Email Instead</span>
                    </a>
                  </>
                )}
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-2xl border border-[#10B981]/25 bg-emerald-50/70 p-3 text-xs text-slate-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                <span>
                  Instant Square / Zelle link sent straight to your phone,
                  followed by a personalized Chibori Digital Gift Card voucher
                  ready to print or forward.
                </span>
              </div>
            </div>
          </div>

          {/* 3 Ideal Occasion Cards */}
          <div className="mt-12">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1C69D4]">
              <Sparkles className="h-4 w-4" />
              <span>Built for Real Life</span>
            </div>
            <h2 className="font-display mt-2 text-2xl font-extrabold text-slate-950">
              Perfect for Holidays, Father&apos;s Day &amp; New Drivers
            </h2>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {OCCASIONS.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="apple-light-card rounded-3xl p-5"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1C69D4]/12 text-[#1C69D4]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display mt-4 text-lg font-bold text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {item.detail}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
