import { Anmeldeformular } from "@/components/Anmeldeformular";
import { HeroBackground } from "@/components/HeroBackground";
import {
  IconArrow,
  IconCalendar,
  IconChat,
  IconCheck,
  IconClock,
  IconDocument,
  IconExternal,
  IconPhone,
  IconPin,
  IconPlus,
  KlassenIconSvg,
} from "@/components/Icons";
import { MapPlaceholder } from "@/components/Illustrations";
import { DemoBar, Footer, Header, WhatsAppButton } from "@/components/SiteChrome";
import { ablauf, buerozeiten, fahrschule, faq, klassen, preise, theoriezeiten, unterlagen } from "@/lib/data";

/*
  Strukturierte Daten – NUR ALS BEISPIEL, bewusst NICHT aktiv.
  Fahrschule Mustermann ist fiktiv und die Seite steht auf noindex.
  Für eine echte Fahrschule mit echten Daten füllen und als
  <script type="application/ld+json"> einbinden (siehe Next.js-Guide „JSON-LD“):

  {
    "@context": "https://schema.org",
    "@type": "DrivingSchool",
    "name": "Fahrschule Mustermann",
    "telephone": "+49 521 000000",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Musterstraße 1",
      "postalCode": "33602",
      "addressLocality": "Bielefeld",
      "addressCountry": "DE"
    },
    "openingHoursSpecification": [
      { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday"], "opens": "16:00", "closes": "19:00" },
      { "@type": "OpeningHoursSpecification", "dayOfWeek": "Friday", "opens": "10:00", "closes": "12:00" }
    ]
  }
*/

