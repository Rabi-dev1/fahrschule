import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";

// next/font hostet die Schriften beim Build selbst – keine Anfrage an Google im Browser.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const inter = Inter({
  variable: "--font-inter",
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
  themeColor: "#0b1220",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={`${archivo.variable} ${inter.variable} antialiased`}>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
