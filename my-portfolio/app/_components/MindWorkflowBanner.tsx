"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/app/_context/LanguageContext";
import { OPEN_PROJECT_EVENT } from "@/app/_components/CommandMenu";
import { cn } from "@/lib/utils";

interface WorkflowContextItem {
  id: string;
  pill: { fr: string; en: string };
  agentLine: { fr: string; en: string };
  loadedLine: { fr: string; en: string };
  gateLine: { fr: string; en: string };
  y: number;
}

const WORKFLOW_CONTEXTS: WorkflowContextItem[] = [
  {
    id: "bug",
    pill: { fr: "Reprendre un bug", en: "Revisit a bug" },
    agentLine: { fr: "Un bug revient sur MathsManager", en: "A bug comes back in MathsManager" },
    loadedLine: { fr: "Règles du projet et journal des bugs", en: "Project rules and past bug reports" },
    gateLine: { fr: "Je sais quoi vérifier en premier", en: "I know what to check first" },
    y: 62,
  },
  {
    id: "work",
    pill: { fr: "Modifier du code", en: "Change some code" },
    agentLine: { fr: "Je prends un ticket chez Lydia", en: "I pick up a ticket at Lydia" },
    loadedLine: { fr: "Ticket et règles de revue de l’équipe", en: "Ticket and the team’s review rules" },
    gateLine: { fr: "Je relis le plan avant les changements", en: "I review the plan before changes" },
    y: 102,
  },
  {
    id: "video",
    pill: { fr: "Préparer une vidéo", en: "Make a video" },
    agentLine: { fr: "Je prépare une démo de produit", en: "I’m making a product demo" },
    loadedLine: { fr: "Brief, rythme et images clés", en: "Brief, pacing and key frames" },
    gateLine: { fr: "Je vois les plans avant le rendu final", en: "I see the shots before the final render" },
    y: 142,
  },
];

