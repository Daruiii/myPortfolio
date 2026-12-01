import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { LanguageProvider } from "@/app/_context/LanguageContext";

const PlusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-geist-sans",
});

const JetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://davidmgr.fr"),
  title: "David Meguira · Ingénieur Full-Stack, Front-End & Produit",
  description:
    "Portfolio et réalisations de David Meguira, développeur Front-End chez Lydia Solutions (Lydia / Sumeria) et co-créateur de MathsManager (14 000+ exercices). React 19, TypeScript, Next.js, Laravel.",
  keywords: [
    "David Meguira",
    "ingénieur full stack",
    "développeur front-end",
    "React",
    "TypeScript",
    "Next.js",
    "Laravel",
    "MathsManager",
    "Lydia Solutions",
    "Sumeria",
  ],
  authors: [{ name: "David Meguira", url: "https://davidmgr.fr" }],
  alternates: {
    canonical: "https://davidmgr.fr",
  },
  openGraph: {
    title: "David Meguira · Ingénieur Full-Stack, Front-End & Produit",
    description:
      "Interfaces bancaires chez Lydia / Sumeria et produits complets en production (MathsManager, MatchDay, HESTIA).",
    url: "https://davidmgr.fr",
    siteName: "David Meguira",
    type: "website",
    locale: "fr_FR",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full">
      <body
        className={cn(
          PlusJakarta.variable,
          JetBrainsMono.variable,
          "font-sans min-h-full bg-background text-foreground"
        )}
      >
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
