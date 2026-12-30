"use client";

import { useEffect, useRef, useState } from "react";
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
  const [currentTime, setCurrentTime] = useState(0);
  const [videoError, setVideoError] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [duration, setDuration] = useState(Infinity);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const activePart: VideoPart = videoParts[activeIndex];
  const source = getVideoSource(activePart.videoUrl);

  const activeOverlay =
    !videoEnded &&
    activePart.overlays?.find(
      (o) =>
        currentTime >= o.start &&
        currentTime < o.end &&
        currentTime < duration
    );

  const selectPart = (index: number) => {
    setActiveIndex(index);
    setCurrentTime(0);
    setVideoError(false);
    setVideoEnded(false);
    setDuration(Infinity);
    videoRef.current?.pause();
  };

  const handleVideoError = () => {
    setVideoError(true);
  };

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
            role="tablist"
            aria-label="Video resume parts"
            className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 lg:hidden"
          >
            {videoParts.map((part, index) => (
              <button
                key={part.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                onClick={() => selectPart(index)}
                className={`${tabClass(index === activeIndex)} min-w-[220px]`}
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
                onClick={() => selectPart(index)}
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
              <span className="absolute top-2 left-2 z-10 h-3 w-3 border-t border-l border-[#EB4100]/60 pointer-events-none" />
              <span className="absolute bottom-2 right-2 z-10 h-3 w-3 border-b border-r border-[#EB4100]/60 pointer-events-none" />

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
                  <video
                    key={source.src}
                    ref={videoRef}
                    src={activePart.videoUrl}
                    controls
                    playsInline
                    preload="metadata"
                    onTimeUpdate={(e) =>
                      setCurrentTime(e.currentTarget.currentTime)
                    }
                    onError={handleVideoError}
                    onLoadedData={() => setVideoError(false)}
                    onLoadedMetadata={(e) =>
                      setDuration(e.currentTarget.duration)
                    }
                    onEnded={() => setVideoEnded(true)}
                    onPlay={() => setVideoEnded(false)}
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

              {activeOverlay && (
                <img
                  src={activeOverlay.image}
                  alt={activeOverlay.caption || "overlay"}
                  className="pointer-events-none absolute z-10 h-auto object-contain"
                  style={{
                    left: `${activeOverlay.position?.x ?? 50}%`,
                    top: `${activeOverlay.position?.y ?? 50}%`,
                    width: `${activeOverlay.position?.width ?? 100}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                />
              )}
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
