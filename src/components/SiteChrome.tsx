import Link from "next/link";
import { fahrschule } from "@/lib/data";
import { IconPhone, IconWhatsApp, LogoMark } from "./Icons";

export function DemoBar() {
  return (
    <div className="bg-signal text-ink">
      <p className="mx-auto max-w-6xl px-4 py-2 text-center text-sm font-semibold leading-snug">
        Demo-Website von{" "}
        <a
          href={fahrschule.teutopilotUrl}
          className="underline decoration-2 underline-offset-2 hover:no-underline"
        >
          Teutopilot
        </a>{" "}
        – Fahrschule Mustermann ist ein fiktiver Beispielbetrieb
      </p>
    </div>
  );
}

const nav = [
  { href: "/#klassen", label: "Klassen" },
  { href: "/#preise", label: "Preise" },
  { href: "/#ablauf", label: "Ablauf" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#standort", label: "Kontakt" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2.5 rounded-lg" aria-label="Fahrschule Mustermann – zur Startseite">
          <LogoMark className="size-9 shrink-0" />
          <span className="font-display text-lg leading-none font-extrabold tracking-tight">
            Fahrschule
            <span className="block text-sm font-semibold text-brand">Mustermann</span>
          </span>
        </Link>

        <nav aria-label="Hauptnavigation" className="hidden md:block">
          <ul className="flex items-center gap-1 text-[15px] font-medium text-muted">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="rounded-lg px-3 py-2 hover:bg-paper hover:text-ink">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={fahrschule.telefonLink}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line text-brand hover:bg-brand-soft lg:size-auto lg:gap-2 lg:px-4 lg:py-2.5"
          >
            <IconPhone className="size-5" />
            <span className="sr-only lg:not-sr-only lg:text-sm lg:font-semibold">
              <span className="lg:hidden">Anrufen: </span>
              {fahrschule.telefonAnzeige}
            </span>
          </a>
          <Link
            href="/#anmeldung"
            className="inline-flex h-11 items-center rounded-full bg-go px-4 text-sm font-bold text-white shadow-sm hover:bg-go-dark"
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
      className="group fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-full bg-go py-3 pr-5 pl-4 font-bold text-white shadow-lg shadow-go/30 ring-4 ring-white hover:bg-go-dark"
      aria-label="WhatsApp öffnen (Demo: Platzhalter, noch keine echte Nummer hinterlegt; öffnet in neuem Tab)"
    >
      <IconWhatsApp className="size-6" />
      <span className="text-sm leading-tight">
        WhatsApp
        <span className="block text-[11px] font-medium opacity-90">Demo · Platzhalter</span>
      </span>
    </a>
  );
}

export function Footer() {
  return (
    <footer className="bg-brand-deep pb-28 text-blue-100 sm:pb-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <LogoMark className="size-9" />
            <p className="font-display text-lg font-extrabold text-white">{fahrschule.name}</p>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Dies ist eine Demo-Website. {fahrschule.name} ist ein fiktiver Beispielbetrieb – Adresse,
            Telefonnummer und Preise sind Platzhalter.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-bold tracking-wide text-white uppercase">Kontakt</h2>
          <address className="mt-3 space-y-1 text-sm not-italic">
            <p>{fahrschule.strasse}</p>
            <p>{fahrschule.plzOrt}</p>
            <p>
              <a href={fahrschule.telefonLink} className="underline-offset-2 hover:underline">
                Tel. {fahrschule.telefonAnzeige}
              </a>
            </p>
          </address>
        </div>
        <div>
          <h2 className="text-sm font-bold tracking-wide text-white uppercase">Rechtliches</h2>
          <ul className="mt-3 space-y-1 text-sm">
            <li>
              <Link href="/impressum" className="underline-offset-2 hover:underline">
                Impressum <span className="text-signal">(Demo)</span>
              </Link>
            </li>
            <li>
              <Link href="/datenschutz" className="underline-offset-2 hover:underline">
                Datenschutz <span className="text-signal">(Demo)</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs leading-relaxed text-blue-200">
          Demo-Website erstellt von{" "}
          <a href={fahrschule.teutopilotUrl} className="font-semibold text-white underline underline-offset-2">
            Teutopilot
          </a>
          , Bielefeld. Alle Illustrationen sind eigene Grafiken. Schriften (Bricolage Grotesque, Figtree) unter SIL Open Font
          License, lokal ausgeliefert.
        </p>
      </div>
    </footer>
  );
}
