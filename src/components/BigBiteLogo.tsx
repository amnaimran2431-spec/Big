import React from 'react';

interface BigBiteLogoProps {
  className?: string;
}

export const BigBiteLogo: React.FC<BigBiteLogoProps> = ({ className = 'h-9 w-9' }) => {
  return (
    <div className="flex items-center gap-2.5 shrink-0">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${className} shrink-0 drop-shadow-[0_0_8px_rgba(255,30,45,0.45)]`}
        aria-hidden="true"
      >
        <circle cx="32" cy="32" r="30" fill="#0B0B0F" stroke="#FF1E2D" strokeWidth="2.2" />
        <circle cx="32" cy="32" r="26" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1" />
        {/* Stylized Flame & Bun Crest */}
        <path
          d="M17 26C17 19.5 23.7 15 32 15C40.3 15 47 19.5 47 26H17Z"
          fill="#FF1E2D"
        />
        <rect x="15" y="28.5" width="34" height="4.5" rx="2.25" fill="#F59E0B" />
        <rect x="16" y="35" width="32" height="5.5" rx="2.75" fill="#22C55E" fillOpacity="0.9" />
        <path
          d="M18 43H46C46 47.5 40 50 32 50C24 50 18 47.5 18 43Z"
          fill="#FFFFFF"
          fillOpacity="0.9"
        />
        {/* Crisp Bite Cutout */}
        <circle cx="48" cy="20" r="5.5" fill="#050507" />
        <circle cx="44" cy="14" r="3" fill="#050507" />
      </svg>
      <span className="font-display text-xs font-semibold tracking-[0.18em] text-white uppercase whitespace-nowrap">
        BIG BITE
      </span>
    </div>
  );
};
