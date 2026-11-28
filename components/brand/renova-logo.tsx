"use client";

import { useId } from "react";

export function RenovaLogo({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  const mask = `renova-mask-${id}`;
  const ink = `renova-ink-${id}`;
  const gold = `renova-gold-${id}`;

  return (
    <svg viewBox="98 26 828 340" role="img" aria-label="Renova Clinic" className={className}>
      <title>Renova Clinic</title>
      <defs>
        <filter id={ink} colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -.2126 -.7152 -.0722 0 1" />
          <feComponentTransfer><feFuncA type="linear" slope="6" intercept="-.12" /></feComponentTransfer>
        </filter>
        <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="423" style={{ maskType: "alpha" }}>
          <image href="/images/logotipo.jpeg" width="1024" height="423" filter={`url(#${ink})`} />
        </mask>
        <linearGradient id={gold} x1="0%" y1="15%" x2="100%" y2="85%">
          <stop offset="0%" stopColor="#76501a" />
          <stop offset="15%" stopColor="#bd8c27" />
          <stop offset="31%" stopColor="#dfbf6b" />
          <stop offset="44%" stopColor="#a97617" />
          <stop offset="52%" stopColor="#d7ae52" />
          <stop offset="58%" stopColor="#efd184" />
          <stop offset="67%" stopColor="#b9821c" />
          <stop offset="83%" stopColor="#d6b057" />
          <stop offset="100%" stopColor="#805819" />
        </linearGradient>
      </defs>
      <rect width="1024" height="423" fill={`url(#${gold})`} mask={`url(#${mask})`} />
    </svg>
  );
}
