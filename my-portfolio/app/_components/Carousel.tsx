"use client";

import {
  ComponentPropsWithoutRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { MediaItem } from "@/app/_data/portfolio";
import { useLanguage } from "@/app/_context/LanguageContext";
import { PORTFOLIO_DATA } from "@/app/_data/portfolio";
import { CloseStrokeIcon } from "@/app/_components/StrokeIcons";

const AUTO_DELAY = 5200;
const SWIPE_THRESHOLD = 40;
const DEFAULT_AUDIO_VOLUME = 0.1;
const AUDIO_CLAIM_EVENT = "portfolio:audio-claim";

function ChevronLeftStroke() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ChevronRightStroke() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function ExpandStroke() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 3h6v6" />
      <path d="M9 21H3v-6" />
      <path d="M21 3l-7 7" />
      <path d="M3 21l7-7" />
    </svg>
  );
}

function PlayStroke({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6 4l15 8-15 8V4z" />
    </svg>
  );
}

function PauseStroke({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </svg>
  );
}

function SoundStroke({ unmuted }: { unmuted: boolean }) {
  return unmuted ? (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5L6 9H2v6h4l5 4V5z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M19 5a10 10 0 0 1 0 14" />
    </svg>
  ) : (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5L6 9H2v6h4l5 4V5z" />
      <path d="m22 9-6 6" />
      <path d="m16 9 6 6" />
    </svg>
  );
}

type CarouselProps = ComponentPropsWithoutRef<"div"> & {
  items: MediaItem[];
  projectName: string;
  priority?: boolean;
  compact?: boolean;
};

