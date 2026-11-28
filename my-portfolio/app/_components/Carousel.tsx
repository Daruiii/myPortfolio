"use client";

import {
  ComponentPropsWithoutRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaExpand,
  FaPause,
  FaPlay,
  FaTimes,
  FaVolumeMute,
  FaVolumeUp,
} from "react-icons/fa";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { MediaItem } from "@/app/_data/portfolio";
import { useLanguage } from "@/app/_context/LanguageContext";
import { PORTFOLIO_DATA } from "@/app/_data/portfolio";

const AUTO_DELAY = 4800;
const SWIPE_THRESHOLD = 40;
const DEFAULT_AUDIO_VOLUME = 0.1;
const AUDIO_CLAIM_EVENT = "portfolio:audio-claim";

type CarouselProps = ComponentPropsWithoutRef<"div"> & {
  items: MediaItem[];
  projectName: string;
  priority?: boolean;
};

export const Carousel = ({
  items,
  projectName,
  priority = false,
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
  const [loopVideoPaused, setLoopVideoPaused] = useState(false);
  const [loopUnmuted, setLoopUnmuted] = useState(false);
  const [startedSoundVideos, setStartedSoundVideos] = useState<Record<string, boolean>>({});
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [modalStartTime, setModalStartTime] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const loopVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const soundVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  const currentItem = items[currentIndex];
  const isCurrentVideo = currentItem?.type === "video";

  const claimAudioFocus = useCallback(() => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(
      new CustomEvent(AUDIO_CLAIM_EVENT, { detail: { ownerId: instanceId } })
    );
  }, [instanceId]);

  // Global coordination: mute/pause our inline audio if another card claims audio focus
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

  // Auto-silence inline audio when scrolling completely out of viewport
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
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
      { threshold: 0.08 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isDialogOpen]);

  const prev = useCallback(() => {
    setLoopUnmuted(false);
    setCurrentIndex((i) => (i - 1 + items.length) % items.length);
  }, [items.length]);

  const next = useCallback(() => {
    setLoopUnmuted(false);
    setCurrentIndex((i) => (i + 1) % items.length);
  }, [items.length]);

  // Pause non-active sound videos when changing slide or opening modal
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
      isCurrentVideo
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
    next,
  ]);

  // Control loop videos (play/pause + imperative muted/volume sync avoiding React <video muted> bug)
  useEffect(() => {
    loopVideoRefs.current.forEach((videoEl, idx) => {
      if (!videoEl) return;
      const active = idx === currentIndex && !isDialogOpen;
      if (active) {
        const shouldMute = !loopUnmuted;
        videoEl.defaultMuted = shouldMute;
        videoEl.muted = shouldMute;
        if (loopUnmuted) {
          videoEl.volume = DEFAULT_AUDIO_VOLUME;
        }
        if (!shouldReduceMotion && !loopVideoPaused) {
          videoEl.play().catch(() => {});
        } else {
          videoEl.pause();
        }
      } else {
        videoEl.defaultMuted = true;
        videoEl.muted = true;
        videoEl.pause();
      }
    });
  }, [currentIndex, shouldReduceMotion, loopVideoPaused, loopUnmuted, isDialogOpen]);

  // Fallback for <dialog closedby="any"> light-dismiss in Safari (modern-web-guidance: dialog)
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

  const toggleLoopAudio = (index: number) => {
    const nextUnmuted = !loopUnmuted;
    if (nextUnmuted) {
      claimAudioFocus();
      const el = loopVideoRefs.current[index];
      if (el) {
        el.volume = DEFAULT_AUDIO_VOLUME;
        el.muted = false;
        if (loopVideoPaused) {
          setLoopVideoPaused(false);
          el.play().catch(() => {});
        }
      }
    }
    setLoopUnmuted(nextUnmuted);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsDragging(true);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    setDragOffset(e.touches[0].clientX - touchStartX.current);
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) >= SWIPE_THRESHOLD) {
      if (delta > 0) next();
      else prev();
    }
    setDragOffset(0);
    setIsDragging(false);
    touchStartX.current = null;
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
          "relative group rounded-lg border border-border bg-popover/75 p-2.5",
          className
        )}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        {...props}
      >
        {/* Expand button available on EVERY media (videos & photos) */}
        <button
          type="button"
          aria-label={`${t.sections.expandMediaLabel} : ${currentItem?.alt ?? projectName}`}
          onClick={(e) => {
            e.stopPropagation();
            openLightbox();
          }}
          className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-md bg-black/70 hover:bg-black/90 border border-white/15 px-2.5 py-1.5 text-[11px] font-mono text-white transition-opacity opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
        >
          <FaExpand size={11} />
          <span className="hidden sm:inline">{t.sections.expandMediaLabel}</span>
        </button>

        <div
          className={cn(
            "w-full h-64 md:h-80 overflow-hidden rounded-md bg-[#11161f]",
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
            className="flex h-full"
            style={{
              transform: `translateX(calc(-${currentIndex * 100}% + ${dragOffset}px))`,
              transition:
                isDragging || shouldReduceMotion ? "none" : "transform 0.3s ease-out",
              willChange: "transform",
            }}
          >
            {items.map((item, i) => {
              if (item.type === "video") {
                const hasStarted = Boolean(startedSoundVideos[item.src]);
                return (
                  <div
                    key={item.src}
                    className="flex-none w-full h-full relative overflow-hidden flex items-center justify-center bg-[#11161f]"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Soft ambient backdrop eliminating harsh pitch-black bars on 9:16 videos */}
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
                          loop
                          playsInline
                          preload="metadata"
                          aria-label={item.alt}
                          onClick={openLightbox}
                          className="relative z-10 max-h-full max-w-full h-full object-contain drop-shadow-xl cursor-zoom-in"
                        />

                        <div className="absolute bottom-2.5 right-2.5 z-20 flex items-center gap-1.5">
                          {item.hasAudio && (
                            <button
                              type="button"
                              aria-pressed={loopUnmuted}
                              onClick={() => toggleLoopAudio(i)}
                              className={cn(
                                "inline-flex items-center gap-1.5 rounded border px-2 py-1 text-[11px] font-mono transition-colors",
                                loopUnmuted
                                  ? "bg-emerald-500/90 border-emerald-300/50 text-slate-950 font-semibold"
                                  : "bg-black/75 border-white/15 text-white hover:bg-black/90"
                              )}
                            >
                              {loopUnmuted ? (
                                <FaVolumeUp size={10} />
                              ) : (
                                <FaVolumeMute size={10} />
                              )}
                              <span>
                                {locale === "fr" ? "Son" : "Sound"}
                              </span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => setLoopVideoPaused((p) => !p)}
                            className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-black/75 px-2 py-1 text-[11px] font-mono text-white hover:bg-black/90 transition-colors"
                          >
                            {loopVideoPaused ? <FaPlay size={9} /> : <FaPause size={9} />}
                            <span>
                              {loopVideoPaused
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
                          controls={hasStarted}
                          playsInline
                          preload="none"
                          aria-label={item.alt}
                          className="relative z-10 max-h-full max-w-full h-full object-contain drop-shadow-2xl"
                        />

                        {!hasStarted && (
                          <button
                            type="button"
                            aria-label={`${locale === "fr" ? "Lire la vidéo" : "Play video"} : ${item.alt}`}
                            onClick={() => startInlineSoundVideo(i, item.src)}
                            className="group/play absolute inset-0 z-10 flex items-center justify-center bg-black/10 hover:bg-black/20 transition-colors"
                          >
                            <span className="size-14 rounded-full bg-black/75 border border-white/25 text-white shadow-2xl flex items-center justify-center transition-transform duration-200 group-hover/play:scale-105">
                              <FaPlay size={16} className="ml-0.5" />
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
                  className="flex-none w-full h-full"
                  style={{ position: "relative" }}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 52vw"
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

        {currentItem?.type === "video" && currentItem.caption && (
          <p className="mt-2 text-center text-[11px] font-mono text-muted-foreground">
            {currentItem.caption}
          </p>
        )}

        {items.length > 1 && (
          <div className="max-md:hidden">
            <button
              type="button"
              aria-label={locale === "fr" ? "Média précédent" : "Previous media"}
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-3.5 top-[calc(50%-14px)] z-20 -translate-y-1/2 bg-black/65 hover:bg-black/85 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
            >
              <FaChevronLeft size={13} />
            </button>
            <button
              type="button"
              aria-label={locale === "fr" ? "Média suivant" : "Next media"}
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-3.5 top-[calc(50%-14px)] z-20 -translate-y-1/2 bg-black/65 hover:bg-black/85 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
            >
              <FaChevronRight size={13} />
            </button>
          </div>
        )}

        {items.length > 1 && (
          <div className="mt-2 flex items-center justify-center gap-2">
            <div className="flex items-center gap-1.5">
              {items.map((item, i) => (
                <button
                  key={item.src}
                  type="button"
                  aria-label={`${projectName} (${i + 1}/${items.length})`}
                  onClick={() => {
                    setLoopUnmuted(false);
                    setCurrentIndex(i);
                    setAutoPaused(true);
                  }}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    i === currentIndex
                      ? "w-5 bg-primary"
                      : "w-2 bg-border hover:bg-muted-foreground"
                  )}
                />
              ))}
            </div>

            {!shouldReduceMotion && !isCurrentVideo && (
              <button
                type="button"
                onClick={() => setAutoPaused((p) => !p)}
                className="ml-1 inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-mono text-muted-foreground hover:text-primary transition-colors"
              >
                {autoPaused ? <FaPlay size={8} /> : <FaPause size={8} />}
                <span>Auto</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Native <dialog> lightbox supporting BOTH images & full-size videos */}
      <dialog
        ref={dialogRef}
        onClose={handleDialogClose}
        aria-labelledby={dialogTitleId}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[94vw] max-w-5xl rounded-lg border border-border bg-popover p-4 text-foreground shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-border">
          <h1 id={dialogTitleId} className="text-sm font-medium text-primary truncate">
            {currentItem?.alt ?? projectName}
          </h1>
          <form method="dialog">
            <button
              type="submit"
              autoFocus
              aria-label={locale === "fr" ? "Fermer l’aperçu" : "Close preview"}
              className="rounded-md bg-card hover:bg-accent/50 border border-border p-2 text-primary transition-colors"
            >
              <FaTimes size={14} />
            </button>
          </form>
        </div>

        <div className="relative mt-3 h-[76vh] w-full flex items-center justify-center bg-[#0b0e14] rounded-md overflow-hidden">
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
                className="relative z-10 max-h-full max-w-full h-full object-contain drop-shadow-2xl"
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
                className="absolute left-3 z-20 bg-black/65 hover:bg-black/85 text-white rounded-full p-2.5"
              >
                <FaChevronLeft size={16} />
              </button>
              <button
                type="button"
                aria-label={locale === "fr" ? "Suivant" : "Next"}
                onClick={() => {
                  setModalStartTime(0);
                  next();
                }}
                className="absolute right-3 z-20 bg-black/65 hover:bg-black/85 text-white rounded-full p-2.5"
              >
                <FaChevronRight size={16} />
              </button>
            </>
          )}
        </div>
      </dialog>
    </>
  );
};
