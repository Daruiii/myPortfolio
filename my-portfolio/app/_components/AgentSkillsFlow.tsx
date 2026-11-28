"use client";

import { useEffect, useState } from "react";
import { FaPause, FaPlay } from "react-icons/fa";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/app/_context/LanguageContext";
import { cn } from "@/lib/utils";

interface Scenario {
  id: string;
  tabLabel: { fr: string; en: string };
  activeAgent: "claude" | "codex" | "gemini";
  workspacePath: string;
  contextName: { fr: string; en: string };
  skills: string[];
  memoryNode: {
    kind: string;
    detail: { fr: string; en: string };
  };
  wikiNode: string;
  gate: { fr: string; en: string };
}

const SCENARIOS: Scenario[] = [
  {
    id: "fintech",
    tabLabel: { fr: "Fintech", en: "Fintech" },
    activeAgent: "codex",
    workspacePath: "~/Workspace/repos/front-*",
    contextName: { fr: "Runtime pro isolé", en: "Isolated work runtime" },
    skills: ["lydia-start-ticket", "lydia-frontend-code-review", "lydia-before-commit"],
    memoryNode: {
      kind: "experience-log",
      detail: {
        fr: "Séparation client HTTP global vs scopé utilisateur (confirmed)",
        en: "Global vs. user-scoped HTTP client isolation (confirmed)",
      },
    },
    wikiNode: "TECHNICAL_PATTERNS.md · REPOS.md",
    gate: {
      fr: "0 warning TS/ESLint · diff 3–5 lignes validé",
      en: "0 TS/ESLint warning · 3–5 line diff approved",
    },
  },
  {
    id: "mathsmanager",
    tabLabel: { fr: "MathsManager", en: "MathsManager" },
    activeAgent: "claude",
    workspacePath: "~/Perso/repos/maths-manager",
    contextName: { fr: "Produit EdTech", en: "EdTech SaaS" },
    skills: ["mathsmanager-react-ui", "anti-vibecode", "self-attack", "mathsmanager-release"],
    memoryNode: {
      kind: "experience-log",
      detail: {
        fr: "60 bugs indexés · observed → tested → confirmed",
        en: "60 indexed bugs · observed → tested → confirmed",
      },
    },
    wikiNode: "REACT_RULES.md · DOC_INVENTORY.md",
    gate: {
      fr: "styleRatchet + ui:check Playwright · hash préprod",
      en: "styleRatchet + Playwright ui:check · preprod hash",
    },
  },
  {
    id: "video",
    tabLabel: { fr: "Vidéo", en: "Video" },
    activeAgent: "claude",
    workspacePath: "~/Perso/repos/david-video-motor",
    contextName: { fr: "Studio Remotion", en: "Remotion Studio" },
    skills: ["video-motion-lab", "motion-art-direction"],
    memoryNode: {
      kind: "boxes.json + stills",
      detail: {
        fr: "Coordonnées UI Playwright → planche d’images clés",
        en: "Playwright UI bounds → keyframe contact sheet",
      },
    },
    wikiNode: "guide-video.md · SOURCES.md",
    gate: {
      fr: "Revue planche avant rendu · 0 dépense sans plafond",
      en: "Contact-sheet review first · 0 uncapped spend",
    },
  },
  {
    id: "audit",
    tabLabel: { fr: "Docs", en: "Docs" },
    activeAgent: "gemini",
    workspacePath: "multi-repo",
    contextName: { fr: "Gouvernance documentaire", en: "Doc governance" },
    skills: ["doc-audit", "grill-me", "research-deep-dive"],
    memoryNode: {
      kind: "source-of-truth",
      detail: {
        fr: "Classe : règle active · référence · archive · doublon",
        en: "Classifies: active rule · reference · archive · duplicate",
      },
    },
    wikiNode: "OPERATING_MODEL.md · PLUGINS.md",
    gate: {
      fr: "Router sans dupliquer · aucun secret hors contexte",
      en: "Route, never duplicate · zero cross-context leak",
    },
  },
];