export const Carousel = ({
  items,
  projectName,
  priority = false,
  compact = false,
  className,
  ...props
}: CarouselProps) => {
  const { locale } = useLanguage();
  const t = PORTFOLIO_DATA[locale];
  const shouldReduceMotion = useReducedMotion();
  const instanceId = useId();
  const dialogTitleId = useId();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [autoPaused, setAutoPaused] = useState(false);
  const [userPausedLoop, setUserPausedLoop] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [isInView, setIsInView] = useState(priority);
  const [loopUnmuted, setLoopUnmuted] = useState(false);
  const [startedSoundVideos, setStartedSoundVideos] = useState<Record<string, boolean>>({});
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [modalStartTime, setModalStartTime] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchAxis = useRef<"x" | "y" | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const loopVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const soundVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  const currentItem = items[currentIndex];
  const isCurrentVideo = currentItem?.type === "video";
  const effectiveLoopPaused = userPausedLoop || autoplayBlocked;

  const claimAudioFocus = useCallback(() => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(
      new CustomEvent(AUDIO_CLAIM_EVENT, { detail: { ownerId: instanceId } })
    );
  }, [instanceId]);

  useEffect(() => {
    const onAudioClaim = (e: Event) => {
      const detail = (e as CustomEvent<{ ownerId: string }>).detail;
      if (detail?.ownerId === instanceId) return;
      soundVideoRefs.current.forEach((el) => {
        if (el && !el.paused) el.pause();
      });
      loopVideoRefs.current.forEach((el) => {
        if (el) el.muted = true;
      });
      setLoopUnmuted(false);
    };

    window.addEventListener(AUDIO_CLAIM_EVENT, onAudioClaim);
    return () => window.removeEventListener(AUDIO_CLAIM_EVENT, onAudioClaim);
  }, [instanceId]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (!entry.isIntersecting && !isDialogOpen) {
          soundVideoRefs.current.forEach((el) => {
            if (el && !el.paused) el.pause();
          });
          loopVideoRefs.current.forEach((el) => {
            if (el) el.muted = true;
          });
          setLoopUnmuted(false);
        }
      },
      { threshold: 0.18, rootMargin: "96px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isDialogOpen]);

  const prev = useCallback(() => {
    setLoopUnmuted(false);
    setAutoplayBlocked(false);
    setCurrentIndex((i) => (i - 1 + items.length) % items.length);
  }, [items.length]);

  const next = useCallback(() => {
    setLoopUnmuted(false);
    setAutoplayBlocked(false);
    setCurrentIndex((i) => (i + 1) % items.length);
  }, [items.length]);

  useEffect(() => {
    soundVideoRefs.current.forEach((videoEl, idx) => {
      if (!videoEl) return;
      if ((idx !== currentIndex || isDialogOpen) && !videoEl.paused) {
        videoEl.pause();
      }
    });
  }, [currentIndex, isDialogOpen]);

  useEffect(() => {
    if (
      items.length <= 1 ||
      hovered ||
      autoPaused ||
      isDragging ||
      isDialogOpen ||
      shouldReduceMotion ||
      isCurrentVideo ||
      compact
    ) {
      return;
    }
    const id = setInterval(next, AUTO_DELAY);
    return () => clearInterval(id);
  }, [
    items.length,
    hovered,
    autoPaused,
    isDragging,
    isDialogOpen,
    shouldReduceMotion,
    isCurrentVideo,
    compact,
    next,
  ]);

  const syncActiveLoopPlayback = useCallback(() => {
    loopVideoRefs.current.forEach((videoEl, idx) => {
      if (!videoEl) return;
      const active = idx === currentIndex && !isDialogOpen && isInView;
      if (active) {
        const shouldMute = !loopUnmuted;
        videoEl.defaultMuted = shouldMute;
        videoEl.muted = shouldMute;
        if (loopUnmuted) {
          videoEl.volume = DEFAULT_AUDIO_VOLUME;
        }
        if (!shouldReduceMotion && !userPausedLoop) {
          const playPromise = videoEl.play();
          if (playPromise !== undefined) {
            playPromise
              .then(() => {
                setAutoplayBlocked(false);
              })
              .catch(() => {
                setAutoplayBlocked(true);
              });
          }
        } else {
          videoEl.pause();
        }
      } else {
        videoEl.defaultMuted = true;
        videoEl.muted = true;
        if (!videoEl.paused) videoEl.pause();
      }
    });
  }, [currentIndex, isDialogOpen, isInView, loopUnmuted, shouldReduceMotion, userPausedLoop]);

  useEffect(() => {
    syncActiveLoopPlayback();
  }, [syncActiveLoopPlayback]);

  // Resume visible inline video when returning to the tab or from Safari BFCache
  useEffect(() => {
    const onResume = () => {
      if (document.visibilityState === "visible") {
        syncActiveLoopPlayback();
      }
    };
    document.addEventListener("visibilitychange", onResume);
    window.addEventListener("pageshow", onResume);
    return () => {
      document.removeEventListener("visibilitychange", onResume);
      window.removeEventListener("pageshow", onResume);
    };
  }, [syncActiveLoopPlayback]);

  // Fallback for <dialog closedby="any"> in Safari (modern-web-guidance: light-dismiss-a-dialog)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  if (items.length === 0) return null;

  const openLightbox = () => {
    if (isDragging) return;
    if (
      currentItem?.type === "video" &&
      (!currentItem.mutedLoop || currentItem.hasAudio)
    ) {
      claimAudioFocus();
    }
    const activeInlineVideo =
      soundVideoRefs.current[currentIndex] ?? loopVideoRefs.current[currentIndex];
    if (activeInlineVideo) {
      setModalStartTime(activeInlineVideo.currentTime || 0);
      activeInlineVideo.pause();
    } else {
      setModalStartTime(0);
    }
    setIsDialogOpen(true);
    dialogRef.current?.showModal();
  };

  const handleDialogClose = () => {
    modalVideoRef.current?.pause();
    if (dialogRef.current) dialogRef.current.returnValue = "";
    setIsDialogOpen(false);
  };

  const startInlineSoundVideo = (index: number, src: string) => {
    claimAudioFocus();
    setStartedSoundVideos((prevMap) => ({ ...prevMap, [src]: true }));
    const el = soundVideoRefs.current[index];
    if (el) {
      if (el.dataset.volTouched !== "1") {
        el.volume = DEFAULT_AUDIO_VOLUME;
      }
      el.play().catch(() => {});
    }
  };

  const toggleLoopPlayPause = (index: number) => {
    const el = loopVideoRefs.current[index];
    if (effectiveLoopPaused) {
      setUserPausedLoop(false);
      setAutoplayBlocked(false);
      el?.play().catch(() => {});
    } else {
      setUserPausedLoop(true);
      el?.pause();
    }
  };

  const toggleLoopAudio = (index: number) => {
    const nextUnmuted = !loopUnmuted;
    if (nextUnmuted) {
      claimAudioFocus();
      const el = loopVideoRefs.current[index];
      if (el) {
        el.volume = DEFAULT_AUDIO_VOLUME;
        el.muted = false;
        if (effectiveLoopPaused) {
          setUserPausedLoop(false);
          setAutoplayBlocked(false);
          el.play().catch(() => {});
        }
      }
    }
    setLoopUnmuted(nextUnmuted);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    if (items.length <= 1) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchAxis.current = null;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    const dy = e.touches[0].clientY - touchStartY.current;

    if (touchAxis.current === null) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      touchAxis.current = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (touchAxis.current === "x") {
        setIsDragging(true);
      } else {
        touchStartX.current = null;
        touchStartY.current = null;
        return;
      }
    }

    if (touchAxis.current === "x") {
      setDragOffset(dx);
    }
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null && touchAxis.current === "x") {
      const delta = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(delta) >= SWIPE_THRESHOLD) {
        if (delta > 0) next();
        else prev();
      }
    }
    setDragOffset(0);
    setIsDragging(false);
    touchStartX.current = null;
    touchStartY.current = null;
    touchAxis.current = null;
  };

  const modalVideoShouldMute =
    currentItem?.type === "video"
      ? Boolean(currentItem.mutedLoop && !currentItem.hasAudio)
      : true;

  return (
    <>
      <div
        ref={containerRef}
        className={cn(
          "relative group rounded-xl border border-border bg-muted p-1",
          className
        )}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        {...props}
      >
        <button
          type="button"
          aria-label={`${t.sections.expandMediaLabel} : ${currentItem?.alt ?? projectName}`}
          onClick={(e) => {
            e.stopPropagation();
            openLightbox();
          }}
          className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-md bg-black/75 hover:bg-black/90 border border-white/15 px-2 py-1 text-[11px] font-mono text-white transition-opacity opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
        >
          <ExpandStroke />
          {!compact && <span className="hidden sm:inline">{t.sections.expandMediaLabel}</span>}
        </button>

        <div
          className={cn(
            "relative w-full aspect-video overflow-hidden rounded-lg bg-[#101216] touch-pan-y",
            !isCurrentVideo && "cursor-zoom-in"
          )}
          onClick={() => {
            if (!isCurrentVideo) openLightbox();
          }}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="absolute inset-0 flex"
            style={{
              transform: `translateX(calc(-${currentIndex * 100}% + ${dragOffset}px))`,
              transition:
                isDragging || shouldReduceMotion ? "none" : "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
              willChange: "transform",
            }}
          >
            {items.map((item, i) => {
              const setSlideRef = (slide: HTMLDivElement | null) => {
                slide?.toggleAttribute("inert", i !== currentIndex);
              };

              if (item.type === "video") {
                const hasStarted = Boolean(startedSoundVideos[item.src]);
                return (
                  <div
                    key={item.src}
                    ref={setSlideRef}
                    className="flex-none w-full h-full relative overflow-hidden flex items-center justify-center bg-[#101216]"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.poster}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-35 pointer-events-none select-none"
                    />

                    {item.mutedLoop ? (
                      <>
                        <video
                          ref={(el) => {
                            loopVideoRefs.current[i] = el;
                            if (el && el.dataset.volInit !== "1") {
                              el.defaultMuted = true;
                              el.muted = true;
                              el.volume = DEFAULT_AUDIO_VOLUME;
                              el.dataset.volInit = "1";
                            }
                          }}
                          src={item.src}
                          poster={item.poster}
                          width={1280}
                          height={720}
                          autoPlay={isInView && !shouldReduceMotion && !userPausedLoop}
                          muted={!loopUnmuted}
                          loop
                          playsInline
                          preload={isInView || priority ? "auto" : "metadata"}
                          {...(!priority
                            ? ({ loading: "lazy", "webkit-playsinline": "true" } as Record<
                                string,
                                string
                              >)
                            : ({ "webkit-playsinline": "true" } as Record<string, string>))}
                          aria-label={item.alt}
                          onLoadedData={() => {
                            if (i === currentIndex && isInView && !isDialogOpen && !shouldReduceMotion && !userPausedLoop) {
                              loopVideoRefs.current[i]?.play().then(() => setAutoplayBlocked(false)).catch(() => setAutoplayBlocked(true));
                            }
                          }}
                          onClick={() => {
                            if (effectiveLoopPaused) {
                              toggleLoopPlayPause(i);
                            } else {
                              openLightbox();
                            }
                          }}
                          className="relative z-10 max-h-full max-w-full h-full object-contain cursor-zoom-in"
                        />

                        <div className="absolute bottom-2 right-2 z-20 flex items-center gap-1.5">
                          {item.hasAudio && (
                            <button
                              type="button"
                              aria-pressed={loopUnmuted}
                              onClick={() => toggleLoopAudio(i)}
                              className={cn(
                                "inline-flex items-center gap-1.5 rounded border px-2 py-1 text-[11px] font-mono transition-colors",
                                loopUnmuted
                                  ? "bg-[hsl(var(--accent))] border-white/25 text-white font-medium"
                                  : "bg-black/75 border-white/15 text-white hover:bg-black/90"
                              )}
                            >
                              <SoundStroke unmuted={loopUnmuted} />
                              <span>{locale === "fr" ? "Son" : "Sound"}</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => toggleLoopPlayPause(i)}
                            className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-black/75 px-2 py-1 text-[11px] font-mono text-white hover:bg-black/90 transition-colors"
                          >
                            {effectiveLoopPaused ? <PlayStroke size={10} /> : <PauseStroke size={10} />}
                            <span>
                              {effectiveLoopPaused
                                ? locale === "fr"
                                  ? "Lire"
                                  : "Play"
                                : "Pause"}
                            </span>
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <video
                          ref={(el) => {
                            soundVideoRefs.current[i] = el;
                            if (el && el.dataset.volInit !== "1") {
                              el.volume = DEFAULT_AUDIO_VOLUME;
                              el.dataset.volInit = "1";
                            }
                          }}
                          onPlay={() => claimAudioFocus()}
                          onLoadedMetadata={(e) => {
                            if (e.currentTarget.dataset.volTouched !== "1") {
                              e.currentTarget.volume = DEFAULT_AUDIO_VOLUME;
                            }
                          }}
                          onVolumeChange={(e) => {
                            if (Math.abs(e.currentTarget.volume - DEFAULT_AUDIO_VOLUME) > 0.01) {
                              e.currentTarget.dataset.volTouched = "1";
                            }
                          }}
                          src={item.src}
                          poster={item.poster}
                          width={1280}
                          height={720}
                          controls={hasStarted}
                          playsInline
                          preload="none"
                          {...({ loading: "lazy", "webkit-playsinline": "true" } as Record<
                            string,
                            string
                          >)}
                          aria-label={item.alt}
                          className="relative z-10 max-h-full max-w-full h-full object-contain"
                        />

                        {!hasStarted && (
                          <button
                            type="button"
                            aria-label={`${locale === "fr" ? "Lire la vidéo" : "Play video"} : ${item.alt}`}
                            onClick={() => startInlineSoundVideo(i, item.src)}
                            className="group/play absolute inset-0 z-10 flex items-center justify-center bg-black/15 hover:bg-black/25 transition-colors"
                          >
                            <span className="size-12 rounded-full bg-black/80 border border-white/25 text-white flex items-center justify-center transition-transform duration-200 group-hover/play:scale-105">
                              <PlayStroke size={15} />
                            </span>
                          </button>
                        )}
                      </>
                    )}
                  </div>
                );
              }

              const isHeroSlide = priority && i === 0;
              const isHiddenAboveFoldSlide = priority && i > 0;

              return (
                <div
                  key={item.src}
                  ref={setSlideRef}
                  className="flex-none w-full h-full relative bg-[#101216]"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={compact ? "(max-width: 768px) 100vw, 320px" : "(max-width: 768px) 100vw, 400px"}
                    priority={isHeroSlide}
                    fetchPriority={
                      isHeroSlide ? "high" : isHiddenAboveFoldSlide ? "low" : undefined
                    }
                    loading={isHeroSlide ? undefined : "lazy"}
                    className="object-contain"
                    draggable={false}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {items.length > 1 && (
          <div className="max-md:hidden">
            <button
              type="button"
              aria-label={locale === "fr" ? "Média précédent" : "Previous media"}
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-2.5 top-1/2 z-20 -translate-y-1/2 bg-black/70 hover:bg-black/90 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
            >
              <ChevronLeftStroke />
            </button>
            <button
              type="button"
              aria-label={locale === "fr" ? "Média suivant" : "Next media"}
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-2.5 top-1/2 z-20 -translate-y-1/2 bg-black/70 hover:bg-black/90 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
            >
              <ChevronRightStroke />
            </button>
          </div>
        )}

        {items.length > 1 && (
          <div className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-2 rounded-md border border-white/15 bg-black/75 px-2 py-1">
            <div className="flex items-center gap-1.5">
              {items.map((item, i) => (
                <button
                  key={item.src}
                  type="button"
                  aria-label={`${projectName} (${i + 1}/${items.length})`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setLoopUnmuted(false);
                    setCurrentIndex(i);
                    setAutoPaused(true);
                  }}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === currentIndex
                      ? "w-4 bg-white"
                      : "w-1.5 bg-white/40 hover:bg-white/75"
                  )}
                />
              ))}
            </div>

            {!shouldReduceMotion && !isCurrentVideo && !compact && (
              <button
                type="button"
                aria-label={
                  autoPaused
                    ? locale === "fr"
                      ? "Relancer le défilement automatique"
                      : "Resume auto-advance"
                    : locale === "fr"
                      ? "Mettre en pause le défilement automatique"
                      : "Pause auto-advance"
                }
                onClick={(e) => {
                  e.stopPropagation();
                  setAutoPaused((p) => !p);
                }}
                className="inline-flex items-center gap-1 rounded text-[10.5px] font-mono text-white/85 hover:text-white transition-colors"
              >
                {autoPaused ? <PlayStroke size={8} /> : <PauseStroke size={8} />}
                <span>{autoPaused ? (locale === "fr" ? "Lire" : "Play") : "Pause"}</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Native <dialog> cinema lightbox (modern-web-guidance: dialog) */}
      <dialog
        ref={dialogRef}
        onClose={handleDialogClose}
        aria-labelledby={dialogTitleId}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[94vw] max-w-5xl rounded-xl border border-border bg-card p-4 text-foreground shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-border">
          <h1 id={dialogTitleId} className="text-sm font-semibold text-foreground truncate">
            {currentItem?.alt ?? projectName}
          </h1>
          <form method="dialog">
            <button
              type="submit"
              autoFocus
              aria-label={locale === "fr" ? "Fermer l’aperçu" : "Close preview"}
              className="rounded-lg bg-popover hover:border-foreground border border-border p-2 text-foreground transition-colors"
            >
              <CloseStrokeIcon />
            </button>
          </form>
        </div>

        <div className="relative mt-3 h-[70dvh] sm:h-[76vh] w-full flex items-center justify-center bg-[#0c0e13] rounded-lg overflow-hidden">
          {isDialogOpen && currentItem?.type === "image" && (
            <Image
              src={currentItem.src}
              alt={currentItem.alt}
              fill
              sizes="92vw"
              fetchPriority="low"
              className="object-contain"
              draggable={false}
            />
          )}

          {isDialogOpen && currentItem?.type === "video" && (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={currentItem.poster}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-30 pointer-events-none select-none"
              />
              <video
                key={currentItem.src}
                ref={(el) => {
                  modalVideoRef.current = el;
                  if (el && !modalVideoShouldMute && el.dataset.volInit !== "1") {
                    el.volume = DEFAULT_AUDIO_VOLUME;
                    el.dataset.volInit = "1";
                  }
                }}
                onLoadedMetadata={(e) => {
                  if (!modalVideoShouldMute && e.currentTarget.dataset.volTouched !== "1") {
                    e.currentTarget.volume = DEFAULT_AUDIO_VOLUME;
                  }
                  if (modalStartTime > 0 && e.currentTarget.currentTime === 0) {
                    e.currentTarget.currentTime = modalStartTime;
                  }
                }}
                onVolumeChange={(e) => {
                  if (Math.abs(e.currentTarget.volume - DEFAULT_AUDIO_VOLUME) > 0.01) {
                    e.currentTarget.dataset.volTouched = "1";
                  }
                }}
                src={currentItem.src}
                poster={currentItem.poster}
                controls
                autoPlay
                muted={modalVideoShouldMute}
                loop={Boolean(currentItem.mutedLoop)}
                playsInline
                aria-label={currentItem.alt}
                className="relative z-10 max-h-full max-w-full h-full object-contain"
              />
            </>
          )}

          {items.length > 1 && (
            <>
              <button
                type="button"
                aria-label={locale === "fr" ? "Précédent" : "Previous"}
                onClick={() => {
                  setModalStartTime(0);
                  prev();
                }}
                className="absolute left-3 z-20 bg-black/70 hover:bg-black/90 text-white rounded-full p-2.5"
              >
                <ChevronLeftStroke />
              </button>
              <button
                type="button"
                aria-label={locale === "fr" ? "Suivant" : "Next"}
                onClick={() => {
                  setModalStartTime(0);
                  next();
                }}
                className="absolute right-3 z-20 bg-black/70 hover:bg-black/90 text-white rounded-full p-2.5"
              >
                <ChevronRightStroke />
              </button>
            </>
          )}
        </div>
      </dialog>
    </>
  );
};
