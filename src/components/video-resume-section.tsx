"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { videoParts, type VideoPart } from "@/data/videoResume";

function getVideoSource(url: string): { type: "youtube" | "mp4"; src: string } | null {
  if (!url) return null;
  if (url.includes("youtube.com/watch")) {
    const id = new URL(url).searchParams.get("v");
    return id ? { type: "youtube", src: `https://www.youtube.com/embed/${id}` } : null;
  }
  if (url.includes("youtu.be/")) {
    const id = url.split("youtu.be/")[1].split(/[?&]/)[0];
    return id ? { type: "youtube", src: `https://www.youtube.com/embed/${id}` } : null;
  }
  if (url.includes("/embed/")) return { type: "youtube", src: url };
  return { type: "mp4", src: url };
}

export function VideoResumeSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoEnded, setVideoEnded] = useState(false);
  const [duration, setDuration] = useState(Infinity);
  const [videoError, setVideoError] = useState(false);
  const [autoPlayNext, setAutoPlayNext] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const tabsRef = useRef<HTMLDivElement | null>(null);
  const tabsRafRef = useRef<number | null>(null);
  const [tabsScroll, setTabsScroll] = useState({ progress: 0, visible: 1 });
  const activePart: VideoPart = videoParts[activeIndex];
  const source = getVideoSource(activePart.videoUrl);

  const updateTabsScroll = useCallback(() => {
    const el = tabsRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setTabsScroll({
      progress:
        max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0,
      visible:
        el.scrollWidth > 0
          ? Math.min(1, el.clientWidth / el.scrollWidth)
          : 1,
    });
  }, []);

  const handleTabsScroll = () => {
    if (tabsRafRef.current !== null) return;
    tabsRafRef.current = requestAnimationFrame(() => {
      tabsRafRef.current = null;
      updateTabsScroll();
    });
  };

  useEffect(() => {
    const raf = requestAnimationFrame(updateTabsScroll);
    window.addEventListener("resize", updateTabsScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateTabsScroll);
      if (tabsRafRef.current !== null) {
        cancelAnimationFrame(tabsRafRef.current);
      }
    };
  }, [updateTabsScroll]);

  const activeOverlays =
    isPlaying && !videoEnded
      ? (activePart.overlays ?? []).filter(
          (o) =>
            currentTime >= o.start &&
            currentTime < o.end &&
            currentTime < duration
        )
      : [];

  const handleSelectPart = (index: number) => {
    setActiveIndex(index);
    setIsPlaying(false);
    setCurrentTime(0);
    setVideoEnded(false);
    setDuration(Infinity);
    setVideoError(false);
    setAutoPlayNext(false);
    videoRef.current?.pause();
  };

  const handleVideoEnded = () => {
    const isLast = activeIndex >= videoParts.length - 1;
    if (!isLast) {
      setAutoPlayNext(true);
      setActiveIndex(activeIndex + 1);
      setIsPlaying(true);
      setVideoEnded(false);
      setCurrentTime(0);
      setDuration(Infinity);
      setVideoError(false);
    } else {
      setAutoPlayNext(false);
      setActiveIndex(0);
      setIsPlaying(false);
      setVideoEnded(true);
      setCurrentTime(0);
      setDuration(Infinity);
      setVideoError(false);
    }
  };

  const handleVideoError = () => {
    setVideoError(true);
  };

  useEffect(() => {
    if (isPlaying && autoPlayNext) {
      const t = setTimeout(() => {
        videoRef.current?.play().catch(() => {});
        setAutoPlayNext(false);
      }, 50);
      return () => clearTimeout(t);
    }
  }, [activeIndex, isPlaying, autoPlayNext]);

  useEffect(() => {
    if (activePart.videoUrl.includes(" ")) {
      console.warn(
        `Video URL contains spaces and may fail to load: "${activePart.videoUrl}"`
      );
    }
  }, [activePart.videoUrl]);

  const tabClass = (isActive: boolean) =>
    `shrink-0 flex flex-col gap-1 rounded-xl border p-4 text-left cursor-pointer transition-colors ${
      isActive
        ? "border-[#EB4100] bg-[#EB4100]/10"
        : "border-white/10 bg-[#080808] hover:border-[#EB4100]/40"
    }`;

  return (
    <section
      id="video-resume"
      className="scroll-mt-20 bg-[#030303] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#EB4100]" />
            <span className="text-xs font-sans font-medium text-[#EB4100] tracking-[0.2em] uppercase">
              Video Resume
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-bold text-white leading-tight">
            My Story <span className="text-[#EB4100]">in 4 Short Parts</span>
          </h2>
          <p className="text-sm sm:text-base font-sans text-[#EFEFEF]/60 leading-relaxed max-w-2xl">
            A quick walkthrough of what I do, what I&apos;m building, and where
            I&apos;m heading.
          </p>
        </div>

        <div className="mt-10 lg:grid lg:grid-cols-[320px_1fr] lg:gap-8">
          {/* Mobile/tablet: horizontal scrollable tabs */}
          <div
            ref={tabsRef}
            role="tablist"
            aria-label="Video resume parts"
            onScroll={handleTabsScroll}
            className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 sm:-mx-6 sm:px-6 scroll-pl-4 sm:scroll-pl-6 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden lg:hidden"
          >
            {videoParts.map((part, index) => (
              <button
                key={part.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                onClick={() => handleSelectPart(index)}
                className={`${tabClass(index === activeIndex)} w-[220px] shrink-0 snap-start`}
              >
                <span
                  className={`text-[10px] font-bold tracking-tighter ${
                    index === activeIndex ? "text-[#EB4100]" : "text-[#EFEFEF]/40"
                  }`}
                >
                  {part.number}
                </span>
                <span
                  className={`text-sm font-semibold ${
                    index === activeIndex ? "text-[#EFEFEF]" : "text-[#EFEFEF]/70"
                  }`}
                >
                  {part.title}
                </span>
                <span className="text-xs text-[#EFEFEF]/50 leading-snug">
                  {part.description}
                </span>
              </button>
            ))}
          </div>

          {/* Mobile/tablet: custom scroll progress bar */}
          <div
            aria-hidden="true"
            className="relative mt-1 mb-1 h-[3px] w-full overflow-hidden rounded-full bg-white/10 lg:hidden"
          >
            <div
              className="absolute top-0 h-full rounded-full bg-[#EB4100]"
              style={{
                width: `${tabsScroll.visible * 100}%`,
                left: `${tabsScroll.progress * (1 - tabsScroll.visible) * 100}%`,
              }}
            />
          </div>

          {/* Desktop: vertical tab list */}
          <div
            role="tablist"
            aria-label="Video resume parts"
            className="hidden lg:flex lg:flex-col gap-3"
          >
            {videoParts.map((part, index) => (
              <button
                key={part.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                onClick={() => handleSelectPart(index)}
                className={`${tabClass(index === activeIndex)} flex items-start gap-3`}
              >
                <span
                  aria-hidden="true"
                  className={`mt-1 h-8 w-0.5 shrink-0 rounded-full ${
                    index === activeIndex ? "bg-[#EB4100]" : "bg-white/10"
                  }`}
                />
                <span className="flex flex-col gap-1">
                  <span
                    className={`text-[10px] font-bold tracking-tighter ${
                      index === activeIndex
                        ? "text-[#EB4100]"
                        : "text-[#EFEFEF]/40"
                    }`}
                  >
                    {part.number}
                  </span>
                  <span
                    className={`text-sm font-semibold ${
                      index === activeIndex
                        ? "text-[#EFEFEF]"
                        : "text-[#EFEFEF]/70"
                    }`}
                  >
                    {part.title}
                  </span>
                  <span className="text-xs text-[#EFEFEF]/50 leading-snug">
                    {part.description}
                  </span>
                </span>
              </button>
            ))}
          </div>

          {/* Player + description */}
          <div className="mt-6 lg:mt-0">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-[#080808]">
              {/* Corner accents */}
              <span className="absolute top-2 left-2 z-20 h-3 w-3 border-t border-l border-[#EB4100]/60 pointer-events-none" />
              <span className="absolute bottom-2 right-2 z-20 h-3 w-3 border-b border-r border-[#EB4100]/60 pointer-events-none" />

              {source === null ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#EB4100]/50 bg-[#EB4100]/10 text-[#EB4100]">
                    <Play size={24} className="ml-0.5" fill="currentColor" />
                  </span>
                  <span className="text-sm font-medium text-[#EFEFEF]/70">
                    Video coming soon
                  </span>
                  <span className="text-xs text-[#EFEFEF]/40 px-4">
                    {activePart.number} · {activePart.title}
                  </span>
                </div>
              ) : source.type === "youtube" ? (
                <iframe
                  key={source.src}
                  src={source.src}
                  title={activePart.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              ) : (
                <>
                  {activePart.bannerImage && !isPlaying && (
                    <div
                      className="absolute inset-0 z-10 cursor-pointer"
                      onClick={() => setIsPlaying(true)}
                    >
                      <img
                        src={activePart.bannerImage}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40" />
                      <div className="relative z-10 flex h-full flex-col items-center justify-center gap-3 px-5 sm:px-8 text-center">
                        <span className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] text-[#EB4100] uppercase">
                          Video Resume
                        </span>
                        <h3 className="text-lg sm:text-2xl font-bold text-[#EFEFEF] leading-tight">
                          {activePart.bannerTitle ?? activePart.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#EFEFEF]/70 max-w-lg leading-relaxed">
                          {activePart.bannerSubtitle ??
                            activePart.description}
                        </p>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsPlaying(true);
                          }}
                          className="mt-1 inline-flex items-center justify-center gap-2 rounded-md bg-[#EB4100] hover:bg-[#c73700] text-black font-semibold px-5 py-3 text-sm cursor-pointer w-full sm:w-auto"
                        >
                          <Play className="w-4 h-4" fill="currentColor" /> Play
                          Video
                        </button>
                      </div>
                    </div>
                  )}

                  {(isPlaying || !activePart.bannerImage) && (
                    <>
                      <video
                        key={source.src}
                        ref={videoRef}
                        src={activePart.videoUrl}
                        controls
                        autoPlay
                        playsInline
                        onTimeUpdate={(e) =>
                          setCurrentTime(e.currentTarget.currentTime)
                        }
                        onLoadedMetadata={(e) =>
                          setDuration(e.currentTarget.duration)
                        }
                        onEnded={handleVideoEnded}
                        onPlay={() => setVideoEnded(false)}
                        onError={handleVideoError}
                        onLoadedData={() => setVideoError(false)}
                        className="w-full h-full object-cover bg-black"
                      />
                      {videoError && activePart.videoUrl && (
                        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/80 p-4 text-center">
                          <p className="text-sm text-[#EFEFEF]/80">
                            Video failed to load. Check that
                            /public/videos/part-1.mp4 exists.
                          </p>
                        </div>
                      )}
                    </>
                  )}
                </>
              )}

              {activeOverlays.map((o, i) => (
                <img
                  key={i}
                  src={o.image}
                  alt={o.caption || "overlay"}
                  className="pointer-events-none absolute z-10 h-auto max-h-none object-contain transition-opacity duration-200"
                  style={{
                    left: `${o.position?.x ?? 50}%`,
                    top: `${o.position?.y ?? 50}%`,
                    width: `${o.position?.width ?? 100}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                />
              ))}
            </div>

            <div className="mt-4">
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-tighter text-[#EB4100] uppercase">
                {activePart.number}
              </div>
              <h3 className="mt-1 text-lg sm:text-xl font-bold text-[#EFEFEF]">
                {activePart.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#EFEFEF]/60 leading-relaxed">
                {activePart.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
