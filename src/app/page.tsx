import { Anmeldeformular } from "@/components/Anmeldeformular";
import { IconArrow, IconChat, IconCheck, IconClock, IconExternal, IconPhone, IconPin, IconPlus } from "@/components/Icons";
import { HeroIllustration, KlassenIllustration, MapPlaceholder } from "@/components/Illustrations";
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

function SectionHead({ id, eyebrow, title, intro }: { id: string; eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-bold tracking-widest text-go uppercase">{eyebrow}</p>
      <h2 id={id} className="mt-2 font-display text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a
        href="#inhalt"
        className="sr-only z-[60] rounded-lg bg-brand px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Zum Inhalt springen
      </a>
      <DemoBar />
      <Header />

      <main id="inhalt">
        {/* 1 · Hero */}
        <section aria-labelledby="hero-titel" className="relative overflow-hidden bg-gradient-to-b from-brand-soft/70 to-white">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-16 md:grid-cols-[1.05fr_1fr] md:pt-16 md:pb-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-brand shadow-sm ring-1 ring-line">
                <IconPin className="size-4" /> Fahrschule in Bielefeld
              </p>
              <h1
                id="hero-titel"
                className="mt-5 font-display text-[2.6rem] leading-[1.05] font-extrabold tracking-tight text-balance sm:text-6xl"
              >
                Entspannt zum Führerschein – <span className="text-brand">mitten in Bielefeld.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
                Pkw, Motorrad oder Anhänger: Theorie zweimal pro Woche, Einstieg jederzeit und Fahrstunden in deinem Tempo.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#anmeldung"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-go px-7 py-4 text-lg font-bold text-white shadow-lg shadow-go/25 hover:bg-go-dark"
                >
                  Jetzt anmelden <IconArrow className="size-5" />
                </a>
                <a
                  href={fahrschule.telefonLink}
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-brand bg-white px-7 py-4 text-lg font-bold text-brand hover:bg-brand-soft"
                >
                  <IconPhone className="size-5" /> Anrufen
                </a>
              </div>
              <ul className="mt-8 grid gap-2 text-[15px] font-medium sm:grid-cols-2">
                {["Theorie Mo & Mi, 18:00 Uhr", "Begleitetes Fahren ab 17", "Motorrad A1, A2 & A", "Auffrischungsstunden"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span className="flex size-6 items-center justify-center rounded-full bg-go-soft text-go">
                      <IconCheck className="size-4" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <HeroIllustration className="h-auto w-full drop-shadow-xl" />
          </div>
        </section>

        {/* 2 · Klassen */}
        <section aria-labelledby="klassen-titel" id="klassen" className="py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHead
              id="klassen-titel"
              eyebrow="Führerscheinklassen"
              title="Welcher Führerschein darf's sein?"
              intro="Vom ersten Auto bis zum Anhänger – und wenn du nach Jahren wieder sicher fahren willst, sind wir auch da."
            />
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {klassen.map((k) => (
                <li key={k.id} className="group relative flex flex-col rounded-3xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex items-start justify-between">
                    <KlassenIllustration icon={k.icon} />
                    {k.tag && <span className="rounded-full bg-signal px-2.5 py-1 text-xs font-bold">{k.tag}</span>}
                  </div>
                  <p className="mt-5 font-display text-sm font-bold tracking-wide text-brand uppercase">{k.id === "Auffrischung" ? k.kuerzel : `Klasse ${k.kuerzel}`}</p>
                  <h3 className="mt-1 font-display text-2xl font-extrabold break-words hyphens-auto">{k.titel}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-muted">{k.text}</p>
                  <a href="#anmeldung" className="mt-5 inline-flex items-center gap-1.5 font-semibold text-brand hover:gap-2.5">
                    Anfragen <span className="sr-only">für {k.titel}</span>
                    <IconArrow className="size-4 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3 · Preise */}
        <section aria-labelledby="preise-titel" id="preise" className="bg-paper py-16 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[1fr_1.3fr] lg:items-start">
            <div>
              <SectionHead
                id="preise-titel"
                eyebrow="Preise"
                title="Klare Preise, keine Überraschungen"
                intro="Was du am Ende zahlst, hängt vor allem von der Zahl deiner Fahrstunden ab. Hier die wichtigsten Posten für Klasse B."
              />
              <p className="mt-6 rounded-2xl bg-white p-4 text-sm leading-relaxed text-muted ring-1 ring-line">
                <strong className="text-ink">Hinweis:</strong> Andere Klassen und individuelle Angebote gerne auf Anfrage – im Büro oder
                telefonisch.
              </p>
            </div>
            <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-line">
              <table className="w-full text-left">
                <caption className="border-b border-line bg-brand px-5 py-4 text-left font-display text-lg font-bold text-white">
                  Klasse B – Richtwerte
                </caption>
                <thead className="sr-only">
                  <tr>
                    <th scope="col">Leistung</th>
                    <th scope="col">Preis</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {preise.map((p) => (
                    <tr key={p.leistung}>
                      <th scope="row" className="px-5 py-4 font-normal">
                        <span className="block font-semibold">{p.leistung}</span>
                        <span className="text-sm text-muted">{p.hinweis}</span>
                      </th>
                      <td className="px-5 py-4 text-right font-display text-xl font-bold whitespace-nowrap text-brand-dark">{p.preis}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="border-t border-line bg-signal/25 px-5 py-3.5 text-sm leading-relaxed">
                <strong>Unverbindliche Richtwerte.</strong> Gebühren der Prüforganisation und der Fahrerlaubnisbehörde kommen hinzu.
              </p>
            </div>
          </div>
        </section>

        {/* 4 · Theorie & Ablauf */}
        <section aria-labelledby="ablauf-titel" id="ablauf" className="py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHead
              id="ablauf-titel"
              eyebrow="So läuft's ab"
              title="In 4 Schritten zum Führerschein"
              intro="Kein Papierkram-Chaos: Wir begleiten dich vom ersten Termin bis zur bestandenen Prüfung."
            />
            <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {ablauf.map((s, i) => (
                <li key={s.titel} className="relative rounded-3xl bg-brand-soft/60 p-6 pt-8">
                  <span className="absolute -top-5 left-6 flex size-11 items-center justify-center rounded-2xl bg-brand font-display text-xl font-extrabold text-white shadow-md">
                    {i + 1}
                  </span>
                  <h3 className="font-display text-xl font-extrabold">{s.titel}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>

            <div className="mt-12 grid gap-5 lg:grid-cols-2">
              <div className="rounded-3xl bg-brand-deep p-7 text-white">
                <h3 className="flex items-center gap-2 font-display text-2xl font-extrabold">
                  <IconClock className="size-6 text-go-bright" /> Theoriezeiten
                </h3>
                <dl className="mt-5 divide-y divide-white/15">
                  {theoriezeiten.map((t) => (
                    <div key={t.tag} className="flex justify-between gap-4 py-3">
                      <dt className="font-semibold">{t.tag}</dt>
                      <dd className="text-blue-100">{t.zeit}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 inline-flex rounded-full bg-go-bright px-3 py-1 text-sm font-bold text-ink">Einstieg jederzeit möglich</p>
              </div>
              <div className="rounded-3xl border border-line p-7">
                <h3 className="font-display text-2xl font-extrabold">Das brauchst du zur Anmeldung</h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {unterlagen.map((u) => (
                    <li key={u} className="flex items-center gap-3 font-medium">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-go text-white">
                        <IconCheck className="size-4" />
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
        <section aria-labelledby="anmeldung-titel" id="anmeldung" className="bg-gradient-to-br from-brand to-brand-dark py-16 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[1fr_1.5fr]">
            <div className="text-white">
              <p className="text-sm font-bold tracking-widest text-go-bright uppercase">Anmeldung</p>
              <h2 id="anmeldung-titel" className="mt-2 font-display text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl">
                Jetzt unverbindlich anfragen
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-blue-100">
                Schick uns deine Anfrage – wir melden uns zu den Bürozeiten bei dir und klären alles Weitere.
              </p>
              <p className="mt-6 text-blue-100">Lieber direkt sprechen?</p>
              <a
                href={fahrschule.telefonLink}
                className="mt-2 inline-flex items-center gap-2 font-display text-2xl font-bold text-white underline-offset-4 hover:underline"
              >
                <IconPhone className="size-6" /> {fahrschule.telefonAnzeige}
              </a>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-xl sm:p-8">
              <Anmeldeformular />
            </div>
          </div>
        </section>

        {/* 6 · FAQ */}
        <section aria-labelledby="faq-titel" id="faq" className="py-16 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[1fr_1.6fr]">
            <SectionHead id="faq-titel" eyebrow="Häufige Fragen" title="Kurz gefragt, klar beantwortet" />
            <div className="divide-y divide-line rounded-3xl border border-line">
              {faq.map((f, i) => (
                <details key={f.frage} className="group px-5 sm:px-6" open={i === 0}>
                  <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 font-display text-lg font-bold">
                    {f.frage}
                    <span className="faq-icon flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand transition-transform">
                      <IconPlus className="size-4" />
                    </span>
                  </summary>
                  <p className="pb-5 leading-relaxed text-muted">{f.antwort}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Platzhalter Bewertungen – bewusst ohne erfundene Inhalte */}
        <section aria-labelledby="bewertungen-titel" className="pb-16 md:pb-24">
          <div className="mx-auto max-w-6xl px-4">
            <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-paper px-6 py-10 text-center">
              <h2 id="bewertungen-titel" className="font-display text-2xl font-extrabold">
                Bewertungen
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-muted">
                <strong className="text-ink">Platzhalter:</strong> Hier stehen später echte Google-Bewertungen der Fahrschule.
              </p>
            </div>
          </div>
        </section>

        {/* 7 · Standort */}
        <section aria-labelledby="standort-titel" id="standort" className="bg-paper py-16 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHead id="standort-titel" eyebrow="Standort & Bürozeiten" title="So findest du uns" />
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div className="rounded-2xl bg-white p-5 ring-1 ring-line">
                  <h3 className="flex items-center gap-2 font-bold">
                    <IconPin className="size-5 text-brand" /> Adresse
                  </h3>
                  <address className="mt-2 leading-relaxed not-italic text-muted">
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
                </div>
                <div className="rounded-2xl bg-white p-5 ring-1 ring-line">
                  <h3 className="flex items-center gap-2 font-bold">
                    <IconClock className="size-5 text-brand" /> Bürozeiten
                  </h3>
                  <dl className="mt-2 space-y-1 text-muted">
                    {buerozeiten.map((b) => (
                      <div key={b.tage} className="flex justify-between gap-3">
                        <dt className="font-semibold whitespace-nowrap text-ink">{b.tage}</dt>
                        <dd className="whitespace-nowrap">{b.zeit}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
            <figure className="relative overflow-hidden rounded-3xl shadow-sm ring-1 ring-line">
              <MapPlaceholder className="aspect-[3/2] h-auto w-full" />
              <figcaption className="bg-white px-4 py-3 text-sm leading-snug sm:absolute sm:inset-x-3 sm:bottom-3 sm:rounded-xl sm:bg-white/95 sm:shadow">
                <strong>Kartenplatzhalter.</strong> Bewusst ohne Google-Maps-Einbindung (Datenschutz) – in der echten Version z. B. mit
                Klick-zum-Laden.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 8 · Digitaler Assistent */}
        <section aria-labelledby="assistent-titel" className="py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4">
            <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-12 text-white sm:px-12">
              <div aria-hidden className="absolute -top-16 -right-16 size-64 rounded-full bg-brand/40 blur-2xl" />
              <div aria-hidden className="absolute -bottom-20 left-10 size-56 rounded-full bg-go/30 blur-2xl" />
              <div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr_auto]">
                <span className="flex size-16 items-center justify-center rounded-2xl bg-go-bright text-ink">
                  <IconChat className="size-9" />
                </span>
                <div>
                  <h2 id="assistent-titel" className="font-display text-3xl font-extrabold tracking-tight text-balance">
                    Fragen? Unser digitaler Assistent hilft auch abends.
                  </h2>
                  <p className="mt-3 max-w-xl text-lg text-slate-300">
                    Preise, Theoriezeiten, Unterlagen – Antworten rund um die Uhr, auch wenn das Büro geschlossen ist.
                  </p>
                </div>
                <a
                  href={fahrschule.assistentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 font-bold text-ink hover:bg-go-soft"
                >
                  Assistent testen <IconExternal className="size-5" />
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