export function MindWorkflowBanner() {
  const { locale } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);

  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pulseRef = useRef<SVGCircleElement>(null);
  const outPathRef = useRef<SVGPathElement>(null);

  const active = WORKFLOW_CONTEXTS[activeIdx];

  // Subtle silent background vector field reacting gently to pointer position
  useEffect(() => {
    const wrap = wrapRef.current;
    const cv = canvasRef.current;
    if (!wrap || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    let mx = -999;
    let my = -999;

    const draw = () => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const step = 24;
      for (let y = 16; y < h; y += step) {
        for (let x = 16; x < w; x += step) {
          const dx = mx - x;
          const dy = my - y;
          const dist = Math.hypot(dx, dy);
          const pull = Math.max(0, 1 - dist / 140);
          const angle =
            mx < 0 ? Math.atan2(102 - y, 320 - x) * 0.3 : Math.atan2(dy, dx);
          const len = 6 + pull * 4;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(angle);
          ctx.beginPath();
          ctx.moveTo(-len / 2, 0);
          ctx.lineTo(len / 2, 0);
          ctx.strokeStyle =
            pull > 0.3 ? "rgba(200, 67, 31, 0.36)" : "rgba(22, 21, 20, 0.09)";
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.restore();
        }
      }
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      cv.width = wrap.clientWidth * dpr;
      cv.height = wrap.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
      draw();
    };

    const onLeave = () => {
      mx = -999;
      my = -999;
      draw();
    };

    resize();
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);
    return () => {
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const triggerSelect = (idx: number) => {
    setActiveIdx(idx);
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const dot = pulseRef.current;
    const edge = outPathRef.current;
    if (!dot || !edge) return;
    const len = edge.getTotalLength();
    let start: number | null = null;
    dot.setAttribute("opacity", "1");

    const step = (now: number) => {
      if (start === null) start = now;
      const t = Math.min(1, (now - start) / 420);
      const ease = 1 - Math.pow(1 - t, 3);
      const pt = edge.getPointAtLength(ease * len);
      dot.setAttribute("cx", String(pt.x));
      dot.setAttribute("cy", String(pt.y));
      if (t < 1) requestAnimationFrame(step);
      else dot.setAttribute("opacity", "0");
    };
    requestAnimationFrame(step);
  };

  return (
    <div
      ref={wrapRef}
      className="relative md:h-[220px] bg-muted border-b border-border overflow-hidden select-none"
    >
      <canvas ref={canvasRef} className="absolute inset-0 size-full pointer-events-none" />

      <div className="relative z-10 flex flex-wrap items-start justify-between gap-x-3 gap-y-1 px-4 pt-3 sm:px-6">
        <p className="max-w-[48ch] text-xs leading-relaxed text-foreground">
          {locale === "fr"
            ? "Quand je change de projet, je n’ai pas à réexpliquer à mes assistants IA où chercher ni comment travailler."
            : "When I switch projects, I don’t have to tell my AI assistants where to look or how to work all over again."}
        </p>
        <a
          href="#david-agent-skills"
          onClick={() => {
            window.dispatchEvent(
              new CustomEvent(OPEN_PROJECT_EVENT, { detail: { projectId: "david-agent-skills" } })
            );
          }}
          className="text-xs font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          david-agent-skills <span aria-hidden="true">↓</span>
        </a>
      </div>

      {/* Desktop / Tablet SVG Diagram originating directly behind the Avatar's head (x=76, y=168) */}
      <svg
        viewBox="0 0 800 172"
        preserveAspectRatio="xMinYMid meet"
        className="hidden md:block relative z-10 w-full h-[172px]"
        aria-label={
          locale === "fr"
            ? "Schéma interactif de routage des agents IA par projet"
            : "Interactive per-project AI agent routing diagram"
        }
      >
        {/* Origin halo right behind David's head */}
        <circle
          cx="76"
          cy="148"
          r="26"
          fill="none"
          stroke="rgba(200, 67, 31, 0.24)"
          strokeDasharray="3 3"
        />
        <circle cx="76" cy="148" r="4" fill="#C8431F" />

        {/* Curves from Head (76,148) -> 3 Project Contexts (x=140) */}
        {WORKFLOW_CONTEXTS.map((ctxItem, idx) => {
          const isSelected = idx === activeIdx;
          const cy = ctxItem.y - 12;
          return (
            <path
              key={`in-${ctxItem.id}`}
              d={`M 76 148 C 102 ${cy + 22}, 116 ${cy}, 140 ${cy}`}
              fill="none"
              stroke={isSelected ? "#C8431F" : "rgba(22, 21, 20, 0.16)"}
              strokeWidth={isSelected ? 1.6 : 1.15}
            />
          );
        })}

        {/* Curves from 3 Project Contexts (x=282) -> agent-router (336, 90) */}
        {WORKFLOW_CONTEXTS.map((ctxItem, idx) => {
          const isSelected = idx === activeIdx;
          const cy = ctxItem.y - 12;
          return (
            <path
              key={`mid-${ctxItem.id}`}
              d={`M 282 ${cy} C 308 ${cy}, 312 90, 336 90`}
              fill="none"
              stroke={isSelected ? "#C8431F" : "rgba(22, 21, 20, 0.16)"}
              strokeWidth={isSelected ? 1.6 : 1.15}
            />
          );
        })}

        {/* Trunk from agent-router (448, 90) -> Live Readout Card (492, 90) */}
        <path
          ref={outPathRef}
          d="M 448 90 L 492 90"
          fill="none"
          stroke="#C8431F"
          strokeWidth="1.6"
        />
        <circle ref={pulseRef} cx="468" cy="90" r="3.5" fill="#C8431F" opacity="0" />

        {/* Step 1: 3 Interactive Project Context Pills */}
        {WORKFLOW_CONTEXTS.map((ctxItem, idx) => {
          const isSelected = idx === activeIdx;
          const topY = ctxItem.y - 26;
          return (
            <g
              key={ctxItem.id}
              transform={`translate(140, ${topY})`}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label={ctxItem.pill[locale]}
              aria-pressed={isSelected}
              onClick={() => triggerSelect(idx)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  triggerSelect(idx);
                }
              }}
            >
              <rect
                width="142"
                height="28"
                rx="6"
                fill="#FAF8F3"
                stroke={isSelected ? "#C8431F" : "#D5CFC2"}
                strokeWidth={isSelected ? 1.5 : 1}
              />
              <text
                x="71"
                y="18"
                textAnchor="middle"
                fill={isSelected ? "#161514" : "#524E46"}
                fontFamily="var(--font-geist-mono), monospace"
                fontSize="10.5"
                fontWeight={isSelected ? "500" : "400"}
              >
                {ctxItem.pill[locale]}
              </text>
            </g>
          );
        })}

        {/* Step 2: Central agent-router Node */}
        <g transform="translate(336, 72)">
          <rect width="112" height="36" rx="7" fill="#161514" />
          <text
            x="56"
            y="17"
            textAnchor="middle"
            fill="#FAF8F3"
            fontFamily="var(--font-geist-mono), monospace"
            fontSize="11"
            fontWeight="500"
          >
            agent-router
          </text>
          <text x="56" y="29" textAnchor="middle" fill="#FAF8F3" fontSize="8.5">
            {locale === "fr" ? "Repère le projet" : "Identifies the project"}
          </text>
        </g>

        {/* Step 3: Live Context Inspector Card (explains clearly what happens!) */}
        <g transform="translate(492, 24)">
          <rect
            width="284"
            height="128"
            rx="8"
            fill="#FAF8F3"
            stroke="#D5CFC2"
            strokeWidth="1"
          />
          <circle cx="16" cy="22" r="3.5" fill="#C8431F" />
          <text
            x="26"
            y="26"
            fill="#161514"
            fontFamily="var(--font-geist-mono), monospace"
            fontSize="11"
            fontWeight="500"
          >
            {active.agentLine[locale]}
          </text>
          <line x1="14" y1="38" x2="270" y2="38" stroke="#E8E4D9" />

          <text
            x="16"
            y="58"
            fill="#857F74"
            fontFamily="var(--font-geist-mono), monospace"
            fontSize="10"
          >
            {locale === "fr" ? "Ce que l’assistant charge" : "What the assistant loads"}
          </text>
          <text
            x="16"
            y="74"
            fill="#161514"
            fontFamily="var(--font-geist-mono), monospace"
            fontSize="10.5"
            fontWeight="500"
          >
            {active.loadedLine[locale]}
          </text>

          <text
            x="16"
            y="98"
            fill="#857F74"
            fontFamily="var(--font-geist-mono), monospace"
            fontSize="10"
          >
            {locale === "fr" ? "Ce que ça change" : "What changes"}
          </text>
          <text
            x="16"
            y="114"
            fill="#524E46"
            fontFamily="var(--font-geist-mono), monospace"
            fontSize="10.5"
          >
            {active.gateLine[locale]}
          </text>
        </g>
      </svg>

      {/* Compact mobile layout with full-width readout card + curve rising from behind the portrait */}
      <div className="md:hidden relative z-10 px-4 pt-3 pb-16 space-y-2">
        <div className="grid grid-cols-3 gap-1.5">
          {WORKFLOW_CONTEXTS.map((ctxItem, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={ctxItem.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveIdx(idx)}
                className={cn(
                  "min-h-11 rounded-md border px-2 py-1 text-xs transition-colors",
                  isSelected
                    ? "border-[hsl(var(--accent))] bg-card text-foreground font-medium"
                    : "border-border bg-card/80 text-muted-foreground"
                )}
              >
                {ctxItem.pill[locale]}
              </button>
            );
          })}
        </div>

        <div className="w-full rounded-lg border border-border bg-card px-3 py-2 text-xs leading-relaxed space-y-0.5">
          <p className="text-foreground font-medium">
            <code>agent-router</code>
            {locale === "fr" ? " repère le projet" : " identifies the project"}
          </p>
          <p className="text-foreground">{active.agentLine[locale]}</p>
          <p className="text-muted-foreground">{active.loadedLine[locale]}</p>
          <p className="text-foreground">{active.gateLine[locale]}</p>
        </div>
      </div>

      {/* Mobile origin curve rising from behind David's portrait (left 68px, bottom) into the readout card */}
      <svg
        viewBox="0 0 390 64"
        preserveAspectRatio="xMinYMax meet"
        className="md:hidden pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full z-0"
        aria-hidden="true"
      >
        <circle
          cx="68"
          cy="44"
          r="22"
          fill="none"
          stroke="rgba(200, 67, 31, 0.24)"
          strokeDasharray="3 3"
        />
        <path
          d="M 68 44 C 98 36, 134 14, 178 4"
          fill="none"
          stroke="#C8431F"
          strokeWidth="1.5"
        />
        <circle cx="178" cy="4" r="3" fill="#C8431F" />
      </svg>
    </div>
  );
}
