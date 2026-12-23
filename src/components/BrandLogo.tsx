import { useState } from 'react';

interface BrandLogoProps {
  size?: number;
  className?: string;
}

/**
 * Loads /public/assets/logo.png (served at /assets/logo.png) with a crisp
 * inline SVG fallback emblem (Obsidian #0B0F17, Brushed Aluminum #CBD5E1,
 * BMW Royal Blue #1C69D4, and a centered five-point Boricua star).
 */
export function BrandLogo({ size = 40, className = '' }: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Chibori Auto Works Emblem"
        className={`shrink-0 ${className}`}
      >
        <defs>
          <linearGradient id="chibori-aluminum" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F1F5F9" />
            <stop offset="0.5" stopColor="#CBD5E1" />
            <stop offset="1" stopColor="#64748B" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="30" fill="#0B0F17" stroke="url(#chibori-aluminum)" strokeWidth="2.5" />
        <circle cx="32" cy="32" r="24" fill="#0B0F17" stroke="#1C69D4" strokeWidth="1.75" />
        {/* Subtle M-Sport / Boricua tricolor wing bars */}
        <rect x="8.5" y="29" width="8" height="2" rx="1" fill="#0EA5E9" />
        <rect x="8.5" y="31.5" width="8" height="2" rx="1" fill="#1C69D4" />
        <rect x="8.5" y="34" width="8" height="2" rx="1" fill="#E11D48" />
        <rect x="47.5" y="29" width="8" height="2" rx="1" fill="#0EA5E9" />
        <rect x="47.5" y="31.5" width="8" height="2" rx="1" fill="#1C69D4" />
        <rect x="47.5" y="34" width="8" height="2" rx="1" fill="#E11D48" />
        {/* Inner royal blue precision shield */}
        <circle cx="32" cy="32" r="14" fill="#1C69D4" fillOpacity="0.22" stroke="#CBD5E1" strokeWidth="1.25" />
        {/* Centered five-point Boricua star */}
        <path
          d="M32 20.5L34.7 28.4L43 28.5L36.3 33.4L38.8 41.3L32 36.5L25.2 41.3L27.7 33.4L21 28.5L29.3 28.4L32 20.5Z"
          fill="#F8FAFC"
        />
      </svg>
    );
  }

  return (
    <img
      src="/assets/logo.png"
      alt="Chibori Auto Works Logo"
      width={size}
      height={size}
      onError={() => setImgFailed(true)}
      className={`shrink-0 rounded-full object-contain ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
