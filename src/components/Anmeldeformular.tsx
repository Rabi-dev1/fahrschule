"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { IconCheck } from "./Icons";

type Feld = "name" | "telefon" | "email" | "klasse" | "start" | "nachricht" | "datenschutz";
type Fehler = Partial<Record<Feld, string>>;

const startOptionen = [
  "So bald wie möglich",
  "In den nächsten 4 Wochen",
  "In 1–3 Monaten",
  "Später / weiß ich noch nicht",
];

function pruefe(daten: FormData): Fehler {
  const f: Fehler = {};
  const name = String(daten.get("name") ?? "").trim();
  const telefon = String(daten.get("telefon") ?? "").trim();
  const email = String(daten.get("email") ?? "").trim();

  if (name.length < 2) f.name = "Bitte gib deinen Namen an.";
  if (!/^[+\d][\d\s/()-]{5,}$/.test(telefon) || telefon.replace(/\D/g, "").length < 6)
    f.telefon = "Bitte gib eine gültige Telefonnummer an, z. B. 0521 123456.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) f.email = "Bitte gib eine gültige E-Mail-Adresse an.";
  if (!daten.get("klasse")) f.klasse = "Bitte wähle eine Wunschklasse.";
  if (!daten.get("start")) f.start = "Bitte wähle einen Wunschstart.";
  if (String(daten.get("nachricht") ?? "").length > 1000) f.nachricht = "Bitte maximal 1000 Zeichen.";
  if (!daten.get("datenschutz")) f.datenschutz = "Bitte bestätige den Datenschutzhinweis.";
  return f;
}

const feldKlasse =
  "mt-1.5 block w-full rounded-lg border bg-white px-4 py-3 text-base text-ink placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/25 focus:outline-none";

export function Anmeldeformular() {
  const [fehler, setFehler] = useState<Fehler>({});
  const [gesendet, setGesendet] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const daten = new FormData(e.currentTarget);
    const neu = pruefe(daten);
    setFehler(neu);

    const erstes = Object.keys(neu)[0];
    if (erstes) {
      formRef.current?.querySelector<HTMLElement>(`[name="${erstes}"]`)?.focus();
      return;
    }
    // DEMO: Es wird nichts verschickt. In der echten Version hier an die Fahrschule senden.
    setGesendet(String(daten.get("name")).trim().split(" ")[0]);
  }

  function reset() {
    formRef.current?.reset();
    setFehler({});
    setGesendet(null);
  }

  const rand = (feld: Feld) => (fehler[feld] ? "border-red-600" : "border-line");
  const aria = (feld: Feld) => ({
    "aria-invalid": fehler[feld] ? true : undefined,
    "aria-describedby": fehler[feld] ? `${feld}-fehler` : undefined,
  });
  const meldung = (feld: Feld) =>
    fehler[feld] ? (
      <p id={`${feld}-fehler`} className="mt-1.5 text-sm font-medium text-red-700">
        {fehler[feld]}
      </p>
    ) : null;

  if (gesendet !== null) {
    return (
      <div
        ref={(el) => el?.focus()}
        tabIndex={-1}
        role="status"
        className="rounded-xl border border-go/40 bg-go-soft p-8 text-center focus:outline-none"
      >
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-go text-white">
          <IconCheck className="size-8" />
        </span>
        <p className="mt-4 font-display text-2xl font-bold">Danke{gesendet ? `, ${gesendet}` : ""}!</p>
        <p className="mx-auto mt-3 max-w-md text-lg leading-relaxed">
          <strong>Demo</strong> – in der echten Version landet die Anfrage direkt bei der Fahrschule.
        </p>
        <p className="mt-2 text-sm text-muted">Es wurden keine Daten verschickt oder gespeichert.</p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-lg border border-go px-5 py-2.5 font-semibold text-go-dark hover:bg-white"
        >
          Formular erneut ausfüllen
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2" aria-label="Anmeldeformular">
      <div className="sm:col-span-2">
        <label htmlFor="name" className="font-semibold">
          Name <span aria-hidden className="text-red-700">*</span>
        </label>
        <input id="name" name="name" type="text" autoComplete="name" required className={`${feldKlasse} ${rand("name")}`} {...aria("name")} />
        {meldung("name")}
      </div>

      <div>
        <label htmlFor="telefon" className="font-semibold">
          Telefon <span aria-hidden className="text-red-700">*</span>
        </label>
        <input id="telefon" name="telefon" type="tel" inputMode="tel" autoComplete="tel" required className={`${feldKlasse} ${rand("telefon")}`} {...aria("telefon")} />
        {meldung("telefon")}
      </div>

      <div>
        <label htmlFor="email" className="font-semibold">
          E-Mail <span aria-hidden className="text-red-700">*</span>
        </label>
        <input id="email" name="email" type="email" autoComplete="email" required className={`${feldKlasse} ${rand("email")}`} {...aria("email")} />
        {meldung("email")}
      </div>

      <div>
        <label htmlFor="klasse" className="font-semibold">
          Wunschklasse <span aria-hidden className="text-red-700">*</span>
        </label>
        <select id="klasse" name="klasse" required defaultValue="" className={`${feldKlasse} ${rand("klasse")}`} {...aria("klasse")}>
          <option value="" disabled>
            Bitte wählen …
          </option>
          <option value="B">B – Pkw</option>
          <option value="B17">B – Begleitetes Fahren ab 17</option>
          <option value="A1">A1 – Leichtkraftrad</option>
          <option value="A2">A2 – Motorrad</option>
          <option value="A">A – Motorrad</option>
          <option value="BE">BE – Anhänger</option>
          <option value="Auffrischung">Auffrischungsstunden</option>
        </select>
        {meldung("klasse")}
      </div>

      <div>
        <label htmlFor="start" className="font-semibold">
          Wunschstart <span aria-hidden className="text-red-700">*</span>
        </label>
        <select id="start" name="start" required defaultValue="" className={`${feldKlasse} ${rand("start")}`} {...aria("start")}>
          <option value="" disabled>
            Bitte wählen …
          </option>
          {startOptionen.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        {meldung("start")}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="nachricht" className="font-semibold">
          Nachricht <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea id="nachricht" name="nachricht" rows={4} maxLength={1000} className={`${feldKlasse} ${rand("nachricht")}`} {...aria("nachricht")} />
        {meldung("nachricht")}
      </div>

      <div className="sm:col-span-2">
        <div className="flex items-start gap-3">
          <input
            id="datenschutz"
            name="datenschutz"
            type="checkbox"
            required
            className="mt-1 size-5 shrink-0 accent-brand"
            {...aria("datenschutz")}
          />
          <label htmlFor="datenschutz" className="text-sm leading-relaxed text-muted">
            Ich bin einverstanden, dass meine Angaben zur Bearbeitung der Anfrage verwendet werden. Mehr dazu in der{" "}
            <Link href="/datenschutz" className="font-semibold text-brand underline underline-offset-2">
              Datenschutzerklärung
            </Link>
            . <span aria-hidden className="text-red-700">*</span>
          </label>
        </div>
        {meldung("datenschutz")}
      </div>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          <span aria-hidden className="text-red-700">*</span> Pflichtfeld · Demo: Es wird nichts verschickt.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-lg bg-go px-7 py-3.5 text-base font-semibold transition-colors text-white shadow-sm hover:bg-go-dark"
        >
          Anfrage senden
        </button>
      </div>
    </form>
  );
}
