"use client";

import { useState } from "react";
import { EngineeringStage } from "@/app/_components/EngineeringStage";
import { ChevronDownStrokeIcon } from "@/app/_components/StrokeIcons";
import { useLanguage } from "@/app/_context/LanguageContext";
import { PORTFOLIO_DATA } from "@/app/_data/portfolio";
import { cn } from "@/lib/utils";

export const AboutMe = () => {
  const { locale } = useLanguage();
  const t = PORTFOLIO_DATA[locale];
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const activePillar = t.engineeringPillars[activePillarIndex];

  return (
    <div id="engineering" className="rule-row scroll-mt-16">
      <section className="spine" aria-labelledby="engineering-heading">
        <div className="px-4 sm:px-6 py-4 border-b border-border flex items-baseline justify-between gap-3">
          <h2
            id="engineering-heading"
            className="text-lg font-semibold tracking-tight text-foreground"
          >
            {t.sections.engineeringTitle}
          </h2>
          <span className="font-mono text-xs text-muted-foreground">
            ESLint 0 warning · styleRatchet CI
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[248px_1fr] divide-y md:divide-y-0 md:divide-x divide-border">
          {/* Left Selector Rail */}
          <div
            className="divide-y divide-border/70"
            role="tablist"
            aria-label={t.sections.engineeringTitle}
          >
            {t.engineeringPillars.map((pillar, idx) => {
              const isSelected = idx === activePillarIndex;
              return (
                <button
                  key={pillar.title}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePillarIndex(idx)}
                  className={cn(
                    "w-full text-left px-4 sm:px-5 py-3.5 transition-colors flex items-center justify-between gap-2",
                    isSelected
                      ? "bg-popover shadow-[inset_3px_0_0_hsl(var(--accent))]"
                      : "hover:bg-muted/60"
                  )}
                >
                  <div className="min-w-0">
                    <span
                      className={cn(
                        "font-mono text-[11px] block",
                        isSelected ? "text-[hsl(var(--accent))]" : "text-muted-foreground"
                      )}
                    >
                      0{idx + 1} · {pillar.tag}
                    </span>
                    <span
                      className={cn(
                        "text-xs leading-snug block mt-0.5",
                        isSelected ? "font-semibold text-foreground" : "text-muted-foreground"
                      )}
                    >
                      {pillar.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Interactive Engineering Stage */}
          <div className="p-4 sm:p-6 space-y-3 bg-popover">
            <EngineeringStage activeIndex={activePillarIndex} locale={locale} />

            <div className="pt-2 border-t border-border/70 space-y-2">
              <p className="font-mono text-xs text-muted-foreground">{activePillar.proof}</p>

              <details className="group text-xs">
                <summary className="list-none cursor-pointer inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors [&::-webkit-details-marker]:hidden">
                  <ChevronDownStrokeIcon className="size-3.5 transition-transform duration-200 group-open:rotate-180 shrink-0" />
                  <span>
                    {locale === "fr" ? "Voir les 3 règles détaillées" : "Read all 3 rules"}
                  </span>
                </summary>
                <ul className="mt-2 space-y-1 text-xs text-muted-foreground list-disc pl-4 leading-relaxed">
                  {activePillar.rules.map((rule, idx) => (
                    <li key={idx}>{rule}</li>
                  ))}
                </ul>
              </details>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
