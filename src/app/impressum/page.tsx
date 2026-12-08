import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { fahrschule } from "@/lib/data";

export const metadata: Metadata = { title: "Impressum" };

export default function Impressum() {
  return (
    <LegalPage title="Impressum">
      <section>
        <h2>Angaben gemäß § 5 DDG (Platzhalter)</h2>
        <p>
          {fahrschule.name} (fiktiv)
          <br />
          [Name der Inhaberin / des Inhabers]
          <br />
          {fahrschule.strasse}
          <br />
          {fahrschule.plzOrt}
        </p>
      </section>
      <section>
        <h2>Kontakt (Platzhalter)</h2>
        <p>
          Telefon: {fahrschule.telefonAnzeige}
          <br />
          E-Mail: [E-Mail-Adresse]
        </p>
      </section>
      <section>
        <h2>Weitere Pflichtangaben (Platzhalter)</h2>
        <p>
          [Fahrschulerlaubnis und zuständige Aufsichtsbehörde]
          <br />
          [Umsatzsteuer-ID, falls vorhanden]
          <br />
          [Verantwortlich für den Inhalt]
        </p>
      </section>
      <section>
        <h2>Über diese Demo</h2>
        <p>
          Konzept, Gestaltung und Umsetzung dieser Beispiel-Website:{" "}
          <a href={fahrschule.teutopilotUrl} className="font-semibold text-brand underline underline-offset-2">
            Teutopilot
          </a>
          , Bielefeld.
        </p>
      </section>
    </LegalPage>
  );
}
