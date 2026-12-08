// Selbst erstellte SVG-Grafik (keine Fotos, keine Fremdlizenzen).

/** Stilisierter Stadtplan als Platzhalter – bewusst keine eingebettete Karte (Datenschutz). */
export function MapPlaceholder({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 380" aria-hidden focusable={false} className={className} preserveAspectRatio="xMidYMid slice">
      <rect width="600" height="380" fill="#111a2c" />
      {/* Grünflächen */}
      <rect x="40" y="36" width="130" height="90" rx="6" fill="#15293a" />
      <rect x="420" y="250" width="150" height="100" rx="6" fill="#15293a" />
      {/* Fluss */}
      <path d="M-10 300c90-30 160 20 250-10s170-90 380-60" stroke="#1a2c4f" strokeWidth="22" fill="none" />
      {/* Straßen */}
      <g stroke="#26344f" strokeLinecap="round" fill="none">
        <path d="M0 190h600M300 0v380" strokeWidth="16" />
        <path d="M0 80h600M0 280h600M120 0v380M480 0v380" strokeWidth="8" />
        <path d="M200 0l200 380" strokeWidth="6" />
      </g>
      <g stroke="#3a4a69" strokeWidth="1.5" strokeDasharray="10 10" fill="none">
        <path d="M0 190h600M300 0v380" />
      </g>
      {/* Standort */}
      <circle cx="300" cy="190" r="46" fill="#1f5bf0" opacity=".14" />
      <circle cx="300" cy="190" r="24" fill="#1f5bf0" opacity=".25" />
      <circle cx="300" cy="190" r="9" fill="#3ddc84" stroke="#fff" strokeWidth="3" />
    </svg>
  );
}
