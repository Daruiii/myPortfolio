"use client";

import { ReactNode } from "react";
import {
  SiAnthropic,
  SiArgo,
  SiChakraui,
  SiDocker,
  SiExpo,
  SiExpress,
  SiFastapi,
  SiFfmpeg,
  SiFirebase,
  SiGit,
  SiGithubactions,
  SiGnubash,
  SiGoogleanalytics,
  SiGooglechrome,
  SiHelm,
  SiInertia,
  SiJavascript,
  SiLaravel,
  SiLatex,
  SiMariadb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiOpenapiinitiative,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiReactquery,
  SiSqlite,
  SiStorybook,
  SiStripe,
  SiTailwindcss,
  SiTauri,
  SiTypescript,
  SiVercel,
  SiVitest,
  SiWordpress,
} from "react-icons/si";
import { ApacheCamelIcon } from "@/app/_components/icons/ApacheCamelIcon";
import { JavaIcon } from "@/app/_components/icons/JavaIcon";
import { LitElementIcon } from "@/app/_components/icons/LitElementIcon";
import { PhaserIcon } from "@/app/_components/icons/PhaserIcon";
import { cn } from "@/lib/utils";

function PlaywrightGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 text-emerald-400" fill="none" aria-hidden="true">
      <path
        d="M4 6.5C4 5.7 4.7 5 5.5 5h5c.8 0 1.5.7 1.5 1.5v5.2c0 3.1-2.7 5.8-6 6.3-1.1-.9-2-2.8-2-6V6.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M12 8.5c0-.8.7-1.5 1.5-1.5h5c.8 0 1.5.7 1.5 1.5v4.8c0 2.9-2.5 5.4-5.5 5.7-1.2-.8-2.5-2.6-2.5-5.5V8.5Z"
        stroke="#fb7185"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function RemotionGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 text-sky-400" fill="none" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 8.5L16 12L10 15.5V8.5Z" fill="currentColor" />
    </svg>
  );
}

function ShieldCheckGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 text-emerald-400" fill="none" aria-hidden="true">
      <path
        d="M12 3l7 3v5.5c0 4.5-3 8.4-7 9.5-4-1.1-7-5-7-9.5V6l7-3Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M8.8 12.2l2.1 2.1 4.4-4.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function SparkRouteGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 text-amber-300" fill="none" aria-hidden="true">
      <circle cx="6" cy="7" r="2.2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="6" cy="17" r="2.2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="18" cy="12" r="2.4" fill="currentColor" />
      <path d="M8.2 7.5C12 8 12.5 11.5 15.5 12M8.2 16.5C12 16 12.5 12.5 15.5 12" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function GeminiBadgeGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 text-[#60A5FA]" fill="none" aria-hidden="true">
      <path
        d="M12 2.5C12.3 7.8 16.2 11.7 21.5 12C16.2 12.3 12.3 16.2 12 21.5C11.7 16.2 7.8 12.3 2.5 12C7.8 11.7 11.7 7.8 12 2.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ServerRouteGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 text-sky-300" fill="none" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="5.5" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
      <rect x="3.5" y="13.5" width="17" height="5.5" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="7" cy="7.75" r="1" fill="currentColor" />
      <circle cx="7" cy="16.25" r="1" fill="currentColor" />
    </svg>
  );
}

