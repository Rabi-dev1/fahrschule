import Link from "next/link";
import type { ReactNode } from "react";
import { DemoBar, Footer, Header } from "./SiteChrome";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <DemoBar />
      <Header />
      <main id="inhalt" className="mx-auto max-w-3xl px-4 py-14">
        <Link href="/" className="text-sm font-semibold text-brand underline-offset-2 hover:underline">
          ← Zurück zur Startseite
        </Link>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight">{title}</h1>
        <div role="note" className="mt-6 rounded-2xl border-2 border-signal bg-signal/20 p-5">
          <p className="font-display text-lg font-bold">DEMO – Platzhalterseite</p>
          <p className="mt-1 leading-relaxed">
            Diese Seite gehört zu einer Demo-Website von Teutopilot. „Fahrschule Mustermann“ ist ein fiktiver Betrieb. Die folgenden
            Inhalte sind keine rechtsgültigen Angaben und müssen für eine echte Fahrschule vollständig ersetzt werden.
          </p>
        </div>
        <div className="mt-10 space-y-6 leading-relaxed text-muted [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
