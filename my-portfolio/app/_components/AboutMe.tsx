"use client";

import { useRef, useState } from "react";
import { FaChevronRight } from "react-icons/fa";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { Section } from "@/app/_components/Section";
import { EngineeringStage } from "@/app/_components/EngineeringStage";
import { useLanguage } from "@/app/_context/LanguageContext";
import { PORTFOLIO_DATA } from "@/app/_data/portfolio";
import { cn } from "@/lib/utils";

export const AboutMe = () => {
  const { locale } = useLanguage();
  const t = PORTFOLIO_DATA[locale];
  const shouldReduceMotion = useReducedMotion();
  const [activePillarIndex, setActivePillarIndex] = useState(0);

  const cardRef = useRef<HTMLDivElement>(null);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const rotateX = useSpring(rotateXRaw, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 220, damping: 24 });
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.07), transparent 70%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateXRaw.set((0.5 - py) * 9);
    rotateYRaw.set((px - 0.5) * 9);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handlePointerLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  const activePillar = t.engineeringPillars[activePillarIndex];

  return (
    <Section className="flex flex-col items-start space-y-5">
      <div className="space-y-1">
        <h2 className="font-caption font-bold text-3xl sm:text-4xl text-primary">
          {t.sections.engineeringTitle}
        </h2>
        <p className="text-sm text-muted-foreground max-w-2xl">
          {t.sections.engineeringSubtitle}
        </p>
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-[0.82fr_1.38fr] gap-5 items-start">
        {/* Left Rail: 4 Crisp Selectors without text bloat */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2"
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
                  "text-left rounded-xl border px-4 py-3 transition-all flex items-center justify-between gap-3",
                  isSelected
                    ? "border-primary bg-card shadow-sm"
                    : "border-border bg-card/45 hover:bg-card/80 hover:border-border"
                )}
              >
                <div className="min-w-0">
                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums block">
                    0{idx + 1} · {pillar.tag}
                  </span>
                  <h3
                    className={cn(
                      "text-sm font-semibold leading-snug mt-0.5",
                      isSelected ? "text-primary" : "text-foreground"
                    )}
                  >
                    {pillar.title}
                  </h3>
                </div>
                <span
                  className={cn(
                    "size-2 rounded-full shrink-0 transition-colors",
                    isSelected ? "bg-emerald-400" : "bg-border"
                  )}
                />
              </button>
            );
          })}
        </div>

        {/* Right Stage: 3D Perspective Interactive Workbench */}
        <div style={{ perspective: "1200px" }} className="w-full">
          <motion.div
            ref={cardRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={
              shouldReduceMotion
                ? undefined
                : {
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                  }
            }
            className="relative rounded-xl border border-primary/30 bg-popover/90 p-5 shadow-lg overflow-hidden space-y-4"
          >
            {!shouldReduceMotion && (
              <motion.div
                aria-hidden="true"
                style={{ background: spotlight }}
                className="pointer-events-none absolute inset-0"
              />
            )}

            <div className="relative z-10 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-border/80">
                <div>
                  <span className="font-mono text-[11px] text-emerald-400 block">
                    0{activePillarIndex + 1} · {activePillar.tag}
                  </span>
                  <h3 className="font-caption font-bold text-lg sm:text-xl text-primary">
                    {activePillar.title}
                  </h3>
                </div>
                <span className="rounded-md bg-card border border-border px-2.5 py-1 font-mono text-[10.5px] text-muted-foreground">
                  {locale === "fr" ? "Interactif · 3D" : "Interactive · 3D"}
                </span>
              </div>

              <EngineeringStage activeIndex={activePillarIndex} locale={locale} />
            </div>

            <div className="relative z-10 pt-2 border-t border-border/70 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[11px] text-primary/85">{activePillar.proof}</p>
              <details className="group text-xs w-full">
                <summary className="list-none cursor-pointer inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground hover:text-primary transition-colors [&::-webkit-details-marker]:hidden">
                  <FaChevronRight
                    size={9}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-open:rotate-90 text-primary/80"
                  />
                  <span>
                    {locale === "fr" ? "Voir les 3 règles détaillées" : "Read all 3 rules"}
                  </span>
                </summary>
                <ul className="mt-2 space-y-1 text-xs text-foreground/85 list-disc pl-4">
                  {activePillar.rules.map((rule, idx) => (
                    <li key={idx}>{rule}</li>
                  ))}
                </ul>
              </details>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};
