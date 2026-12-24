"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { journeyItems, type JourneyItem } from "@/data/journey";

export function JourneySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = journeyItems.length;

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActiveIndex((i) => (i + 1) % total);
    }, 5000);
  }, [total]);

  useEffect(() => {
    if (!autoPlay) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }
    startTimer();
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [autoPlay, startTimer]);

  const handleTabClick = useCallback((index: number) => {
    setActiveIndex(index);
    setAutoPlay(false);
  }, []);

  const item = journeyItems[activeIndex];

  const tabClass = (index: number) =>
    `flex flex-col gap-1 px-4 py-3 rounded-lg border cursor-pointer transition-all duration-200 ${
      activeIndex === index
        ? "border-[#EB4100] bg-[#EB4100]/10 text-[#EFEFEF]"
        : "border-white/5 text-[#EFEFEF]/50 hover:border-[#EB4100]/40 hover:text-[#EFEFEF]"
    }`;

  return (
    <section id="journey" className="scroll-mt-8 bg-[#030303] relative py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 position-relative z-10">
        <div className="space-y-10">
          <div className="space-y-2">
            <span className="text-xs font-sans font-medium text-[#EB4100] tracking-wider uppercase">
              Experience
            </span>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white leading-tight">
              My <span className="text-[#EB4100]">Journey</span>
            </h2>
          </div>

          {/* Desktop: tabs left, detail right */}
          <div className="hidden lg:flex lg:gap-12 items-start">
            <div className="flex flex-col gap-3 w-full max-w-xs">
              {journeyItems.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabClick(index)}
                  aria-selected={activeIndex === index}
                  className={tabClass(index)}
                >
                  <span className="text-[10px] font-bold text-[#EB4100] tracking-tighter uppercase">
                    {item.number}
                  </span>
                  <span className="text-sm font-medium leading-tight">{item.role}</span>
                  <span className="text-xs text-[#EFEFEF]/50">
                    {item.company} · {item.period}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex-1 relative group">
              <div className="absolute inset-0 -z-10 rounded-2xl border border-white/5 bg-[#030303]/20" />
              <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-tr from-[#EB4100]/20 to-transparent blur-3xl pointer-events-none" />
              <div className="relative z-10 rounded-2xl p-6 sm:p-8 border border-white/10 bg-[#030303]/60 backdrop-blur-sm shadow-2xl shadow-black/40">
                <span className="absolute top-4 right-4 text-9xl font-black text-[#EB4100]/5 select-none pointer-events-none select-none">
                  {item.number}
                </span>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-bold text-[#EB4100] tracking-tighter uppercase">
                    {item.period}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-sans font-bold text-white leading-tight">
                  {item.role}
                </h3>
                <p className="text-sm text-[#EFEFEF]/60 leading-relaxed mt-3">
                  {item.description.join(" ")}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded text-[10px] font-medium text-[#EFEFEF]/70 border border-[#EB4100]/30 bg-[#EB4100]/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile/tablet: tabs on top, detail below */}
          <div className="lg:hidden space-y-6">
            <div className="flex gap-3 overflow-x-auto scrollbar-hidden pb-2">
              {journeyItems.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabClick(index)}
                  aria-selected={activeIndex === index}
                  className={`flex items-center gap-2 whitespace-nowrap px-4 py-2.5 rounded-lg border cursor-pointer transition-all duration-200 ${
                    activeIndex === index
                      ? "border-[#EB4100] bg-[#EB4100]/10 text-[#EFEFEF]"
                      : "border-white/5 text-[#EFEFEF]/50 hover:border-[#EB4100]/40 hover:text-[#EFEFEF]"
                  }`}
                >
                  <span className="text-[10px] font-bold text-[#EB4100] tracking-tighter uppercase">
                    {item.number}
                  </span>
                  <span className="text-xs font-medium">{item.role}</span>
                </button>
              ))}
            </div>

            <div className="relative group">
              <div className="absolute inset-0 -z-10 rounded-2xl border border-white/5 bg-[#030303]/20" />
              <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-tr from-[#EB4100]/20 to-transparent blur-3xl pointer-events-none" />
              <div className="relative z-10 rounded-2xl p-6 border border-white/10 bg-[#030303]/60 backdrop-blur-sm shadow-2xl shadow-black/40">
                <span className="absolute top-4 right-4 text-9xl font-black text-[#EB4100]/5 select-none pointer-events-none">
                  {item.number}
                </span>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-bold text-[#EB4100] tracking-tighter uppercase">
                    {item.period}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-sans font-bold text-white leading-tight">
                  {item.role}
                </h3>
                <p className="text-sm text-[#EFEFEF]/60 leading-relaxed mt-3">
                  {item.description.join(" ")}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded text-[10px] font-medium text-[#EFEFEF]/70 border border-[#EB4100]/30 bg-[#EB4100]/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
