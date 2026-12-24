"use client";

import { useState } from "react";
import Image from "next/image";
import {
  showcaseFilters,
  showcaseProjects,
  type ShowcaseProject,
} from "@/data/showcase-projects";

function Cover({ project }: { project: ShowcaseProject }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative h-56 sm:h-64 lg:h-72 overflow-hidden bg-gradient-to-br from-[#141414] via-[#0a0a0a] to-[#160c06]">
      {/* Fallback wordmark (shown when the cover image is missing/fails) */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-3xl sm:text-4xl font-bold uppercase tracking-widest text-white/10 select-none">
          {project.name}
        </span>
      </div>

      {!failed && (
        <Image
          src={project.coverImage}
          alt={`${project.name} cover`}
          fill
          unoptimized
          onError={() => setFailed(true)}
          className="object-cover opacity-90"
        />
      )}

      {/* Scanline + gradient overlay */}
      <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.03)_0px,rgba(255,255,255,0.03)_1px,transparent_1px,transparent_4px)] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-90 pointer-events-none" />

      {/* Badge (top-left) */}
      {project.badge && (
        <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded border border-[#EB4100]/60 bg-[#030303]/80 px-2.5 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[#EB4100]" />
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#EB4100]">
            {project.badge}
          </span>
        </div>
      )}

      {/* Category (bottom-left) */}
      <div className="absolute bottom-4 left-4 text-[10px] font-medium uppercase tracking-widest text-[#EB4100]">
        {project.category}
      </div>
    </div>
  );
}

export function ShowcaseProjectsSection() {
  const [activeFilter, setActiveFilter] = useState(showcaseFilters[0]);

  const filteredProjects =
    activeFilter === "ALL"
      ? showcaseProjects
      : showcaseProjects.filter((p) => p.category === activeFilter);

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

        {/* Filter bar */}
        <div className="mt-8 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            {showcaseFilters.map((filter) => {
              const isActive = filter === activeFilter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-2 rounded-md text-[11px] sm:text-xs font-medium uppercase tracking-wider cursor-pointer transition-colors ${
                    isActive
                      ? "bg-[#EB4100] text-[#030303] font-semibold"
                      : "bg-transparent border border-white/10 text-[#EFEFEF]/60 hover:text-[#EFEFEF] hover:border-[#EB4100]/40"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-[#EFEFEF]/50">
            <span className="h-2 w-2 bg-[#EB4100]" />
            {filteredProjects.length} PROJECTS
          </div>
        </div>

        {/* Cards grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((p) => (
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl border border-white/10 bg-[#080808] overflow-hidden hover:border-[#EB4100]/60 hover:shadow-[0_0_28px_rgba(235,65,0,0.10)] transition-all duration-300 cursor-pointer"
            >
              <Cover project={p} />

              <div className="p-5 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-[#EFEFEF]">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm text-[#EFEFEF]/60 leading-relaxed line-clamp-2">
                  {p.description}
                </p>

                <div className="mt-5 pt-4 border-t border-white/5 grid grid-cols-3 gap-3">
                  {p.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="text-base sm:text-lg font-bold text-[#EB4100]">
                        {metric.value}
                      </div>
                      <div className="mt-0.5 text-[9px] sm:text-[10px] uppercase tracking-wider text-[#EFEFEF]/50">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
