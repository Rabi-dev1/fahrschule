// Selbst erstellte, dekorative Icons (alle aria-hidden). Texte stehen immer daneben.
import type { SVGProps } from "react";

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
      <path d="M8 10h.01M12 10h.01M16 10h.01" strokeWidth={3} />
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

export function LogoMark(p: P) {
  // Lenkrad-Signet in einem abgerundeten Quadrat
  return (
    <svg viewBox="0 0 40 40" aria-hidden focusable={false} {...p}>
      <rect width="40" height="40" rx="11" fill="#1747d1" />
      <circle cx="20" cy="20" r="11" fill="none" stroke="#fff" strokeWidth="3.2" />
      <circle cx="20" cy="20" r="3.2" fill="#34d58a" />
      <path d="M9.5 18.5h7.3M23.2 18.5h7.3M20 23.2v7.3" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}
