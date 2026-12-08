// Alle Daten der FIKTIVEN Fahrschule an einer Stelle.
// Für eine echte Fahrschule nur diese Datei (plus Impressum/Datenschutz) anpassen.

export const fahrschule = {
  name: "Fahrschule Mustermann",
  strasse: "Musterstraße 1",
  plzOrt: "33602 Bielefeld",
  telefonAnzeige: "0521 000000",
  telefonLink: "tel:+49521000000",
  // Platzhalter: In der echten Version hier die WhatsApp-Business-Nummer
  // im internationalen Format ohne + eintragen, z. B. "49521123456".
  whatsappNummer: "",
  assistentUrl: "https://teutopilot.de/demo/beispiel-fahrschule",
  teutopilotUrl: "https://teutopilot.de",
  // Optional: eigenes Hero-Video (MP4 in /public ablegen, z. B. "/hero.mp4").
  // Leer = selbst gezeichnete Nachtfahrt-Animation.
  heroVideo: "",
} as const;

export const buerozeiten = [
  { tage: "Mo – Do", zeit: "16:00 – 19:00 Uhr" },
  { tage: "Fr", zeit: "10:00 – 12:00 Uhr" },
] as const;

export const theoriezeiten = [
  { tag: "Montag", zeit: "18:00 – 19:30 Uhr" },
  { tag: "Mittwoch", zeit: "18:00 – 19:30 Uhr" },
] as const;

export const unterlagen = [
  "Personalausweis oder Reisepass",
  "Sehtest",
  "Erste-Hilfe-Bescheinigung",
  "Passfoto",
] as const;

export type KlassenIcon = "auto" | "motorrad" | "anhaenger" | "auffrischung";

export const klassen: {
  id: string;
  kuerzel: string;
  titel: string;
  text: string;
  icon: KlassenIcon;
  tag?: string;
}[] = [
  {
    id: "B",
    kuerzel: "B",
    titel: "Pkw",
    text: "Der klassische Autoführerschein – auf Wunsch auch als Begleitetes Fahren ab 17.",
    icon: "auto",
    tag: "Auch ab 17",
  },
  {
    id: "A",
    kuerzel: "A1 · A2 · A",
    titel: "Motorrad",
    text: "Vom Leichtkraftrad bis zur offenen Klasse – wir bilden dich passend zu deinem Alter und Ziel aus.",
    icon: "motorrad",
  },
  {
    id: "BE",
    kuerzel: "BE",
    titel: "Anhänger",
    text: "Für Wohnwagen, Pferdeanhänger oder Transportanhänger hinter dem Pkw.",
    icon: "anhaenger",
  },
  {
    id: "Auffrischung",
    kuerzel: "Wieder sicher fahren",
    titel: "Auffrischungs­stunden",
    text: "Lange nicht gefahren? In entspannten Einzelstunden kommst du wieder sicher in den Verkehr.",
    icon: "auffrischung",
  },
];

export const preise = [
  { leistung: "Grundbetrag Klasse B", hinweis: "Anmeldung & Theorieunterricht", preis: "ab ca. 400 €" },
  { leistung: "Fahrstunde", hinweis: "45 Minuten", preis: "ca. 60 €" },
  { leistung: "Sonderfahrten", hinweis: "Überland, Autobahn, Nacht", preis: "ca. 70 €" },
  { leistung: "Praktische Prüfung", hinweis: "Vorstellung zur Prüfung", preis: "ca. 190 €" },
] as const;

export const ablauf = [
  {
    titel: "Anmeldung",
    text: "Online-Anfrage schicken oder im Büro vorbeikommen. Mitbringen: Ausweis, Sehtest, Erste-Hilfe-Bescheinigung und Passfoto.",
  },
  {
    titel: "Theorie",
    text: "Unterricht montags und mittwochs von 18:00 bis 19:30 Uhr – du kannst jederzeit einsteigen.",
  },
  {
    titel: "Fahrstunden",
    text: "Übungsfahrten in deinem Tempo, dazu die vorgeschriebenen Sonderfahrten über Land, auf der Autobahn und bei Nacht.",
  },
  {
    titel: "Prüfung",
    text: "Wenn du sicher fährst, melden wir dich zur praktischen Prüfung an – und dann geht's los.",
  },
] as const;

// Die erste Antwort-Aussage steht immer direkt im ersten Satz.
export const faq = [
  {
    frage: "Was kostet der Führerschein Klasse B?",
    antwort:
      "Die Gesamtkosten hängen vor allem davon ab, wie viele Fahrstunden du brauchst. Als unverbindliche Richtwerte gelten: Grundbetrag ab ca. 400 €, Fahrstunde (45 Min.) ca. 60 €, Sonderfahrten ca. 70 € und die praktische Prüfung ca. 190 €. Hinzu kommen die Gebühren der Prüforganisation und der Fahrerlaubnisbehörde.",
  },
  {
    frage: "Wann kann ich mit dem Theorieunterricht anfangen?",
    antwort:
      "Du kannst jederzeit einsteigen. Der Theorieunterricht findet montags und mittwochs von 18:00 bis 19:30 Uhr statt, die Themen wiederholen sich fortlaufend.",
  },
  {
    frage: "Welche Unterlagen brauche ich für die Anmeldung?",
    antwort:
      "Du brauchst deinen Ausweis, einen Sehtest, eine Erste-Hilfe-Bescheinigung und ein Passfoto. Bring die Unterlagen einfach zu den Bürozeiten mit, dann erledigen wir den Rest gemeinsam.",
  },
  {
    frage: "Ab wann darf ich mit Begleitetem Fahren starten?",
    antwort:
      "Mit Begleitung fahren darfst du ab 17 Jahren. Mit der Ausbildung kannst du in der Regel schon vorher beginnen – sprich uns an, dann planen wir den passenden Startzeitpunkt.",
  },
  {
    frage: "Wie viele Fahrstunden brauche ich?",
    antwort:
      "Das ist ganz individuell und hängt von deiner Erfahrung und Übung ab. Fest vorgeschrieben sind nur die Sonderfahrten über Land, auf der Autobahn und bei Dunkelheit; den Rest stimmen wir mit dir ab.",
  },
  {
    frage: "Ich habe meinen Führerschein schon, bin aber lange nicht gefahren – was nun?",
    antwort:
      "Buch einfach ein paar Auffrischungsstunden. Wir fahren in deinem Tempo, frischen Regeln auf und üben genau die Situationen, die dir Sorgen machen.",
  },
] as const;
