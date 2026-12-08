// Alle Illustrationen sind selbst erstellte SVGs (keine Fotos, keine Fremdlizenzen).
import type { KlassenIcon } from "@/lib/data";

export function HeroIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 420"
      role="img"
      aria-label="Illustration: Ein blaues Fahrschulauto fährt auf einer Landstraße durch grüne Hügel."
      className={className}
    >
      <defs>
        <clipPath id="hero-clip">
          <rect width="520" height="420" rx="36" />
        </clipPath>
      </defs>
      <g clipPath="url(#hero-clip)">
        <rect width="520" height="420" fill="#eaf0ff" />
        {/* Sonne & Wolken */}
        <circle cx="420" cy="92" r="36" fill="#ffd23f" />
        <g fill="#fff">
          <rect x="62" y="70" width="110" height="30" rx="15" />
          <rect x="92" y="54" width="56" height="34" rx="17" />
          <rect x="300" y="128" width="84" height="22" rx="11" opacity=".9" />
        </g>
        {/* Hügel */}
        <path d="M0 270C90 205 190 225 280 250s170-30 240-10v180H0Z" fill="#bfe9d2" />
        <path d="M0 310c120-50 230-40 330-20s140 0 190-10v140H0Z" fill="#8fdcb3" />
        {/* Bäume */}
        <g>
          <rect x="74" y="246" width="6" height="26" rx="3" fill="#0d6439" />
          <circle cx="77" cy="238" r="20" fill="#12814a" />
          <rect x="112" y="258" width="5" height="20" rx="2.5" fill="#0d6439" />
          <circle cx="114.5" cy="252" r="14" fill="#1a9a5a" />
          <rect x="452" y="236" width="6" height="26" rx="3" fill="#0d6439" />
          <circle cx="455" cy="228" r="20" fill="#12814a" />
        </g>
        {/* Verkehrsschild */}
        <rect x="398" y="246" width="5" height="62" rx="2.5" fill="#64748b" />
        <circle cx="400.5" cy="240" r="17" fill="#1747d1" stroke="#fff" strokeWidth="3" />
        <path d="M393 240h14m-5-5 5 5-5 5" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {/* Straße */}
        <path d="M0 338c150-24 370-24 520 0v82H0Z" fill="#26344a" />
        <path d="M0 378c150-22 370-22 520 0" stroke="#fff" strokeWidth="5" strokeDasharray="22 16" fill="none" />
        {/* Auto */}
        <g>
          <ellipse cx="262" cy="350" rx="128" ry="9" fill="#0e1a2b" opacity=".35" />
          <path d="M196 276 226 236c3-4 8-6 13-6h76c5 0 9 2 12 5l36 41Z" fill="#0f2f8f" />
          <path d="M214 272 236 243h36v29ZM282 243h32l26 29h-58Z" fill="#cfe0ff" />
          <rect x="146" y="268" width="246" height="66" rx="24" fill="#1747d1" />
          <rect x="146" y="300" width="246" height="8" fill="#34d58a" />
          <path d="M279 274v54" stroke="#0f2f8f" strokeWidth="2.5" />
          <rect x="378" y="282" width="14" height="12" rx="4" fill="#ffd23f" />
          <rect x="146" y="282" width="10" height="12" rx="3" fill="#ff6b6b" />
          <rect x="296" y="286" width="16" height="4" rx="2" fill="#cfe0ff" />
          {/* Dachschild */}
          <rect x="242" y="206" width="70" height="22" rx="6" fill="#ffd23f" />
          <text x="277" y="221" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0e1a2b" fontFamily="system-ui, sans-serif" letterSpacing=".5">
            FAHRSCHULE
          </text>
          <rect x="270" y="228" width="14" height="4" fill="#0f2f8f" />
          {/* Räder */}
          <circle cx="204" cy="334" r="24" fill="#0e1a2b" />
          <circle cx="204" cy="334" r="10" fill="#cbd5e1" />
          <circle cx="334" cy="334" r="24" fill="#0e1a2b" />
          <circle cx="334" cy="334" r="10" fill="#cbd5e1" />
        </g>
      </g>
    </svg>
  );
}

