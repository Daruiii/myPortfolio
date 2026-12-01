"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/app/_context/LanguageContext";
import { PORTFOLIO_DATA } from "@/app/_data/portfolio";
import { CommandMenu } from "@/app/_components/CommandMenu";

const SECTION_IDS = ["hero", "projects", "experience", "skills"] as const;

export const Header = () => {
  const { locale, setLocale } = useLanguage();
  const t = PORTFOLIO_DATA[locale];
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [cmdOpenSignal, setCmdOpenSignal] = useState(0);

  const resetSignal = useCallback(() => setCmdOpenSignal(0), []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { id: "hero", label: locale === "fr" ? "Profil" : "Profile", href: "#hero" },
    { id: "projects", label: t.nav.projects, href: "#projects" },
    { id: "experience", label: t.nav.experience, href: "#experience" },
    { id: "skills", label: locale === "fr" ? "Stack" : "Stack", href: "#skills" },
  ];

  return (
    <>
      <header className="sticky top-0 z-30 bg-card/90 backdrop-blur-md border-b border-border">
        <div className="spine px-4 sm:px-6 py-3 flex items-center justify-between gap-2 sm:gap-3">
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 sm:gap-2 font-mono text-xs font-medium text-foreground shrink-0"
          >
            <span
              className="size-2 rounded-full bg-[hsl(var(--accent))] shrink-0"
              aria-hidden="true"
            />
            <span className="sm:hidden">DM</span>
            <span className="hidden sm:inline">davidmgr.fr</span>
          </a>

          <nav
            aria-label={locale === "fr" ? "Navigation principale" : "Primary navigation"}
            className="flex items-center gap-2.5 sm:gap-5 overflow-x-auto"
          >
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "text-xs transition-colors whitespace-nowrap py-1",
                    isActive
                      ? "text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
            <Link
              href="/cv"
              className="text-xs text-muted-foreground hover:text-foreground font-medium transition-colors whitespace-nowrap py-1"
            >
              {t.nav.cv}
            </Link>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCmdOpenSignal((n) => n + 1)}
              aria-label={
                locale === "fr" ? "Ouvrir l’accès rapide (⌘K)" : "Open quick jump (⌘K)"
              }
              className="hidden sm:inline-flex items-center gap-1 rounded border border-border bg-muted px-2 py-1 font-mono text-xs text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors"
            >
              <span>⌘K</span>
            </button>

            <div
              className="inline-flex items-center rounded border border-border bg-muted p-0.5"
              role="group"
              aria-label="Language selector"
            >
              <button
                type="button"
                onClick={() => setLocale("fr")}
                aria-pressed={locale === "fr"}
                className={cn(
                  "px-2 py-0.5 text-xs font-mono rounded-sm transition-colors",
                  locale === "fr"
                    ? "bg-popover text-foreground font-medium shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                className={cn(
                  "px-2 py-0.5 text-xs font-mono rounded-sm transition-colors",
                  locale === "en"
                    ? "bg-popover text-foreground font-medium shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      <CommandMenu openSignal={cmdOpenSignal} onResetSignal={resetSignal} />
    </>
  );
};
