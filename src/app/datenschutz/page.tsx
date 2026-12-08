import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Datenschutz" };

export default function Datenschutz() {
  return (
    <LegalPage title="Datenschutzerklärung">
      <section>
        <h2>Was diese Demo-Website tatsächlich tut</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Das Anmeldeformular verschickt und speichert keine Daten – es zeigt nur eine Demo-Meldung an.</li>
          <li>Es werden keine Cookies, kein Tracking und keine Analyse-Tools eingesetzt.</li>
          <li>Schriften werden vom eigenen Server ausgeliefert, nicht von Google Fonts.</li>
          <li>Es gibt keine eingebettete Karte (kein Google Maps).</li>
          <li>
            Der Button „Assistent testen“ und der WhatsApp-Button öffnen externe Seiten erst nach einem Klick in einem neuen Tab.
          </li>
        </ul>
      </section>
      <section>
        <h2>Für die echte Version (Platzhalter)</h2>
        <p>
          [Verantwortliche Stelle] · [Hosting-Anbieter und Server-Logfiles] · [Verarbeitung von Formularanfragen] · [WhatsApp und
          digitaler Assistent] · [Rechte der betroffenen Personen] · [Beschwerderecht bei der Aufsichtsbehörde]
        </p>
        <p>
          Bitte vor dem Livegang durch eine vollständige, auf den Betrieb zugeschnittene Datenschutzerklärung ersetzen.
        </p>
      </section>
    </LegalPage>
  );
}