export function getTechIcon(name: string): ReactNode {
  const key = name.toLowerCase();

  if (key.includes("react native")) return <SiReact className="size-3.5 text-[#61DAFB] shrink-0" />;
  if (key.includes("expo")) return <SiExpo className="size-3.5 text-primary shrink-0" />;
  if (key.includes("tanstack") || key.includes("react query"))
    return <SiReactquery className="size-3.5 text-[#FF4154] shrink-0" />;
  if (key.includes("react")) return <SiReact className="size-3.5 text-[#61DAFB] shrink-0" />;
  if (key.includes("typescript")) return <SiTypescript className="size-3.5 text-[#3178C6] shrink-0" />;
  if (key.includes("javascript")) return <SiJavascript className="size-3.5 text-[#F7DF1E] shrink-0" />;
  if (key.includes("next")) return <SiNextdotjs className="size-3.5 text-primary shrink-0" />;
  if (key.includes("tailwind")) return <SiTailwindcss className="size-3.5 text-[#38BDF8] shrink-0" />;
  if (key.includes("chakra")) return <SiChakraui className="size-3.5 text-[#4FD1C5] shrink-0" />;
  if (key.includes("inertia")) return <SiInertia className="size-3.5 text-[#9553E9] shrink-0" />;
  if (key.includes("laravel")) return <SiLaravel className="size-3.5 text-[#FF2D20] shrink-0" />;
  if (key.includes("phpunit")) return <ShieldCheckGlyph />;
  if (key.includes("php")) return <SiPhp className="size-3.5 text-[#8892BF] shrink-0" />;
  if (key.includes("node") || key.includes("express")) {
    return key.includes("express") ? (
      <SiExpress className="size-3.5 text-primary shrink-0" />
    ) : (
      <SiNodedotjs className="size-3.5 text-[#5FA04E] shrink-0" />
    );
  }
  if (key.includes("fastapi")) return <SiFastapi className="size-3.5 text-[#009688] shrink-0" />;
  if (key.includes("python")) return <SiPython className="size-3.5 text-[#3776AB] shrink-0" />;
  if (key.includes("mariadb")) return <SiMariadb className="size-3.5 text-[#C0765A] shrink-0" />;
  if (key.includes("mysql")) return <SiMysql className="size-3.5 text-[#4479A1] shrink-0" />;
  if (key.includes("postgres")) return <SiPostgresql className="size-3.5 text-[#4169E1] shrink-0" />;
  if (key.includes("sqlite")) return <SiSqlite className="size-3.5 text-[#38BDF8] shrink-0" />;
  if (key.includes("stripe")) return <SiStripe className="size-3.5 text-[#635BFF] shrink-0" />;
  if (key.includes("vitest")) return <SiVitest className="size-3.5 text-[#6E9F18] shrink-0" />;
  if (key.includes("playwright")) return <PlaywrightGlyph />;
  if (key.includes("storybook")) return <SiStorybook className="size-3.5 text-[#FF4785] shrink-0" />;
  if (key.includes("axe-core") || key.includes("wcag") || key.includes("msw"))
    return <ShieldCheckGlyph />;
  if (key.includes("orval") || key.includes("openapi"))
    return <SiOpenapiinitiative className="size-3.5 text-[#6BA539] shrink-0" />;
  if (key.includes("docker")) return <SiDocker className="size-3.5 text-[#2496ED] shrink-0" />;
  if (key.includes("helm")) return <SiHelm className="size-3.5 text-[#6796E8] shrink-0" />;
  if (key.includes("argo")) return <SiArgo className="size-3.5 text-[#EF7B4D] shrink-0" />;
  if (key.includes("github actions"))
    return <SiGithubactions className="size-3.5 text-[#2088FF] shrink-0" />;
  if (key.includes("remotion")) return <RemotionGlyph />;
  if (key.includes("ffmpeg")) return <SiFfmpeg className="size-3.5 text-[#4CAF50] shrink-0" />;
  if (key.includes("latex") || key.includes("katex"))
    return <SiLatex className="size-3.5 text-primary shrink-0" />;
  if (key.includes("tauri")) return <SiTauri className="size-3.5 text-[#24C8DB] shrink-0" />;
  if (key.includes("firebase")) return <SiFirebase className="size-3.5 text-[#FFCA28] shrink-0" />;
  if (key.includes("pandascore")) return <ServerRouteGlyph />;
  if (key.includes("chrome")) return <SiGooglechrome className="size-3.5 text-[#4285F4] shrink-0" />;
  if (key.includes("phaser")) return <PhaserIcon size={13} className="shrink-0" />;
  if (key.includes("vercel")) return <VercelIconFallback />;
  if (key.includes("claude") || key.includes("anthropic"))
    return <SiAnthropic className="size-3.5 text-[#D77655] shrink-0" />;
  if (key.includes("openai") || key.includes("codex") || key.includes("ollama"))
    return <SiOpenai className="size-3.5 text-primary shrink-0" />;
  if (key.includes("gemini")) return <GeminiBadgeGlyph />;
  if (key.includes("mcp") || key.includes("agent") || key.includes("ai"))
    return <SparkRouteGlyph />;
  if (key.includes("shell") || key.includes("markdown"))
    return <SiGnubash className="size-3.5 text-muted-foreground shrink-0" />;
  if (key.includes("service worker") || key.includes("web push") || key.includes("pwa"))
    return <ServerRouteGlyph />;
  if (key.includes("gateway") || key.includes("rest")) return <ServerRouteGlyph />;
  if (key.includes("gtm") || key.includes("ga4") || key.includes("gsc") || key.includes("seo"))
    return <SiGoogleanalytics className="size-3.5 text-[#E37400] shrink-0" />;
  if (key.includes("wordpress")) return <SiWordpress className="size-3.5 text-[#21759B] shrink-0" />;
  if (key.includes("litelement")) return <LitElementIcon size={13} className="shrink-0" />;
  if (key.includes("camel")) return <ApacheCamelIcon size={13} className="shrink-0" />;
  if (key === "java") return <JavaIcon size={13} className="shrink-0" />;
  if (key.includes("git")) return <SiGit className="size-3.5 text-[#F05032] shrink-0" />;

  return <ServerRouteGlyph />;
}

function VercelIconFallback() {
  return <SiVercel className="size-3 text-primary shrink-0" />;
}

interface TechBadgeProps {
  name: string;
  className?: string;
}

export function TechBadge({ name, className }: TechBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md bg-popover border border-border/85 px-2 py-0.5 font-mono text-[11px] text-primary",
        className
      )}
    >
      {getTechIcon(name)}
      <span>{name}</span>
    </span>
  );
}
