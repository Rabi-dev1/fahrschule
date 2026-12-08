import Link from "next/link";
import { fahrschule } from "@/lib/data";
import { IconPhone, IconWhatsApp, LogoMark } from "./Icons";

export function DemoBar() {
  return (
    <div className="bg-signal text-ink">
      <p className="mx-auto max-w-7xl px-4 py-2 text-center text-[13px] leading-snug font-semibold sm:text-sm">
        Demo-Website von{" "}
        <a href={fahrschule.teutopilotUrl} className="underline decoration-2 underline-offset-2 hover:no-underline">
          Teutopilot
        </a>{" "}
        – Fahrschule Mustermann ist ein fiktiver Beispielbetrieb
      </p>
    </div>
  );
}

const nav = [
  { href: "/#klassen", label: "Führerscheine" },
  { href: "/#preise", label: "Preise" },
  { href: "/#ablauf", label: "Ablauf" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#standort", label: "Kontakt" },
];

export function Header() {
  return (
    <header className="on-dark sticky top-0 z-40 border-b border-white/10 bg-ink/95 text-white backdrop-blur supports-[backdrop-filter]:bg-ink/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Fahrschule Mustermann – zur Startseite">
          <LogoMark className="size-9 shrink-0" />
          <span className="font-display leading-none">
            <span className="block text-[11px] font-semibold tracking-[0.2em] text-white/60 uppercase">Fahrschule</span>
            <span className="block text-lg font-bold tracking-tight">Mustermann</span>
          </span>
        </Link>

        <nav aria-label="Hauptnavigation" className="hidden md:block">
          <ul className="flex items-center gap-1 text-[15px] font-medium text-white/75">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="relative rounded px-3 py-2 transition-colors hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={fahrschule.telefonLink}
            className="inline-flex size-11 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:border-white/40 hover:bg-white/5 lg:size-auto lg:gap-2 lg:px-4 lg:py-2.5"
          >
            <IconPhone className="size-[18px]" />
            <span className="sr-only lg:not-sr-only lg:text-sm lg:font-semibold">
              <span className="lg:hidden">Anrufen: </span>
              {fahrschule.telefonAnzeige}
            </span>
          </a>
          <Link
            href="/#anmeldung"
            className="inline-flex h-11 items-center rounded-lg bg-go px-4 text-sm font-semibold text-white transition-colors hover:bg-go-dark sm:px-5"
          >
            Anmelden
          </Link>
        </div>
      </div>
    </header>
  );
}

export function WhatsAppButton() {
  // Demo: Ohne hinterlegte Nummer öffnet wa.me nur das Teilen-Fenster – es wird niemand kontaktiert.
  const text = encodeURIComponent(`Hallo ${fahrschule.name}, ich habe eine Frage zum Führerschein.`);
  const href = fahrschule.whatsappNummer
    ? `https://wa.me/${fahrschule.whatsappNummer}?text=${text}`
    : `https://wa.me/?text=${text}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-4 bottom-4 z-50 flex items-center gap-2.5 rounded-full bg-go py-2.5 pr-5 pl-3 text-white shadow-xl shadow-black/25 ring-1 ring-white/20 transition-all duration-300 ease-out-soft hover:-translate-y-0.5 hover:bg-go-dark"
      aria-label="WhatsApp öffnen (Demo: Platzhalter, noch keine echte Nummer hinterlegt; öffnet in neuem Tab)"
    >
      <span className="flex size-9 items-center justify-center rounded-full bg-white/15">
        <IconWhatsApp className="size-5" />
      </span>
      <span className="text-sm leading-tight font-semibold">
        WhatsApp
        <span className="block text-[11px] font-medium text-white/80">Demo · Platzhalter</span>
      </span>
    </a>
  );
}

export function Footer() {
  return (
    <footer className="on-dark bg-ink pb-28 text-white/70 sm:pb-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <LogoMark className="size-9" />
            <p className="font-display text-lg font-bold text-white">{fahrschule.name}</p>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Dies ist eine Demo-Website. {fahrschule.name} ist ein fiktiver Beispielbetrieb – Adresse, Telefonnummer und Preise sind
            Platzhalter.
          </p>
        </div>
        <div>
          <h2 className="text-xs font-semibold tracking-[0.18em] text-white uppercase">Kontakt</h2>
          <address className="mt-4 space-y-1 text-sm not-italic">
            <p>{fahrschule.strasse}</p>
            <p>{fahrschule.plzOrt}</p>
            <p>
              <a href={fahrschule.telefonLink} className="transition-colors hover:text-white">
                Tel. {fahrschule.telefonAnzeige}
              </a>
            </p>
          </address>
        </div>
        <div>
          <h2 className="text-xs font-semibold tracking-[0.18em] text-white uppercase">Rechtliches</h2>
          <ul className="mt-4 space-y-1 text-sm">
            <li>
              <Link href="/impressum" className="transition-colors hover:text-white">
                Impressum <span className="text-signal">(Demo)</span>
              </Link>
            </li>
            <li>
              <Link href="/datenschutz" className="transition-colors hover:text-white">
                Datenschutz <span className="text-signal">(Demo)</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs leading-relaxed text-white/55 sm:px-6">
          Demo-Website erstellt von{" "}
          <a href={fahrschule.teutopilotUrl} className="font-semibold text-white underline underline-offset-2">
            Teutopilot
          </a>
          , Bielefeld. Hero-Animation und Grafiken sind eigene Arbeiten. Schriften (Archivo, Inter) unter SIL Open Font License, lokal
          ausgeliefert.
        </p>
      </div>
    </footer>
  );
}
