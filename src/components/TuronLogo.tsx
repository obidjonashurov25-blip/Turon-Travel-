import React from "react";

interface TuronLogoProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
  withText?: boolean;
  darkMode?: boolean;
  animated?: boolean;
}

export default function TuronLogo({
  size = "md",
  className = "",
  withText = false,
  darkMode = false,
  animated = true,
}: TuronLogoProps) {
  // Determine pixel size
  const sizeMap = {
    xs: { box: "h-8 w-8", icon: 32, font: "text-base", sub: "text-[8px]" },
    sm: { box: "h-10 w-10", icon: 40, font: "text-lg", sub: "text-[9px]" },
    md: { box: "h-12 w-12", icon: 48, font: "text-xl", sub: "text-[10px]" },
    lg: { box: "h-16 w-16", icon: 64, font: "text-2xl", sub: "text-xs" },
    xl: { box: "h-24 w-24", icon: 96, font: "text-4xl", sub: "text-sm" },
  };

  const selectedSize = sizeMap[size] || sizeMap.md;

  const textGoldClass = darkMode
    ? "bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 bg-clip-text text-transparent"
    : "bg-gradient-to-r from-teal-900 via-amber-700 to-amber-900 bg-clip-text text-transparent";

  const appSubtitleTextColor = darkMode ? "text-emerald-400" : "text-emerald-700";

  return (
    <div className={`flex items-center gap-3.5 ${className}`} id="turon-brand-logo-container">
      {/* Visual Icon Mark */}
      <div
        className={`relative flex items-center justify-center shrink-0 rounded-2xl ${selectedSize.box} ${
          darkMode
            ? "bg-slate-900/60 border border-slate-800/80 shadow-inner"
            : "bg-white border border-stone-200 shadow-md gold-gold-shadow"
        }`}
      >
        {/* Underlay glow shadow effect */}
        {animated && (
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-amber-500/10 to-teal-500/15 blur-md animate-pulse pointer-events-none" />
        )}

        <svg
          width={selectedSize.icon}
          height={selectedSize.icon}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={animated ? "animate-spin-slow" : ""}
          style={{ animationDuration: "16s" }}
        >
          <defs>
            {/* Real-gold gradient with high-end metallic look */}
            <linearGradient id="goldMetallic" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#b45309" />
              <stop offset="25%" stopColor="#d97706" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="75%" stopColor="#fef08a" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>

            {/* Ancient Central Asian Turquoise tile gradient */}
            <linearGradient id="tilesTurquoise" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0f766e" />
              <stop offset="50%" stopColor="#0d9488" />
              <stop offset="100%" stopColor="#2dd4bf" />
            </linearGradient>

            {/* Majestic sky dome cobalt blue */}
            <linearGradient id="domeCobalt" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>

            {/* Soft inner shadowing */}
            <radialGradient id="innerShine" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#000000" stopOpacity={0.1} />
            </radialGradient>
          </defs>

          {/* BACKGROUND DOME ARCH & STAR GEOMETRY */}
          {/* Rub el Hizb (Central Asian 8-pointed Islamic Star of Unity) */}
          <g>
            {/* First rotated square */}
            <rect
              x="20"
              y="20"
              width="60"
              height="60"
              rx="4"
              transform="rotate(0 50 50)"
              fill="url(#domeCobalt)"
              stroke="url(#goldMetallic)"
              strokeWidth="2"
              fillOpacity={0.9}
            />
            {/* Second rotated square (45 deg) */}
            <rect
              x="20"
              y="20"
              width="60"
              height="60"
              rx="4"
              transform="rotate(45 50 50)"
              fill="url(#domeCobalt)"
              stroke="url(#goldMetallic)"
              strokeWidth="2"
              fillOpacity={0.93}
            />
          </g>

          {/* Intricate Inner Mandala Ornaments */}
          <circle
            cx="50"
            cy="50"
            r="23"
            stroke="url(#goldMetallic)"
            strokeWidth="1.5"
            strokeDasharray="4 2"
          />

          <circle
            cx="50"
            cy="50"
            r="19"
            fill="url(#tilesTurquoise)"
            stroke="url(#goldMetallic)"
            strokeWidth="1"
          />

          {/* Sky Arch Dome Motif representing Samarkand portals */}
          <path
            d="M 38 65 L 38 52 C 38 41, 62 41, 62 52 L 62 65 Z"
            fill="url(#domeCobalt)"
            stroke="url(#goldMetallic)"
            strokeWidth="1.5"
            opacity={0.88}
          />

          {/* Central Stylized Golden Calligraphic T resembling a compass needle pointing Northeast */}
          <g transform="translate(1, -1)">
            {/* Calligraphic vertical curve of the letter T */}
            <path
              d="M 44 38 C 47 38, 50 42, 50 48 C 50 56, 44 65, 38 65"
              stroke="url(#goldMetallic)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Elegant horizontal crest of Letter T / Swooping Golden Star Flight Path */}
            <path
              d="M 35 38 C 42 35, 58 35, 65 38"
              stroke="url(#goldMetallic)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* The compass arrow pointing to Northeast */}
            <path
              d="M 50 48 L 62 36 L 56 46 Z"
              fill="url(#goldMetallic)"
              stroke="url(#goldMetallic)"
              strokeWidth="0.8"
            />
          </g>

          {/* Glowing central jewel bead */}
          <circle cx="50" cy="50" r="2.5" fill="#fef08a" />
        </svg>
      </div>

      {/* Brand Typography */}
      {withText && (
        <div className="text-left select-none font-sans">
          <div className="flex items-center gap-1">
            <span
              className={`text-xl font-serif font-black tracking-widest uppercase ${textGoldClass}`}
              style={{ letterSpacing: "0.18em" }}
            >
              TURON
            </span>
            <span className="text-amber-500 font-sans text-xs lowercase px-2.5 py-0.5 rounded-full bg-amber-500/10 font-black border border-amber-500/20 shadow-xs tracking-wider">
              travel
            </span>
          </div>
          <p
            className={`text-[9px] ${appSubtitleTextColor} tracking-[0.24em] font-mono font-extrabold uppercase leading-none mt-1`}
          >
            CENTRAL ASIA SELECT
          </p>
        </div>
      )}
    </div>
  );
}
