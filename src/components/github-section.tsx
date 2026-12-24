"use client";

import { Star, Folder, Eye } from "lucide-react";
import { githubProfile, githubLanguages } from "@/data/github";

const statCards = [
  {
    icon: Star,
    label: "Total Stars",
    value: githubProfile.totalStars,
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
      className="scroll-mt-20 bg-[#030303] relative py-16 sm:py-20 lg:py-24"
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
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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

            {/* Right: Radar scan card */}
            <div className="rounded-xl border border-white/10 bg-[#030303] p-5 sm:p-6 shadow-sm shadow-black/20 flex flex-col">
              {/* Header row */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="flex gap-1">
                    <div className="h-2 w-2 rounded-full bg-red-500" />
                    <div className="h-2 w-2 rounded-full bg-yellow-500" />
                    <div className="h-2 w-2 rounded-full bg-green-500" />
                  </div>
                  <span className="text-[10px] font-medium text-[#EB4100] tracking-tighter uppercase">
                    radar.scan
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-[#22c55e]" />
                  <span className="text-[10px] font-medium text-[#EFEFEF]/40 uppercase tracking-widest">
                    5 nodes
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-medium text-[#030303] bg-[#22c55e]">
                    SCAN
                  </span>
                </div>
              </div>

              {/* Radar visual */}
              <div className="flex-1 relative flex items-center justify-center">
                <div className="relative w-full max-w-[240px] max-h-[240px] shrink-0 aspect-[1]">
                  {/* Radial fade */}
                  <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,_rgba(34,197,94,0.10)_0%_,rgba(34,197,94,0.02)_40%_,transparent_70%)]" />

                  {/* Concentric rings */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-full h-full rounded-full border-[#22c55e]/15 border-2" />
                    <div className="w-[75%] h-[75%] rounded-full border-[#22c55e]/10" />
                    <div className="w-[50%] h-[50%] rounded-full border-[#22c55e]/10" />
                    <div className="w-[25%] h-[25%] rounded-full border-[#22c55e]/5" />
                  </div>

                  {/* Crosshair */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-px h-full bg-[#22c55e]/20" />
                    <div className="h-px w-full bg-[#22c55e]/20" />
                  </div>

                  {/* Rotating sweep wedge */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="w-full h-full rounded-full"
                      style={{
                        background:
                          'conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(34,197,94,0.35) 40deg, transparent 90deg)',
                        animation: 'spin 4s linear infinite',
                      }}
                    />
                  </div>

                  {/* Center dot */}
                  <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#22c55e]"
                    style={{
                      boxShadow: '0 0 10px rgba(34,197,94,0.8)',
                    }}
                  />

                  {/* 5 pulsing nodes */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="absolute top-[20%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#22c55e]"
                      style={{
                        animation: 'radarPulse 2s ease-in-out infinite',
                        animationDelay: '0s',
                      }}
                    />
                    <div
                      className="absolute top-[30%] right-[20%] -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#22c55e]"
                      style={{
                        animation: 'radarPulse 2s ease-in-out infinite',
                        animationDelay: '0.8s',
                      }}
                    />
                    <div
                      className="absolute bottom-[30%] right-[30%] -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#EB4100]"
                      style={{
                        animation: 'radarPulse 2s ease-in-out infinite',
                        animationDelay: '1.6s',
                      }}
                    />
                    <div
                      className="absolute bottom-[20%] left-[30%] -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#22c55e]"
                      style={{
                        animation: 'radarPulse 2s ease-in-out infinite',
                        animationDelay: '2.4s',
                      }}
                    />
                    <div
                      className="absolute top-[50%] left-[80%] -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#22c55e]"
                      style={{
                        animation: 'radarPulse 2s ease-in-out infinite',
                        animationDelay: '3.2s',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
