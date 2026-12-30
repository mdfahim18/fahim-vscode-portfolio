"use client";

import {
  ArrowRight,
  FileText,
  GitBranch,
  Code2,
  Sparkles,
} from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { useUIStore } from "@/store/ui-store";

export function ContactSection() {
  const setViewMode = useUIStore((s) => s.setViewMode);

  return (
    <section
      id="contact"
      className="scroll-mt-8 relative overflow-hidden bg-[#030303] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10 sm:w-16 bg-[#EB4100]/60" />
            <span className="text-xs uppercase tracking-widest text-[#EB4100]">
              Contact
            </span>
            <span className="h-px w-10 sm:w-16 bg-[#EB4100]/60" />
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-sans font-bold text-white">
            Let&apos;s <span className="text-[#EB4100]">Connect</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#EFEFEF]/60">
            Here are the best places to find me and follow my work.
          </p>
        </div>

        {/* Sub-bar */}
        <div className="mt-10 sm:mt-12 mb-6 flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 bg-[#EB4100]" />
          <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#EFEFEF]/60">
            Contacts &amp; Resources
          </span>
          <span className="flex-1 h-px bg-white/10" />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/mahmudulaminfahim/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col justify-between rounded-xl border border-white/10 bg-[#080808] p-5 sm:p-6 hover:border-[#EB4100]/60 transition-colors cursor-pointer"
          >
            <span className="absolute right-3 top-2 text-6xl sm:text-7xl font-black text-white/[0.03] select-none pointer-events-none">
              IN
            </span>
            <div>
              <div className="w-10 h-10 rounded-lg border border-[#EB4100]/30 bg-[#EB4100]/10 flex items-center justify-center text-[#EB4100] mb-5">
                <FaLinkedin className="w-5 h-5" />
              </div>
              <div className="text-[10px] uppercase tracking-widest text-[#EB4100]">
                LinkedIn
              </div>
              <div className="text-lg font-bold text-[#EFEFEF] mt-1">
                Mahmudul Amin Fahim
              </div>
              <div className="text-xs text-[#EFEFEF]/60 mt-1.5">
                Connect with me professionally
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] uppercase tracking-wider text-[#EFEFEF]/50 group-hover:text-[#EB4100] transition-colors">
              CONNECT_SECURELY
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </a>

          {/* Curriculum Vitae (highlighted) */}
          <div className="relative flex flex-col justify-between rounded-xl border border-[#EB4100]/40 bg-gradient-to-b from-[#EB4100]/[0.07] to-[#080808] p-5 sm:p-6 shadow-lg shadow-[#EB4100]/5">
            <span className="absolute right-3 top-2 text-6xl sm:text-7xl font-black text-white/[0.03] select-none pointer-events-none">
              CV
            </span>
            <div>
              <div className="w-10 h-10 rounded-lg border border-[#EB4100]/30 bg-[#EB4100]/10 flex items-center justify-center text-[#EB4100] mb-5">
                <FileText className="w-5 h-5" />
              </div>
              <div className="text-[10px] uppercase tracking-widest text-[#EB4100]">
                Curriculum Vitae
              </div>
              <div className="text-lg font-bold text-white mt-2">
                Want the classic CV too?
              </div>
              <div className="text-xs text-[#EFEFEF]/60 mt-1.5">
                No problem! Here is my full resume for you to check.
              </div>
            </div>
            <a
              href="/Fahim_Full_Stack_Resume_2026.pdf"
              download="Fahim_Full_Stack_Resume_2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#EB4100] hover:bg-[#c73700] text-black font-semibold text-xs sm:text-sm py-2.5 px-4 transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              Download Resume
            </a>
          </div>

          {/* GitHub */}
          <a
            href="https://github.com/mdfahim18"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col justify-between rounded-xl border border-white/10 bg-[#080808] p-5 sm:p-6 hover:border-[#EB4100]/60 transition-colors cursor-pointer"
          >
            <span className="absolute right-3 top-2 text-6xl sm:text-7xl font-black text-white/[0.03] select-none pointer-events-none">
              GH
            </span>
            <div>
              <div className="w-10 h-10 rounded-lg border border-[#EB4100]/30 bg-[#EB4100]/10 flex items-center justify-center text-[#EB4100] mb-5">
                <GitBranch className="w-5 h-5" />
              </div>
              <div className="text-[10px] uppercase tracking-widest text-[#EB4100]">
                GitHub
              </div>
              <div className="text-lg font-bold text-[#EFEFEF] mt-1">
                mdfahim18
              </div>
              <div className="text-xs text-[#EFEFEF]/60 mt-1.5">
                Explore my projects and code
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] uppercase tracking-wider text-[#EFEFEF]/50 group-hover:text-[#EB4100] transition-colors">
              BROWSE_REPOSITORIES
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </a>
        </div>

        {/* Open IDE banner */}
        <div className="mt-6 sm:mt-8 relative rounded-xl border border-white/10 bg-[#080808]/90 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <span className="absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-[#EB4100]/70 pointer-events-none" />
          <span className="absolute top-2 right-2 h-2.5 w-2.5 border-t border-r border-[#EB4100]/70 pointer-events-none" />
          <span className="absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-[#EB4100]/70 pointer-events-none" />
          <span className="absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-[#EB4100]/70 pointer-events-none" />

          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-lg border border-[#006EC7]/40 bg-[#041725] flex items-center justify-center text-[#006EC7] shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-base sm:text-lg font-bold text-white">
                Liked what you saw?
              </div>
              <div className="text-xs sm:text-sm text-[#EFEFEF]/60 mt-1">
                Explore the IDE version of this portfolio for an even more
                immersive experience!
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setViewMode("ide")}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-[#041725] hover:bg-[#006EC7] text-[#EFEFEF] hover:text-white border border-[#006EC7]/50 font-semibold text-xs sm:text-sm px-5 py-2.5 transition-colors cursor-pointer"
          >
            <Code2 className="w-4 h-4" />
            Open IDE
          </button>
        </div>
      </div>
    </section>
  );
}
