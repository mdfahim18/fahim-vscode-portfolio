"use client";

import { Star, GitBranch, Folder, Eye } from "lucide-react";
import { githubProfile, githubLanguages } from "@/data/github";

const statCards = [
  {
    icon: Star,
    label: "Total Stars",
    value: githubProfile.totalStars,
  },
  {
    icon: GitBranch,
    label: "Total Forks",
    value: githubProfile.totalForks,
  },
  {
    icon: Folder,
    label: "Repositories",
    value: githubProfile.repositories,
  },
  {
    icon: Eye,
    label: "Watchers",
    value: githubProfile.watchers,
  },
];

export function GithubSection() {
  return (
    <section
      id="github"
      className="scroll-mt-20 bg-[#030303] relative py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 position-relative z-10">
        <div className="space-y-10">
          <div className="space-y-2">
            <span className="text-xs font-sans font-medium text-[#EB4100] tracking-wider uppercase">
              Github
            </span>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white leading-tight">
              Code <span className="text-[#EB4100]">Dashboard</span>
            </h2>
            <p className="text-[#EFEFEF]/60 text-sm sm:text-base font-sans leading-relaxed">
              Explore my main projects, contributions and code highlights.
            </p>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {statCards.map((card) => (
              <div
                key={card.label}
                className="rounded-xl border border-white/10 bg-[#030303] p-4 sm:p-5 shadow-sm shadow-black/20"
              >
                <div className="flex items-center gap-2 mb-3">
                  <card.icon className="h-5 w-5 text-[#EB4100]" />
                  <span className="text-[10px] uppercase font-medium text-[#EFEFEF]/50 tracking-tighter">
                    {card.label}
                  </span>
                </div>
                <span className="text-2xl sm:text-3xl font-sans font-bold text-white leading-none">
                  {card.value}
                </span>
              </div>
            ))}
          </div>

          {/* Two-column area: languages + placeholder */}
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Left: Languages card */}
            <div className="rounded-xl border border-white/10 bg-[#030303] p-5 sm:p-6 shadow-sm shadow-black/20">
              <h3 className="text-sm font-sans font-bold text-[#EFEFEF] mb-5">
                Most Used Languages
              </h3>
              <div className="space-y-3">
                {githubLanguages.map((lang) => (
                  <div key={lang.name} className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-[#EB4100]" />
                    <span className="text-sm text-[#EFEFEF] font-sans w-12 shrink-0">
                      {lang.name}
                    </span>
                    <div className="flex-1 h-1.5 bg-[#EFEFEF]/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#EB4100] rounded-full"
                        style={{ width: `${lang.percent}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-[#EFEFEF] w-8 shrink-0 text-right">
                      {lang.percent}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Placeholder card */}
            <div className="rounded-xl border border-white/10 bg-[#030303] p-5 sm:p-6 shadow-sm shadow-black/20 min-h-[200px] flex flex-col justify-center items-center">
              <div className="flex flex-col items-center gap-2 text-center">
                <span className="text-[10px] font-medium text-[#EB4100] tracking-tighter uppercase">
                  radar.scan
                </span>
                <span className="text-xs text-[#EFEFEF]/50 font-sans uppercase tracking-widest">
                  placeholder
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
