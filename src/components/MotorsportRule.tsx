interface MotorsportRuleProps {
  className?: string;
  size?: 'sm' | 'md';
}

/**
 * Refined 3-bar M-Sport / Boricua accent rule (#0EA5E9 / #1C69D4 / #E11D48)
 */
export function MotorsportRule({ className = '', size = 'sm' }: MotorsportRuleProps) {
  const height = size === 'sm' ? 'h-[3px]' : 'h-[4px]';
  return (
    <div className={`inline-flex items-center gap-0.5 overflow-hidden rounded-full ${className}`} aria-hidden="true">
      <span className={`${height} w-5 bg-[#0EA5E9]`} />
      <span className={`${height} w-5 bg-[#1C69D4]`} />
      <span className={`${height} w-5 bg-[#E11D48]`} />
    </div>
  );
}
