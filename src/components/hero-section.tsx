"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section id="home" className="scroll-mt-8 bg-[#030303] relative min-h-[600px] pt-24 sm:pt-28 lg:pt-32 pb-16 sm:py-20 lg:py-24 overflow-hidden">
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

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-bold text-white leading-tight">
              Hi, I'm{" "}
              <span className="block text-[#EB4100]">Mahmudul Amin Fahim</span>
            </h2>

            <p className="text-[#EFEFEF]/60 text-sm sm:text-base font-sans leading-relaxed max-w-lg">
              I build production-grade web apps with Next.js &amp; TypeScript.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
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
          <div className="relative flex justify-center">
            <div className="relative inline-block overflow-visible">
              <div className="absolute inset-0 rounded-2xl border border-white/5 bg-[#030303]/20 pointer-events-none -z-10 w-full h-full max-w-md" />
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-[#EB4100]/40 to-transparent blur-3xl opacity-60 pointer-events-none" />
              <Image
                src="/my-hero-phone.png"
                alt="Mahmudul Amin Fahim"
                width={400}
                height={600}
                className="rounded-2xl shadow-2xl shadow-[#EB4100]/20 object-cover w-full max-w-md -translate-y-2 sm:-translate-y-3 lg:-translate-y-4 z-0"
                priority
              />
            </div>

            <div className="hidden lg:block absolute bottom-8 left-1/2 -translate-x-1/2">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#030303] border border-[#EB4100]/50 text-[#EFEFEF] text-xs font-medium shadow-lg shadow-black/40">
                START YOUR JOURNEY!
                <span className="w-0.5 h-0.5 rounded-full bg-[#EB4100]" />
                Scroll to get to know me
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative orange glow behind content */}
      <div className="absolute top-[12%] left-[18%] w-[700px] h-[700px] bg-[#EB4100]/12 rounded-full blur-[160px] pointer-events-none -z-10" aria-hidden="true" />
    </section>
  );
}