function SectionHead({
  id,
  eyebrow,
  title,
  intro,
  dark = false,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <p className={`flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase ${dark ? "text-go-bright" : "text-brand"}`}>
        <span aria-hidden className="h-px w-8 bg-current" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-4 font-display text-3xl leading-[1.1] font-bold tracking-tight text-balance sm:text-[2.6rem] ${dark ? "text-white" : ""}`}
      >
        {title}
      </h2>
      {intro && <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>{intro}</p>}
    </div>
  );
}

const heroFakten = [
  { icon: IconCalendar, titel: "Theorie Mo & Mi", text: "18:00 – 19:30 Uhr" },
  { icon: IconClock, titel: "Einstieg jederzeit", text: "Kein Warten auf Kursstart" },
  { icon: IconCheck, titel: "B · A1 · A2 · A · BE", text: "Auch Begleitetes Fahren ab 17" },
];

export default function Home() {
  return (
    <>
      <a
        href="#inhalt"
        className="sr-only z-[60] rounded bg-brand px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Zum Inhalt springen
      </a>
      <DemoBar />
      <Header />

      <main id="inhalt">
        {/* 1 · Hero mit bewegtem Hintergrund */}
        <section aria-labelledby="hero-titel" className="on-dark relative isolate overflow-hidden bg-ink text-white">
          <div className="absolute inset-0 -z-10">
            <HeroBackground videoSrc={fahrschule.heroVideo || undefined} />
            {/* Abdunklung für gut lesbaren Text */}
            <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/55 to-ink md:bg-gradient-to-r md:from-ink/90 md:via-ink/60 md:to-ink/10" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
          </div>

          <div className="mx-auto flex min-h-[calc(100svh-6.5rem)] max-w-7xl flex-col justify-center px-4 pt-16 pb-10 sm:px-6 md:min-h-[640px] md:pt-24">
            <div className="max-w-2xl">
              <p className="hero-in inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm font-medium text-white/85 backdrop-blur">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-go-bright opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-go-bright" />
                </span>
                Fahrschule in Bielefeld
              </p>
              <h1
                id="hero-titel"
                className="hero-in mt-6 font-display text-[2.6rem] leading-[1.02] font-extrabold tracking-tight text-balance [animation-delay:80ms] sm:text-6xl lg:text-7xl"
              >
                Sicher zum Führerschein. <span className="text-white/55">Mitten in Bielefeld.</span>
              </h1>
              <p className="hero-in mt-6 max-w-xl text-lg leading-relaxed text-white/75 [animation-delay:160ms] sm:text-xl">
                Pkw, Motorrad oder Anhänger – mit Theorie zweimal pro Woche, Einstieg jederzeit und Fahrstunden in deinem Tempo.
              </p>
              <div className="hero-in mt-9 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
                <a
                  href="#anmeldung"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-go px-7 py-4 text-base font-semibold text-white shadow-lg shadow-go/20 transition-all duration-300 ease-out-soft hover:-translate-y-0.5 hover:bg-go-dark"
                >
                  Jetzt anmelden
                  <IconArrow className="size-5 transition-transform duration-300 ease-out-soft group-hover:translate-x-1" />
                </a>
                <a
                  href={fahrschule.telefonLink}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-7 py-4 text-base font-semibold text-white backdrop-blur transition-all duration-300 ease-out-soft hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10"
                >
                  <IconPhone className="size-5" /> Anrufen
                </a>
              </div>
            </div>

            <ul className="hero-in mt-14 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 [animation-delay:320ms] sm:grid-cols-3 md:mt-20">
              {heroFakten.map(({ icon: Icon, titel, text }) => (
                <li key={titel} className="group flex items-center gap-4 bg-ink/70 px-5 py-4 backdrop-blur transition-colors hover:bg-ink/50">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-go-bright transition-all duration-300 ease-out-soft group-hover:scale-110 group-hover:bg-go-bright group-hover:text-ink">
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold">{titel}</span>
                    <span className="block text-sm text-white/60">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 2 · Klassen */}
        <section aria-labelledby="klassen-titel" id="klassen" className="py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHead
              id="klassen-titel"
              eyebrow="Führerscheinklassen"
              title="Welcher Führerschein darf es sein?"
              intro="Vom ersten Auto bis zum Anhänger – und wenn du nach Jahren wieder sicher fahren willst, sind wir auch da."
            />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {klassen.map((k) => (
                <li key={k.id}>
                  <a
                    href="#anmeldung"
                    className="group relative flex h-full flex-col rounded-xl border border-line bg-white p-7 transition-all duration-300 ease-out-soft hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-[0_24px_48px_-20px_rgba(15,30,70,0.35)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-20 w-24 items-center justify-center rounded-lg bg-paper text-ink transition-all duration-300 ease-out-soft group-hover:scale-110 group-hover:bg-brand group-hover:text-white group-hover:shadow-lg group-hover:shadow-brand/30">
                        <KlassenIconSvg icon={k.icon} className="h-12 w-auto" />
                      </span>
                      {k.tag && (
                        <span className="rounded-full border border-go/30 bg-go-soft px-2.5 py-1 text-xs font-semibold text-go-dark">
                          {k.tag}
                        </span>
                      )}
                    </div>
                    <p className="mt-7 text-xs font-semibold tracking-[0.16em] text-muted uppercase">
                      {k.id === "Auffrischung" ? k.kuerzel : `Klasse ${k.kuerzel}`}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight break-words hyphens-auto">{k.titel}</h3>
                    <p className="mt-3 flex-1 leading-relaxed text-muted">{k.text}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                      Anfragen <span className="sr-only">für {k.titel}</span>
                      <IconArrow className="size-4 transition-transform duration-300 ease-out-soft group-hover:translate-x-1.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3 · Preise */}
        <section aria-labelledby="preise-titel" id="preise" className="bg-paper py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.25fr] lg:items-start">
            <div>
              <SectionHead
                id="preise-titel"
                eyebrow="Preise"
                title="Transparente Preise für Klasse B"
                intro="Was du am Ende zahlst, hängt vor allem von der Zahl deiner Fahrstunden ab. Hier die wichtigsten Posten auf einen Blick."
              />
              <p className="mt-8 border-l-2 border-brand pl-4 text-sm leading-relaxed text-muted">
                Andere Klassen und individuelle Angebote gerne auf Anfrage – im Büro oder telefonisch.
              </p>
            </div>
            <div className="overflow-hidden rounded-xl border border-line bg-white shadow-sm">
              <table className="w-full text-left">
                <caption className="border-b border-line px-6 py-5 text-left">
                  <span className="block font-display text-lg font-bold">Klasse B</span>
                  <span className="text-sm text-muted">Richtwerte in Euro</span>
                </caption>
                <thead className="sr-only">
                  <tr>
                    <th scope="col">Leistung</th>
                    <th scope="col">Preis</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {preise.map((p) => (
                    <tr key={p.leistung} className="transition-colors hover:bg-paper/70">
                      <th scope="row" className="px-6 py-5 font-normal">
                        <span className="block font-semibold">{p.leistung}</span>
                        <span className="text-sm text-muted">{p.hinweis}</span>
                      </th>
                      <td className="px-6 py-5 text-right font-display text-xl font-bold whitespace-nowrap tabular-nums">{p.preis}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="flex gap-3 border-t border-line bg-signal/15 px-6 py-4 text-sm leading-relaxed">
                <span aria-hidden className="mt-0.5 font-bold">i</span>
                <span>
                  <strong>Unverbindliche Richtwerte.</strong> Gebühren der Prüforganisation und der Fahrerlaubnisbehörde kommen hinzu.
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* 4 · Ablauf & Theorie */}
        <section aria-labelledby="ablauf-titel" id="ablauf" className="on-dark bg-ink py-20 text-white md:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHead
              id="ablauf-titel"
              eyebrow="So läuft's ab"
              title="In vier Schritten zum Führerschein"
              intro="Wir begleiten dich vom ersten Termin bis zur bestandenen Prüfung – klar strukturiert und ohne Papierkram-Chaos."
              dark
            />
            <ol className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              <span aria-hidden className="absolute top-[52px] right-8 left-8 hidden h-px bg-gradient-to-r from-white/0 via-white/20 to-white/0 lg:block" />
              {ablauf.map((s, i) => (
                <li
                  key={s.titel}
                  className="group relative rounded-xl border border-white/10 bg-ink-2 p-7 transition-all duration-300 ease-out-soft hover:-translate-y-1.5 hover:border-go-bright/40 hover:bg-ink-3"
                >
                  <span className="relative flex size-12 items-center justify-center rounded-full border border-white/20 bg-ink font-display text-sm font-bold tabular-nums text-go-bright transition-all duration-300 ease-out-soft group-hover:scale-110 group-hover:border-go-bright group-hover:bg-go-bright group-hover:text-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 font-display text-xl font-bold">{s.titel}</h3>
                  <p className="mt-2 leading-relaxed text-white/65">{s.text}</p>
                </li>
              ))}
            </ol>

            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-gradient-to-br from-brand/25 to-ink-2 p-7 sm:p-8">
                <h3 className="flex items-center gap-3 font-display text-2xl font-bold">
                  <IconClock className="size-6 text-go-bright" /> Theoriezeiten
                </h3>
                <dl className="mt-6 divide-y divide-white/10">
                  {theoriezeiten.map((t) => (
                    <div key={t.tag} className="flex justify-between gap-4 py-3.5">
                      <dt className="font-semibold">{t.tag}</dt>
                      <dd className="tabular-nums text-white/75">{t.zeit}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-go-bright">
                  <IconCheck className="size-4" /> Einstieg jederzeit möglich
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-ink-2 p-7 sm:p-8">
                <h3 className="flex items-center gap-3 font-display text-2xl font-bold">
                  <IconDocument className="size-6 text-go-bright" /> Das brauchst du zur Anmeldung
                </h3>
                <ul className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                  {unterlagen.map((u) => (
                    <li key={u} className="flex items-center gap-3 text-white/85">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-go-bright/50 text-go-bright">
                        <IconCheck className="size-3.5" />
                      </span>
                      {u}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 5 · Anmeldung */}
        <section aria-labelledby="anmeldung-titel" id="anmeldung" className="py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <SectionHead
                id="anmeldung-titel"
                eyebrow="Anmeldung"
                title="Jetzt unverbindlich anfragen"
                intro="Schick uns deine Anfrage – wir melden uns zu den Bürozeiten bei dir und klären alles Weitere."
              />
              <div className="mt-10 rounded-xl border border-line p-6">
                <p className="text-sm font-medium text-muted">Lieber direkt sprechen?</p>
                <a
                  href={fahrschule.telefonLink}
                  className="group mt-2 inline-flex items-center gap-3 font-display text-2xl font-bold transition-colors hover:text-brand"
                >
                  <span className="flex size-11 items-center justify-center rounded-lg bg-brand-soft text-brand transition-all duration-300 ease-out-soft group-hover:scale-110 group-hover:bg-brand group-hover:text-white">
                    <IconPhone className="size-5" />
                  </span>
                  {fahrschule.telefonAnzeige}
                </a>
                <dl className="mt-5 space-y-1 text-sm text-muted">
                  {buerozeiten.map((b) => (
                    <div key={b.tage} className="flex gap-3">
                      <dt className="w-16 font-semibold text-ink">{b.tage}</dt>
                      <dd className="tabular-nums">{b.zeit}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_30px_60px_-30px_rgba(15,30,70,0.25)] sm:p-9">
              <Anmeldeformular />
            </div>
          </div>
        </section>

        {/* 6 · FAQ + Bewertungs-Platzhalter */}
        <section aria-labelledby="faq-titel" id="faq" className="bg-paper py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <SectionHead id="faq-titel" eyebrow="Häufige Fragen" title="Kurz gefragt, klar beantwortet" />
              <div className="mt-10 rounded-xl border border-dashed border-slate-300 bg-white/60 p-6">
                <h2 className="font-display text-lg font-bold">Bewertungen</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  <strong className="text-ink">Platzhalter:</strong> Hier stehen später echte Google-Bewertungen der Fahrschule.
                </p>
              </div>
            </div>
            <div className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-white">
              {faq.map((f, i) => (
                <details key={f.frage} className="group" open={i === 0}>
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 font-display text-lg font-semibold transition-colors hover:bg-paper/70">
                    {f.frage}
                    <span className="faq-icon flex size-8 shrink-0 items-center justify-center rounded-full border border-line text-brand transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                      <IconPlus className="size-4" />
                    </span>
                  </summary>
                  <p className="px-6 pb-6 leading-relaxed text-muted">{f.antwort}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 7 · Standort */}
        <section aria-labelledby="standort-titel" id="standort" className="py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHead id="standort-titel" eyebrow="Standort & Bürozeiten" title="So findest du uns" />
              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                {[
                  {
                    icon: IconPin,
                    titel: "Adresse",
                    inhalt: (
                      <address className="not-italic">
                        {fahrschule.name}
                        <br />
                        {fahrschule.strasse}
                        <br />
                        {fahrschule.plzOrt}
                        <br />
                        <a href={fahrschule.telefonLink} className="font-semibold text-brand underline-offset-2 hover:underline">
                          Tel. {fahrschule.telefonAnzeige}
                        </a>
                      </address>
                    ),
                  },
                  {
                    icon: IconClock,
                    titel: "Bürozeiten",
                    inhalt: (
                      <dl className="space-y-1">
                        {buerozeiten.map((b) => (
                          <div key={b.tage} className="flex justify-between gap-3">
                            <dt className="font-semibold whitespace-nowrap text-ink">{b.tage}</dt>
                            <dd className="whitespace-nowrap tabular-nums">{b.zeit}</dd>
                          </div>
                        ))}
                      </dl>
                    ),
                  },
                ].map(({ icon: Icon, titel, inhalt }) => (
                  <div
                    key={titel}
                    className="group rounded-xl border border-line p-6 transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(15,30,70,0.3)]"
                  >
                    <span className="flex size-11 items-center justify-center rounded-lg bg-brand-soft text-brand transition-all duration-300 ease-out-soft group-hover:scale-110 group-hover:bg-brand group-hover:text-white">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold">{titel}</h3>
                    <div className="mt-2 leading-relaxed text-muted">{inhalt}</div>
                  </div>
                ))}
              </div>
            </div>
            <figure className="overflow-hidden rounded-xl border border-line bg-ink">
              <MapPlaceholder className="aspect-[3/2] h-auto w-full" />
              <figcaption className="border-t border-white/10 px-5 py-4 text-sm leading-snug text-white/70">
                <strong className="text-white">Kartenplatzhalter.</strong> Bewusst ohne Google-Maps-Einbindung (Datenschutz) – in der
                echten Version z. B. mit Klick-zum-Laden.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 8 · Digitaler Assistent */}
        <section aria-labelledby="assistent-titel" className="pb-20 md:pb-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="on-dark relative overflow-hidden rounded-2xl bg-ink px-6 py-12 text-white sm:px-12 sm:py-14">
              <div aria-hidden className="absolute -top-24 -right-24 size-80 rounded-full bg-brand/35 blur-3xl" />
              <div aria-hidden className="absolute -bottom-28 left-1/3 size-72 rounded-full bg-go/25 blur-3xl" />
              <div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr_auto]">
                <span className="flex size-16 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-go-bright">
                  <IconChat className="size-8" />
                </span>
                <div>
                  <h2 id="assistent-titel" className="font-display text-3xl font-bold tracking-tight text-balance">
                    Fragen? Unser digitaler Assistent hilft auch abends.
                  </h2>
                  <p className="mt-3 max-w-xl text-lg text-white/70">
                    Preise, Theoriezeiten, Unterlagen – Antworten rund um die Uhr, auch wenn das Büro geschlossen ist.
                  </p>
                </div>
                <a
                  href={fahrschule.assistentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-4 font-semibold text-ink transition-all duration-300 ease-out-soft hover:-translate-y-0.5 hover:bg-go-bright"
                >
                  Assistent testen
                  <IconExternal className="size-5 transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span className="sr-only">(öffnet in neuem Tab)</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
