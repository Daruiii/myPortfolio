import type { Metadata } from "next";
import { Anek_Telugu } from "next/font/google";
import "./globals.css";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { cn } from "@/lib/utils";
import { LanguageProvider } from "@/app/_context/LanguageContext";

const AnekTelugu = Anek_Telugu({
  subsets: ["latin"],
  variable: "--font-caption",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://davidmgr.fr"),
  title: "David Meguira · Ingénieur Full-Stack, Front-End & Produit",
  description:
    "Portfolio et réalisations de David Meguira, développeur Front-End chez Lydia Solutions (Lydia / Sumeria) et créateur de MathsManager. React 19, TypeScript, Next.js, Laravel.",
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
      "Produits web en production, interfaces bancaires chez Lydia / Sumeria et ingénierie full-stack (MathsManager, MatchDay, HESTIA).",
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
          GeistSans.variable,
          GeistMono.variable,
          AnekTelugu.variable,
          "font-sans min-h-full bg-background text-foreground"
        )}
      >
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