function ClaudeGlyph() {
  return (
    <svg viewBox="0 0 512 510" className="size-4 shrink-0" aria-hidden="true">
      <rect width="512" height="510" rx="115" fill="#D77655" />
      <path
        fill="#FCF2EE"
        d="M142.3 316.6l73.7-41.3 1.2-3.6-1.2-2-3.6 0-54.4-1.9-71.9-3.4-8.9-1.9-8.3-11 .9-5.5 7.5-5 34.4 2.5 61.3 4 38.2 4h6.1l.9-2.5-3.7-3-76.6-51.3-32.1-22.8-5.7-7.2-2.5-15.7 10.2-11.3 17.3 1.9 43.7 33.7 44.5 33.3 2.6-2.8-2.6-4.3-43.7-77-10-16.1-2.7-9.7c-.9-4-1.6-7.3-1.6-11.4l11.7-15.8 6.4-2.1 15.5 2.1 6.5 5.7 25.3 56.9 31.4 61.3 5.2 17 2.4 0v-2.3l5.7-59.3 4.8-53.9 5.9-14.2 11.7-7.7 9.1 4.3 7.5 10.7-1 6.9-13.2 74.2-5.7 30.3h3.3l3.8-3.8 41.1-52.6 24.6-26.9 8.5-6.7h16.1l11.9 17.6-5.3 18.2-30.3 38.8-32 47.8 1.1 1.7 2.9-.3 68.6-13.8 28.7-4.9 13 6.1 1.4 6.2-5.1 12.6-66.7 14.8-53.6 12.7.1 1.4 34.5 2.8h25.3l47.1 3.5 12.3 8.1 7.4 10-1.2 7.6-19 9.7-25.6-6.1-80.2-19.3h-2.8v1.7l87.5 81.3 2 9-5 7.1-5.3-.8-77.7-62.8h-2v2.7l43.5 65.1 1.9 16.9-2.7 5.5-9.5 3.3-10.4-1.9-61.3-94.2-2.2 1.2-10.5 113.3-4.9 5.8-11.4 4.3-9.5-7.2-5-11.7 16-77 7.1-39.5-2.3-.4-83.3 105.5-6.4 2.6-11.2-5.8 1-10.3 6.2-9.2 74.2-93.7-.1-2.5h-.9l-99 64.3-17.6 2.3-7.6-7.1.9-11.7 3.6-3.8 29.7-20.5z"
      />
    </svg>
  );
}

function CodexGlyph() {
  return (
    <svg viewBox="0 0 512 510" className="size-4 shrink-0" aria-hidden="true">
      <rect width="512" height="510" rx="115" fill="#F4F4F5" />
      <path
        fill="#18181B"
        d="M412 221.8a90.8 90.8 0 00-7.8-74.5c-16.4-28.5-46.7-46.1-79.6-46.1-6.5 0-12.9.7-19.3 2a90.8 90.8 0 00-67.9-30.5h-.8c-39.8 0-75.1 25.7-87.3 63.6-25.6 5.2-47.7 21.3-60.7 44a91.8 91.8 0 0011.3 107.6 90.8 90.8 0 007.8 74.5c16.4 28.5 46.7 46.1 79.6 46.1 6.5 0 12.9-.7 19.3-2a90.8 90.8 0 0067.9 30.5h.8c39.8 0 75.1-25.7 87.4-63.6 25.6-5.2 47.7-21.3 60.7-44a91.8 91.8 0 00-11.3-107.6zm-136.9 191.4c-16 0-31.5-5.6-43.7-15.8l2.2-1.2 72.5-41.9a11.8 11.8 0 006-10.3V241.7l30.7 17.7c.3.2.5.5.6.8v84.7c0 37.7-30.6 68.2-68.3 68.3zM128.4 350.5a68.1 68.1 0 01-8.1-45.7l2.2 1.3 72.5 41.9a11.8 11.8 0 0011.9 0l88.6-51.1v35.4l-.4.9-73.3 42.3a68.4 68.4 0 01-93.4-25zm-19.1-158.4a68 68 0 0135.5-29.9v86.3a11.8 11.8 0 006 10.2l88.6 51.1-30.7 17.7-1 .1-73.3-42.4a68.4 68.4 0 01-25.1-93.1zm251.9 58.6l-88.6-51.1 30.7-17.7 1-.1 73.3 42.3a68.4 68.4 0 01-10.5 123.2v-86.4c0-4.2-2.3-8.1-5.9-10.2zm30.5-45.9l-2.2-1.3-72.5-41.9a11.8 11.8 0 00-11.9 0l-88.6 51.1V119l.4-.9 73.3-42.3a68.3 68.3 0 01101.5 69.9zm-191.8 63.1l-30.7-17.7-.6-.8v-84.7c0-37.7 30.6-68.2 68.3-68.2 16 0 31.5 5.6 43.7 15.8l-2.2 1.2-72.5 41.9a11.8 11.8 0 00-6 10.3v102.2zm16.7-35.9l39.4-22.8 39.4 22.8v45.6l-39.4 22.8-39.4-22.8V232z"
      />
    </svg>
  );
}

