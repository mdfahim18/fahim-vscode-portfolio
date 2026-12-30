"use client";

import { useMemo, useState } from "react";
import {
  Search,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Star,
  GitFork,
  Eye,
  ExternalLink,
} from "lucide-react";
import { projects, projectFilters } from "@/data/projects";

const ITEMS_PER_PAGE = 6;

export function ProjectsSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [sortBy, setSortBy] = useState<"stars" | "newest">("stars");
  const [page, setPage] = useState(1);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = projects.filter((p) => {
      const matchesFilter =
        activeFilter === "All" ||
        p.stack.some((s) => s.toLowerCase() === activeFilter.toLowerCase());
      const matchesSearch =
        query === "" ||
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.tags.some((t) => t.toLowerCase().includes(query));
      return matchesFilter && matchesSearch;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "newest") return b.id - a.id;
      return b.stars - a.stars;
    });
  }, [searchQuery, activeFilter, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProjects.length / ITEMS_PER_PAGE)
  );
  const currentPage = Math.min(page, totalPages);
  const visibleProjects = filteredProjects.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <section
      id="repositories"
      className="scroll-mt-8 bg-[#030303] relative py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {/* Heading */}
          <div className="space-y-2">
            <span className="text-xs font-sans font-medium text-[#EB4100] tracking-wider uppercase">
              Github Repos
            </span>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white leading-tight">
              Open Source <span className="text-[#EB4100]">Repositories</span>
            </h2>
            <p className="text-[#EFEFEF]/60 text-sm sm:text-base font-sans leading-relaxed">
              Public repositories, personal builds and experiments from GitHub.
            </p>
          </div>

          {/* Search + Sort */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#EFEFEF]/40 pointer-events-none"
              />
              <input
                type="text"
                placeholder="Search projects, tags..."
                aria-label="Search projects"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                className="w-full pl-10 pr-10 py-2.5 bg-[#0a0a0a]/60 border border-white/10 rounded-lg text-sm text-[#EFEFEF] placeholder:text-[#EFEFEF]/40 font-sans focus:outline-none focus:border-[#EB4100]/60 transition-colors"
              />
              {searchQuery.trim().length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setPage(1);
                  }}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#EFEFEF]/40 hover:text-[#EB4100] cursor-pointer transition-colors"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="relative sm:w-44 shrink-0">
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as "stars" | "newest");
                  setPage(1);
                }}
                aria-label="Sort projects"
                className="w-full appearance-none cursor-pointer bg-[#0a0a0a]/60 border border-[#EB4100]/40 rounded-lg pl-3 pr-9 py-2.5 text-sm text-[#EFEFEF] font-sans focus:outline-none focus:border-[#EB4100] transition-colors"
              >
                <option value="stars" className="bg-[#0a0a0a] text-[#EFEFEF]">
                  Most Stars
                </option>
                <option value="newest" className="bg-[#0a0a0a] text-[#EFEFEF]">
                  Newest
                </option>
              </select>
              <ChevronDown
                size={16}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#EB4100] pointer-events-none"
              />
            </div>
          </div>

          {/* Filter pills */}
          <div className="flex items-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-4 px-4 sm:mx-0 sm:px-0 pb-1">
            {projectFilters.map((filter) => {
              const isActive = filter === activeFilter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter);
                    setPage(1);
                  }}
                  className={`shrink-0 flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-sans font-medium cursor-pointer transition-colors ${
                    isActive
                      ? "border-[#EB4100] bg-[#EB4100] text-[#030303]"
                      : "border-white/10 bg-[#0a0a0a]/60 text-[#EFEFEF]/60 hover:border-[#EB4100]/40 hover:text-[#EFEFEF]"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                  {filter}
                </button>
              );
            })}
          </div>

          {/* Count */}
          <p className="text-xs font-sans text-[#EFEFEF]/50">
            {filteredProjects.length} projects found
          </p>

          {/* Project cards grid / empty state */}
          {filteredProjects.length === 0 ? (
            <p className="text-sm font-sans text-[#EFEFEF]/50 py-8 text-center">
              No projects found matching your search.
            </p>
          ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleProjects.map((p) => (
              <a
                key={p.id}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-xl border border-white/10 bg-[#080808] p-5 hover:border-[#EB4100]/50 transition-colors cursor-pointer"
              >
                {/* Top row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#ef4444]" />
                    <span className="h-2 w-2 rounded-full bg-[#eab308]" />
                    <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-[#EFEFEF]/60">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: p.languageColor }}
                    />
                    <span>{p.language}</span>
                  </div>
                </div>

                {/* Title row */}
                <div className="mt-3 flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-bold text-[#EFEFEF]">
                      {p.name}
                    </span>
                    {p.status?.toLowerCase() === "popular" && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#EB4100]/15 text-[#EB4100] border border-[#EB4100]/30 uppercase tracking-wide">
                        Popular
                      </span>
                    )}
                  </div>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded border border-white/10 text-[#EFEFEF]/50 opacity-100 md:opacity-0 md:group-hover:opacity-100 group-hover:text-[#EB4100] group-hover:border-[#EB4100]/50 transition-opacity">
                    <ExternalLink size={12} />
                  </span>
                </div>

                {/* Description */}
                <p className="mt-2 text-xs text-[#EFEFEF]/60 line-clamp-2 leading-relaxed">
                  {p.description}
                </p>

                {/* Tags */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-2 py-0.5 rounded bg-[#EB4100]/10 text-[#EB4100]/90 border border-[#EB4100]/20"
                    >
                      #{tag}
                    </span>
                  ))}
                  {p.tags.length > 3 && (
                    <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-[#EFEFEF]/50 border border-white/10">
                      +{p.tags.length - 3}
                    </span>
                  )}
                </div>

                {/* Footer stats */}
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between gap-2 text-[11px] text-[#EFEFEF]/60">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Star size={12} />
                      {p.stars}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork size={12} />
                      {p.forks}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye size={12} />
                      {p.watchers}
                    </span>
                  </div>
                  <span className="shrink-0">
                    {p.size} · {p.updated}
                  </span>
                </div>
              </a>
            ))}
          </div>
          )}

          {/* Pagination */}
          <div className="mt-8 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="w-8 h-8 flex items-center justify-center rounded-md bg-white/5 text-[#EFEFEF]/60 hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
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
                  aria-current={currentPage === pageNumber ? "page" : undefined}
                  className={`w-8 h-8 flex items-center justify-center rounded-md text-xs transition-colors cursor-pointer ${
                    currentPage === pageNumber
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
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="w-8 h-8 flex items-center justify-center rounded-md bg-white/5 text-[#EFEFEF]/60 hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
