"use client";

import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";

export function HeroSection() {
  return (
    <section id="home" className="scroll-mt-8 bg-[#030303] relative min-h-[600px] pt-24 sm:pt-28 lg:pt-32 pb-16 sm:py-20 lg:py-24 overflow-hidden">
      {/* Comet-like ambient background (fades out before the next section) */}
      <div
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden [mask-image:linear-gradient(to_bottom,black_55%,transparent_100%)]"
        aria-hidden="true"
      >
        {/* Elongated comet body sweeping from upper-left toward the portrait */}
        <div className="absolute -top-[12%] left-[2%] h-[420px] w-[80%] rotate-[8deg] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(234,67,0,0.18)_0%,rgba(255,140,0,0.08)_38%,transparent_72%)] blur-[70px]" />
        {/* Brighter comet head above the heading */}
        <div className="absolute top-[2%] left-[6%] h-[220px] w-[300px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,140,0,0.14)_0%,rgba(234,67,0,0.06)_45%,transparent_75%)] blur-[50px]" />
        {/* Faint purple tint on the right */}
        <div className="absolute top-[6%] right-[-8%] h-[70%] w-[46%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(90,50,140,0.08)_0%,transparent_70%)] blur-[90px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 position-relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#EB4100]" />
              <span className="text-xs font-sans font-medium text-[#EB4100] tracking-wider border border-[#EB4100]/30 px-2 py-0.5 rounded">
                SOFTWARE ENGINEER
              </span>
            </div>

            <h2 className="font-sans">
              <span className="block text-base sm:text-lg font-normal text-[#EFEFEF]/50 mb-1">
                Hi, I&apos;m
              </span>
              <span className="block text-5xl sm:text-6xl lg:text-7xl font-bold text-[#e5e5e5] leading-[0.95] tracking-tight">
                Mahmudul
              </span>
              <span className="block text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight bg-gradient-to-r from-[#ea4300] via-[#ff8c00] to-[#ffb800] bg-clip-text text-transparent whitespace-nowrap pb-1">
                Amin Fahim
              </span>
            </h2>

            <p className="text-[#EFEFEF]/60 text-sm sm:text-base font-sans leading-relaxed max-w-lg">
              I build production-grade web apps with Next.js &amp; TypeScript.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 w-full sm:w-auto">
              <button
                type="button"
                className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 text-sm font-medium text-[#030303] bg-[#EB4100] hover:bg-[#c73700] rounded-md transition-colors"
              >
                Contact Me <ArrowRight size={18} className="ml-1" />
              </button>
              <a
                href="#journey"
                className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 text-sm font-medium text-[#EFEFEF] border border-[#EFEFEF]/20 hover:border-[#EB4100]/60 hover:text-[#EB4100] rounded-md transition-colors bg-transparent cursor-pointer"
              >
                Know Me Better
              </a>
              <a
                href="#video-resume"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#EB4100]/60 text-[#EFEFEF] hover:border-[#EB4100] hover:text-[#EB4100] text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2.5 transition-colors cursor-pointer w-full sm:w-auto"
              >
                <Play size={14} fill="currentColor" />
                Watch Video Resume
              </a>
            </div>

            <div className="mt-8 sm:mt-10 grid grid-cols-3 gap-6 pt-6 border-t border-white/5">
              <div className="text-center">
                <span className="block text-2xl font-bold text-[#EFEFEF]">74+</span>
                <span className="text-xs text-[#EFEFEF]/40">Repositories</span>
              </div>
              <div className="text-center">
                <span className="block text-2xl font-bold text-[#EFEFEF]">2+</span>
                <span className="text-xs text-[#EFEFEF]/40">GitHub Stars</span>
              </div>
              <div className="text-center">
                <span className="block text-2xl font-bold text-[#EFEFEF]">3+</span>
                <span className="text-xs text-[#EFEFEF]/40">Years Experience</span>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="relative flex justify-center w-full">
            <div className="relative isolate w-full max-w-md mx-auto">
              {/* Faint orbit rings + tiny glowing dots behind the head */}
              <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
                <div className="absolute left-1/2 top-[20%] h-[130px] w-[330px] sm:w-[420px] lg:w-[470px] -translate-x-1/2 -translate-y-1/2 rotate-[-16deg] rounded-[50%] border border-[#EB4100]/20 shadow-[0_0_16px_rgba(234,67,0,0.10)]" />
                <div className="absolute left-1/2 top-[22%] h-[100px] w-[260px] sm:w-[330px] lg:w-[380px] -translate-x-1/2 -translate-y-1/2 rotate-[14deg] rounded-[50%] border border-[#FF8C00]/15" />
                <span className="absolute left-[8%] top-[17%] h-1 w-1 rounded-full bg-[#FFB800] shadow-[0_0_10px_2px_rgba(255,140,0,0.55)]" />
                <span className="absolute right-[10%] top-[12%] h-1.5 w-1.5 rounded-full bg-[#FF8C00] shadow-[0_0_12px_3px_rgba(255,140,0,0.5)]" />
                <span className="absolute right-[18%] top-[27%] h-1 w-1 rounded-full bg-[#FFB800] shadow-[0_0_8px_2px_rgba(255,180,0,0.5)]" />
                <span className="absolute left-[14%] top-[28%] h-1 w-1 rounded-full bg-[#EA4300] shadow-[0_0_8px_2px_rgba(234,67,0,0.5)]" />
              </div>

              {/* Visual stack height = photo height; box sits at the bottom, photo fills the stack */}
              <div className="relative h-[435px] sm:h-[493px] lg:h-[540px]">
                {/* Box = separate background layer behind the photo; top edge at ear level */}
                <div className="absolute inset-x-0 bottom-0 h-[300px] sm:h-[340px] lg:h-[372px]">
                  {/* Soft orange glow behind the box */}
                  <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#EB4100]/40 via-[#EB4100]/10 to-transparent blur-3xl opacity-60 pointer-events-none" />
                  {/* Box background: dark subtle gradient + thin border */}
                  <div className="absolute inset-0 rounded-2xl border border-white/10 bg-gradient-to-b from-[#0b0b0b] via-[#080808] to-[#030303] shadow-2xl shadow-black/50 pointer-events-none" />
                </div>

                {/* Cutout image: ~145% of box height, bottom-anchored; sides/bottom clipped with the box corners */}
                <div className="absolute inset-0 z-10 [clip-path:inset(0_0_0_0_round_0_0_20px_20px)]">
                  <Image
                    src="/profile-cutout.png"
                    alt="Mahmudul Amin Fahim"
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, 448px"
                    className="object-cover [object-position:82%_100%] select-none pointer-events-none drop-shadow-[0_10px_28px_rgba(0,0,0,0.55)]"
                  />
                  {/* Soft bottom fade blending the cutout into the box */}
                  <div className="absolute inset-x-0 bottom-0 h-20 sm:h-24 bg-gradient-to-t from-[#030303] via-[#030303]/80 to-transparent pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#030303] border border-[#EB4100]/50 text-[#EFEFEF] text-xs font-medium shadow-lg shadow-black/40">
                START YOUR JOURNEY!
                <span className="w-0.5 h-0.5 rounded-full bg-[#EB4100]" />
                Scroll to get to know me
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
