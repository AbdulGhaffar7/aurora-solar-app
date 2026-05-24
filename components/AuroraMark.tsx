import * as React from "react";

export const AuroraMark = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden>
    <defs>
      <linearGradient id="al-stroke" x1="0" y1="0" x2="40" y2="40">
        <stop offset="0%" stopColor="#22d3ee" />
        <stop offset="100%" stopColor="#3b82f6" />
      </linearGradient>
      <radialGradient id="al-core" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#bae6fd" />
        <stop offset="60%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#0f3577" />
      </radialGradient>
    </defs>
    <path d="M5 22 A 15 15 0 0 1 35 22" stroke="url(#al-stroke)" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.55" />
    <path d="M9 24 A 11 11 0 0 1 31 24" stroke="url(#al-stroke)" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.85" />
    <line x1="20" y1="3" x2="20" y2="7" stroke="url(#al-stroke)" strokeWidth="2" strokeLinecap="round" />
    <line x1="6.5" y1="9" x2="9.3" y2="11.8" stroke="url(#al-stroke)" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    <line x1="33.5" y1="9" x2="30.7" y2="11.8" stroke="url(#al-stroke)" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    <circle cx="20" cy="22" r="5" fill="url(#al-core)" />
    <circle cx="20" cy="22" r="5" stroke="#7dd3fc" strokeWidth="0.5" opacity="0.7" />
    <line x1="3" y1="32" x2="37" y2="32" stroke="url(#al-stroke)" strokeWidth="1.6" strokeLinecap="round" opacity="0.35" />
    <line x1="11" y1="35" x2="29" y2="35" stroke="url(#al-stroke)" strokeWidth="1.6" strokeLinecap="round" opacity="0.2" />
  </svg>
);