function GeminiGlyph() {
  return (
    <svg viewBox="0 0 64 64" className="size-4 shrink-0" aria-hidden="true">
      <defs>
        <linearGradient id="gemini-star" x1="12" y1="12" x2="52" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#A78BFA" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="#131826" stroke="#2D3748" strokeWidth="2" />
      <path
        d="M32 10C32.8 22.2 41.8 31.2 54 32C41.8 32.8 32.8 41.8 32 54C31.2 41.8 22.2 32.8 10 32C22.2 31.2 31.2 22.2 32 10Z"
        fill="url(#gemini-star)"
      />
    </svg>
  );
}

export function AgentSkillsFlow() {
  const { locale } = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || shouldReduceMotion) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SCENARIOS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused, shouldReduceMotion]);

  const current = SCENARIOS[activeIndex];

  const agents: { id: Scenario["activeAgent"]; name: string; icon: React.ReactNode; x: number }[] =
    [
      { id: "claude", name: "Claude", icon: <ClaudeGlyph />, x: 60 },
      { id: "codex", name: "Codex", icon: <CodexGlyph />, x: 180 },
      { id: "gemini", name: "Gemini", icon: <GeminiGlyph />, x: 300 },
    ];

  return (
    <div className="w-full rounded-lg border border-border bg-popover/85 p-3.5 text-left shadow-sm select-none">
      {/* Compact single-line human prompt */}
      <p className="text-[11.5px] text-muted-foreground mb-2 leading-snug">
        {locale === "fr"
          ? "Choisis un contexte : le routeur charge ses skills, son wiki et sa mémoire."
          : "Pick a context: the router loads only its skills, wiki, and bug memory."}
      </p>

      {/* Single-row Scenario Tabs + compact icon Pause/Play */}
      <div className="flex items-center justify-between gap-1 pb-2.5 border-b border-border/80">
        <div
          className="flex items-center gap-1 overflow-x-auto max-w-full"
          role="tablist"
          aria-label="Agent routing scenarios"
        >
          {SCENARIOS.map((sc, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={sc.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveIndex(idx);
                  setPaused(true);
                }}
                className={cn(
                  "shrink-0 px-2.5 py-1 rounded text-[11px] font-medium transition-colors min-h-[28px]",
                  isSelected
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-foreground hover:bg-accent/50"
                )}
              >
                {sc.tabLabel[locale]}
              </button>
            );
          })}
        </div>

        {!shouldReduceMotion && (
          <button
            type="button"
            aria-label={
              paused
                ? locale === "fr"
                  ? "Relancer l’animation"
                  : "Resume rotation"
                : locale === "fr"
                  ? "Mettre en pause"
                  : "Pause rotation"
            }
            title={paused ? "Play" : "Pause"}
            onClick={() => setPaused((p) => !p)}
            className="shrink-0 inline-flex items-center justify-center size-7 rounded bg-card border border-border text-muted-foreground hover:text-primary hover:bg-accent/40 transition-colors"
          >
            {paused ? <FaPlay size={9} /> : <FaPause size={9} />}
          </button>
        )}
      </div>

      {/* Row 1: Symlinked Coding Agents */}
      <div className="mt-2.5 grid grid-cols-3 gap-2">
        {agents.map((agent) => {
          const isActive = agent.id === current.activeAgent;
          return (
            <div
              key={agent.id}
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-md border px-2 py-1.5 text-xs transition-colors",
                isActive
                  ? "border-primary bg-card text-primary font-semibold"
                  : "border-border/60 bg-card/40 text-muted-foreground"
              )}
            >
              {agent.icon}
              <span>{agent.name}</span>
              {isActive && <span className="size-1.5 rounded-full bg-emerald-400 shrink-0" />}
            </div>
          );
        })}
      </div>

      {/* Row 2: Top-to-Bottom Animated SVG Routing Tree */}
      <div className="w-full flex justify-center my-0.5">
        <svg viewBox="0 0 360 76" className="w-full h-[68px]" aria-hidden="true">
          {agents.map((agent) => {
            const isActive = agent.id === current.activeAgent;
            const d = `M ${agent.x} 2 C ${agent.x} 22, 180 14, 180 28`;
            return (
              <g key={agent.id}>
                <path
                  d={d}
                  fill="none"
                  stroke="currentColor"
                  className={isActive ? "text-primary/85" : "text-border"}
                  strokeWidth={isActive ? 1.8 : 1.1}
                />
                {isActive && !shouldReduceMotion && (
                  <motion.circle
                    key={`${current.id}-in`}
                    r="3.2"
                    className="fill-emerald-400"
                    initial={{ cx: agent.x, cy: 2, opacity: 0 }}
                    animate={{ cx: 180, cy: 28, opacity: [0, 1, 1] }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                  />
                )}
              </g>
            );
          })}

          {[72, 180, 288].map((targetX, idx) => {
            const d = `M 180 50 C 180 62, ${targetX} 58, ${targetX} 74`;
            return (
              <g key={targetX}>
                <path
                  d={d}
                  fill="none"
                  stroke="currentColor"
                  className="text-primary/65"
                  strokeWidth="1.5"
                />
                {!shouldReduceMotion && (
                  <motion.circle
                    key={`${current.id}-out-${idx}`}
                    r="2.6"
                    className="fill-primary"
                    initial={{ cx: 180, cy: 50, opacity: 0 }}
                    animate={{ cx: targetX, cy: 74, opacity: [0, 1, 1] }}
                    transition={{
                      duration: 0.45,
                      delay: 0.35 + idx * 0.07,
                      ease: "easeOut",
                    }}
                  />
                )}
              </g>
            );
          })}

          <rect
            x="122"
            y="26"
            width="116"
            height="24"
            rx="6"
            className="fill-card stroke-primary"
            strokeWidth="1.5"
          />
          <text
            x="180"
            y="41.5"
            textAnchor="middle"
            className="fill-primary font-mono text-[10px] font-semibold"
          >
            agent-router
          </text>
        </svg>
      </div>

      {/* Row 3: Routed Context, Skills, Episodic Memory & Living Wiki */}
      <motion.div
        key={current.id}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="space-y-2"
      >
        <div className="flex items-center justify-between gap-2 rounded-md border border-border bg-card px-3 py-1.5 text-xs">
          <span className="font-semibold text-primary">{current.contextName[locale]}</span>
          <span className="font-mono text-[11px] text-muted-foreground">
            {current.workspacePath}
          </span>
        </div>

        <div className="rounded-md border border-border bg-card px-3 py-2">
          <p className="text-[11px] font-mono text-muted-foreground mb-1.5">
            {locale === "fr" ? "1. Workflows chargés" : "1. Loaded workflows"}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {current.skills.map((skill) => (
              <span
                key={skill}
                className="rounded bg-accent/40 px-2 py-0.5 font-mono text-[11px] text-primary"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div className="rounded-md border border-border bg-card px-3 py-2 space-y-0.5">
            <span className="font-mono text-[11px] text-emerald-400 block">
              2. {current.memoryNode.kind}
            </span>
            <p className="text-[11px] text-foreground leading-snug">
              {current.memoryNode.detail[locale]}
            </p>
          </div>

          <div className="rounded-md border border-border bg-card px-3 py-2 space-y-0.5">
            <span className="font-mono text-[11px] text-muted-foreground block">
              {locale === "fr" ? "3. Wiki technique" : "3. Technical wiki"}
            </span>
            <p className="font-mono text-[11px] text-primary leading-snug">
              {current.wikiNode}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Human Gate Footer */}
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-md border border-border/80 bg-card/60 px-3 py-1.5 text-[11px]">
        <span className="font-mono text-muted-foreground">
          {locale === "fr" ? "Garde-fou humain :" : "Human gate:"}
        </span>
        <span className="font-mono text-primary">{current.gate[locale]}</span>
      </div>
    </div>
  );
}
