// Selbst erstellte Linien-Icons (alle aria-hidden). Texte stehen immer daneben.
import type { SVGProps } from "react";
import type { KlassenIcon } from "@/lib/data";

type P = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export function IconPhone(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

export function IconArrow(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconExternal(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

export function IconCheck(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export function IconClock(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function IconCalendar(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  );
}

export function IconDocument(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </svg>
  );
}

export function IconPin(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

export function IconChat(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <path d="M4 5h16v11H9l-5 4V5Z" />
      <path d="M8 10.5h.01M12 10.5h.01M16 10.5h.01" strokeWidth={3} />
    </svg>
  );
}

export function IconPlus(p: P) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function IconWhatsApp(p: P) {
  // Neutrale Sprechblase mit Telefonhörer (kein Markenlogo)
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}>
      <path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3Z" />
      <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8a4 4 0 0 1-2.2-2.2l.8-1-1-2Z" strokeWidth={1.6} />
    </svg>
  );
}

/** Signet: Fahrbahn mit Mittellinie, die zum Horizont läuft. */
export function LogoMark(p: P) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden focusable={false} {...p}>
      <rect width="40" height="40" rx="9" fill="#1f5bf0" />
      <path d="M16.5 9 9 31M23.5 9 31 31" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <path d="M20 12v3.5M20 19.5v4M20 27.5v3.5" stroke="#3ddc84" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Linien-Icons für die Führerscheinklassen (64×40). */
export function KlassenIconSvg({ icon, className }: { icon: KlassenIcon; className?: string }) {
  const props = { viewBox: "0 0 64 40", ...base, strokeWidth: 1.8, className };
  switch (icon) {
    case "auto":
      return (
        <svg {...props}>
          <path d="M6 29H4.5v-6.3c0-1.4 1-2.6 2.4-2.9l9.3-2 6.4-5.6a5 5 0 0 1 3.3-1.2h12.8a5 5 0 0 1 3.7 1.6l5.1 5.5 8.2 1.7a3 3 0 0 1 2.4 2.9V29H58" />
          <path d="M21.5 29h21" />
          <circle cx="16" cy="29" r="4.8" />
          <circle cx="48" cy="29" r="4.8" />
          <path d="M23 17.5h24M33.5 11.5v6" />
        </svg>
      );
    case "motorrad":
      return (
        <svg {...props}>
          <circle cx="13" cy="28" r="7" />
          <circle cx="51" cy="28" r="7" />
          <path d="M13 28l9-10h12l5 6h-14" />
          <path d="M34 18l2.5-4.5H43" />
          <path d="M44 9l7 19" />
          <path d="M40.5 9h7" />
          <path d="M22 18l-2-4h-5" />
        </svg>
      );
    case "anhaenger":
      return (
        <svg {...props}>
          <path d="M5 29H3.5v-5c0-1.1.8-2 1.9-2.2l5.6-1 4-3.7a3.6 3.6 0 0 1 2.5-1H25a3 3 0 0 1 2.4 1.2l3 4.1 2.1.6a2 2 0 0 1 1.5 1.9V29h-1" />
          <path d="M15.8 29h6.4" />
          <circle cx="11.5" cy="29" r="3.8" />
          <circle cx="26.5" cy="29" r="3.8" />
          <path d="M34 26h4" />
          <rect x="38" y="12" width="23" height="14.5" rx="1.5" />
          <circle cx="49.5" cy="29.5" r="3.8" />
        </svg>
      );
    case "auffrischung":
      return (
        <svg {...props}>
          <circle cx="32" cy="20" r="14" />
          <circle cx="32" cy="20" r="3.5" />
          <path d="M18.5 18h10M35.5 18h10M32 23.5V34" />
          <path d="M55 8v6h-6" />
          <path d="M55 14a24 24 0 0 0-7.5-7.8" />
          <path d="M9 32v-6h6" />
          <path d="M9 26a24 24 0 0 0 7.5 7.8" />
        </svg>
      );
  }
}