export function KlassenIllustration({ icon }: { icon: KlassenIcon }) {
  const common = {
    viewBox: "0 0 96 64",
    "aria-hidden": true,
    focusable: false,
    className: "h-14 w-auto",
  } as const;

  switch (icon) {
    case "auto":
      return (
        <svg {...common}>
          <path d="M26 30 34 19c1-1.5 3-2.5 5-2.5h18c2 0 3.5.8 4.6 2L71 30Z" fill="#0f2f8f" />
          <path d="M33 29l6-8h8v8Zm17 0v-8h8l7 8Z" fill="#cfe0ff" />
          <rect x="12" y="28" width="72" height="20" rx="9" fill="#1747d1" />
          <rect x="12" y="38" width="72" height="3" fill="#34d58a" />
          <circle cx="30" cy="48" r="7.5" fill="#0e1a2b" />
          <circle cx="66" cy="48" r="7.5" fill="#0e1a2b" />
          <circle cx="30" cy="48" r="3" fill="#cbd5e1" />
          <circle cx="66" cy="48" r="3" fill="#cbd5e1" />
        </svg>
      );
    case "motorrad":
      return (
        <svg {...common}>
          <circle cx="24" cy="44" r="11" fill="none" stroke="#0e1a2b" strokeWidth="5" />
          <circle cx="72" cy="44" r="11" fill="none" stroke="#0e1a2b" strokeWidth="5" />
          <path d="M24 44 38 30h20l14 14" fill="none" stroke="#1747d1" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M36 30c4-8 14-10 24-6l-4 8H38Z" fill="#1747d1" />
          <path d="M58 22l8-6h6" stroke="#0e1a2b" strokeWidth="4" strokeLinecap="round" fill="none" />
          <rect x="40" y="20" width="16" height="5" rx="2.5" fill="#34d58a" />
        </svg>
      );
    case "anhaenger":
      return (
        <svg {...common}>
          <rect x="4" y="26" width="38" height="16" rx="7" fill="#1747d1" />
          <path d="M12 27l6-8h12l6 8Z" fill="#0f2f8f" />
          <circle cx="14" cy="44" r="5.5" fill="#0e1a2b" />
          <circle cx="34" cy="44" r="5.5" fill="#0e1a2b" />
          <path d="M42 38h10" stroke="#475467" strokeWidth="3" strokeLinecap="round" />
          <rect x="52" y="18" width="40" height="24" rx="4" fill="#34d58a" />
          <rect x="52" y="34" width="40" height="3" fill="#12814a" />
          <circle cx="72" cy="45" r="5.5" fill="#0e1a2b" />
        </svg>
      );
    case "auffrischung":
      return (
        <svg {...common}>
          <circle cx="48" cy="32" r="22" fill="none" stroke="#1747d1" strokeWidth="6" />
          <circle cx="48" cy="32" r="6" fill="#34d58a" />
          <path d="M27 30h15M54 30h15M48 38v14" stroke="#1747d1" strokeWidth="6" strokeLinecap="round" />
          <path d="M80 14v10h-10" stroke="#12814a" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M80 24a34 34 0 0 0-10-12" stroke="#12814a" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
      );
  }
}

export function MapPlaceholder({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 380" aria-hidden focusable={false} className={className} preserveAspectRatio="xMidYMid slice">
      <rect width="600" height="380" fill="#eef3f9" />
      {/* Grünflächen */}
      <rect x="40" y="36" width="130" height="90" rx="14" fill="#d3f0df" />
      <rect x="420" y="250" width="150" height="100" rx="14" fill="#d3f0df" />
      {/* Fluss */}
      <path d="M-10 300c90-30 160 20 250-10s170-90 380-60" stroke="#c7dcf7" strokeWidth="22" fill="none" />
      {/* Straßen */}
      <g stroke="#fff" strokeLinecap="round" fill="none">
        <path d="M0 190h600" strokeWidth="18" />
        <path d="M300 0v380" strokeWidth="18" />
        <path d="M0 80h600M0 280h600" strokeWidth="9" />
        <path d="M120 0v380M480 0v380" strokeWidth="9" />
        <path d="M200 0l200 380" strokeWidth="7" />
      </g>
      <g stroke="#dbe3ee" strokeWidth="1.5" fill="none">
        <path d="M0 190h600M300 0v380" />
      </g>
      {/* Pin */}
      <g transform="translate(300 176)">
        <ellipse cx="0" cy="16" rx="16" ry="5" fill="#0e1a2b" opacity=".2" />
        <path d="M0 14s-22-20-22-38a22 22 0 0 1 44 0C22-6 0 14 0 14Z" fill="#1747d1" />
        <circle cx="0" cy="-24" r="8" fill="#fff" />
      </g>
    </svg>
  );
}
