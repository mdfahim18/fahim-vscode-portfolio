"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ExternalLink,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  Code2,
} from "lucide-react";
import {
  showcaseProjects,
  type ShowcaseProject,
} from "@/data/showcase-projects";

const ITEMS_PER_PAGE = 4;

function ProjectModal({
  project,
  onClose,
}: {
  project: ShowcaseProject;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const keyHighlights = [...(project.features ?? []), ...(project.highlights ?? [])];

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="relative w-full max-w-2xl lg:max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#080808] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={project.name}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-lg border border-white/10 bg-black/40 hover:border-[#EB4100]/60 flex items-center justify-center text-[#EFEFEF]/70 hover:text-[#EB4100] cursor-pointer transition-colors"
        >
          <X size={16} />
        </button>

        {/* Image */}
        <div className="relative h-48 sm:h-64 w-full overflow-hidden rounded-t-2xl bg-[#0a0a0a]">
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover object-top"
            sizes="(max-width: 1024px) 100vw, 768px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6">
          {(project.year || project.role) && (
            <div className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#EB4100]">
              {[project.year, project.role].filter(Boolean).join(" · ")}
            </div>
          )}

          <h3 className="mt-1 text-xl sm:text-2xl font-bold text-[#EFEFEF]">
            {project.name}
          </h3>

          <p className="mt-3 text-sm text-[#EFEFEF]/70 leading-relaxed">
            {project.description}
          </p>

          {project.problem && (
            <div className="mt-5">
              <div className="text-xs uppercase tracking-widest text-[#EB4100]">
                Problem
              </div>
              <p className="mt-2 text-sm text-[#EFEFEF]/70 leading-relaxed">
                {project.problem}
              </p>
            </div>
          )}

          {keyHighlights.length > 0 && (
            <div className="mt-5">
              <div className="text-xs uppercase tracking-widest text-[#EB4100]">
                Key Highlights
              </div>
              <ul className="mt-2 space-y-1.5">
                {keyHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-[#EFEFEF]/70"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#EB4100]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.challenges && project.challenges.length > 0 && (
            <div className="mt-5">
              <div className="text-xs uppercase tracking-widest text-[#EB4100]">
                Challenges
              </div>
              <ul className="mt-2 space-y-1.5">
                {project.challenges.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-[#EFEFEF]/70"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#EB4100]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="text-[10px] sm:text-[11px] px-2 py-0.5 rounded bg-[#EB4100]/10 text-[#EB4100] border border-[#EB4100]/20"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#EB4100] hover:bg-[#c73700] text-black font-semibold px-5 py-2.5 text-sm w-full sm:w-auto transition-colors cursor-pointer"
            >
              View Live
              <ExternalLink size={16} />
            </a>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/15 text-[#EFEFEF] hover:border-[#EB4100]/60 px-5 py-2.5 text-sm w-full sm:w-auto transition-colors cursor-pointer"
              >
                View Code
                <Code2 size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ShowcaseProjectsSection() {
  const [page, setPage] = useState(1);
  const [selectedProject, setSelectedProject] =
    useState<ShowcaseProject | null>(null);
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
            <div
              key={p.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedProject(p)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedProject(p);
                }
              }}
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
                  View Details
                  <ArrowUpRight size={14} />
                </div>
              </div>
            </div>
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

      {/* Project details modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
