import { Phone, ReceiptText } from 'lucide-react';
import { BUSINESS } from '../data/services';

interface MobileActionBarProps {
  quoteTotal: number;
  quoteItemCount: number;
  hasCustomQuote: boolean;
  onOpenMobileDrawer: () => void;
}

export function MobileActionBar({
  quoteTotal,
  quoteItemCount,
  hasCustomQuote,
  onOpenMobileDrawer,
}: MobileActionBarProps) {
  return (
    <div
      role="region"
      aria-label="Quick Contact and Quote Actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/12 bg-[#070B14]/94 px-3 py-2 backdrop-blur-xl lg:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
        <a
          href={`tel:${BUSINESS.phoneRaw}`}
          id="mobile-bar-call-text"
          className="flex min-h-[50px] items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.08] px-2.5 py-1.5 text-left text-white transition-colors active:bg-white/[0.15]"
        >
          <Phone className="h-4 w-4 shrink-0 text-[#0EA5E9]" />
          <span className="leading-tight">
            <span className="block text-[10px] font-medium text-slate-300">
              Text / Call Now
            </span>
            <span className="block text-xs font-bold tabular-nums">
              {BUSINESS.phoneDisplay}
            </span>
          </span>
        </a>

        <button
          type="button"
          id="mobile-bar-build-quote"
          onClick={onOpenMobileDrawer}
          className="flex min-h-[50px] cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#1C69D4] px-2.5 py-1.5 text-left text-white shadow-lg shadow-[#1C69D4]/30 transition-colors active:bg-[#2563EB]"
        >
          <ReceiptText className="h-4 w-4 shrink-0" />
          <span className="leading-tight">
            <span className="block text-[10px] font-medium text-blue-100">
              Build Quote ({quoteItemCount})
            </span>
            <span className="block text-xs font-extrabold tabular-nums">
              ${quoteTotal}
              {hasCustomQuote ? '+' : ''} Flat Labor
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}
