"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ExternalLink,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { showcaseProjects } from "@/data/showcase-projects";

const ITEMS_PER_PAGE = 4;

export function ShowcaseProjectsSection() {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(showcaseProjects.length / ITEMS_PER_PAGE);
  const start = (page - 1) * ITEMS_PER_PAGE;
  const visibleProjects = showcaseProjects.slice(start, start + ITEMS_PER_PAGE);
  return (
    <section
      id="projects"
      className="scroll-mt-8 bg-[#030303] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#EB4100]" />
            <span className="text-xs font-sans font-medium text-[#EB4100] tracking-[0.2em] uppercase">
              Projects
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-bold text-white leading-tight">
            Professional <span className="text-[#EB4100]">Projects</span>
          </h2>
          <p className="text-sm sm:text-base font-sans text-[#EFEFEF]/60 leading-relaxed max-w-2xl">
            Real production work showcasing my software development
            contributions
          </p>
        </div>

        {/* Cards grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {visibleProjects.map((p) => (
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl border border-white/10 bg-[#080808] overflow-hidden hover:border-[#EB4100]/60 transition-all duration-300 cursor-pointer"
            >
              {/* Image area */}
              <div className="relative h-48 sm:h-56 lg:h-60 w-full overflow-hidden bg-[#0a0a0a]">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent pointer-events-none" />

                {/* Top-right arrow icon (hover on desktop, always on mobile) */}
                <span className="absolute top-3 right-3 flex items-center justify-center rounded-md border border-white/10 bg-black/40 backdrop-blur-sm p-1.5 text-[#EFEFEF]/70 opacity-100 md:opacity-0 md:group-hover:opacity-100 group-hover:text-[#EB4100] group-hover:border-[#EB4100]/50 transition-all duration-300">
                  <ExternalLink size={14} />
                </span>
              </div>

              {/* Body */}
              <div className="p-5 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-[#EFEFEF] group-hover:text-[#EB4100] transition-colors">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm text-[#EFEFEF]/60 leading-relaxed line-clamp-3">
                  {p.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] sm:text-[11px] px-2 py-0.5 rounded bg-[#EB4100]/10 text-[#EB4100]/90 border border-[#EB4100]/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-1 text-xs font-medium text-[#EB4100] opacity-80 group-hover:opacity-100">
                  View Live
                  <ArrowUpRight size={14} />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              aria-label="Previous page"
              className="w-9 h-9 rounded-md flex items-center justify-center border border-white/10 bg-white/5 text-[#EFEFEF]/60 hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={16} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (pageNumber) => (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => setPage(pageNumber)}
                  aria-label={`Go to page ${pageNumber}`}
                  aria-current={page === pageNumber ? "page" : undefined}
                  className={`w-9 h-9 rounded-md flex items-center justify-center border border-white/10 text-xs transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    page === pageNumber
                      ? "bg-[#EB4100] text-black font-bold"
                      : "bg-white/5 text-[#EFEFEF]/60 hover:bg-white/10"
                  }`}
                >
                  {pageNumber}
                </button>
              )
            )}

            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              aria-label="Next page"
              className="w-9 h-9 rounded-md flex items-center justify-center border border-white/10 bg-white/5 text-[#EFEFEF]/60 hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
