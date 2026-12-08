# Fahrschule Mustermann – Demo-Website (Teutopilot)

Beispiel-Website für eine **fiktive** Fahrschule in Bielefeld. Dient als Muster für Fahrschulen in OWL und als Beispielprojekt auf teutopilot.de.

- Next.js 16 (App Router), Tailwind CSS 4, TypeScript
- Komplett statisch, `noindex` (Meta-Tag + `X-Robots-Tag`-Header), keine Sitemap
- Keine Cookies, kein Tracking, keine Google-Maps-Einbindung, Schriften lokal über `next/font`
- Alle Grafiken sind eigene SVGs; der bewegte Hero-Hintergrund ist eine selbst gezeichnete Canvas-Animation (`src/components/HeroBackground.tsx`). Optional echtes Video: MP4 nach `public/` legen und `heroVideo` in `src/lib/data.ts` setzen (Lizenz im Footer nennen)

## Entwicklung

```bash
npm install
npm run dev -- --port 3010
npx next build
```

## Für eine echte Fahrschule anpassen

1. `src/lib/data.ts` – Name, Adresse, Telefon, WhatsApp-Nummer, Zeiten, Preise, FAQ
2. `src/app/impressum` und `src/app/datenschutz` – echte Rechtstexte
3. `src/components/Anmeldeformular.tsx` – Formular an E-Mail/Backend anbinden
4. `src/components/SiteChrome.tsx` – Demo-Leiste entfernen
5. `src/app/layout.tsx` + `next.config.ts` – `noindex` entfernen, JSON-LD aus dem Kommentar in `src/app/page.tsx` aktivieren
