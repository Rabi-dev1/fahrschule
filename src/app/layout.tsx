import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";

// next/font hostet die Schriften beim Build selbst – keine Anfrage an Google im Browser.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Fahrschule Mustermann – Demo-Website von Teutopilot",
    template: "%s – Fahrschule Mustermann (Demo)",
  },
  description:
    "Beispiel-Website einer fiktiven Fahrschule in Bielefeld. Ein Demo-Projekt von Teutopilot – kein echter Betrieb.",
  // Fiktiver Betrieb: nicht in Suchmaschinen aufnehmen.
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export const viewport: Viewport = {
  themeColor: "#1747d1",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={`${bricolage.variable} ${figtree.variable} antialiased`}>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
