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
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes radarSpin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            @keyframes radarNodePulse {
              0%   { opacity: 0.25; transform: scale(0.9);  box-shadow: 0 0 0px rgba(74,222,128,0); }
              8%   { opacity: 1;    transform: scale(1.35); box-shadow: 0 0 14px 3px rgba(74,222,128,0.85); }
              22%  { opacity: 0.35; transform: scale(1);    box-shadow: 0 0 4px rgba(74,222,128,0.25); }
              100% { opacity: 0.25; transform: scale(0.9);  box-shadow: 0 0 0px rgba(74,222,128,0); }
            }
          `,
        }}
      />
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
            <div className="rounded-2xl border border-[#22c55e]/25 bg-[#020d06] p-5 sm:p-6 shadow-sm shadow-black/40 flex flex-col">
              {/* Header bar */}
              <div className="flex items-center justify-between mb-4 font-mono">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1">
                    <div className="h-2 w-2 rounded-full bg-red-500" />
                    <div className="h-2 w-2 rounded-full bg-yellow-500" />
                    <div className="h-2 w-2 rounded-full bg-green-500" />
                  </div>
                  <span className="text-[10px] font-medium text-[#EB4100] tracking-tighter uppercase">
                    radar.scan
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-medium text-[#EFEFEF]/40 uppercase tracking-widest">
                    5 nodes
                  </span>
                  <span className="flex items-center gap-1 text-[10px] font-medium text-[#22c55e] uppercase tracking-widest">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
                    SCAN
                  </span>
                </div>
              </div>

              {/* Radar stage */}
              <div className="flex-1 relative flex items-center justify-center">
                <div className="relative w-full max-w-[240px] aspect-square">
                  {/* Faint radial green glow */}
                  <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,_rgba(34,197,94,0.12)_0%_,rgba(34,197,94,0.03)_45%_,transparent_70%)]" />

                  {/* 4 concentric rings */}
                  <div className="absolute inset-0 rounded-full border border-[#22c55e]/20" />
                  <div className="absolute inset-[12.5%] rounded-full border border-[#22c55e]/20" />
                  <div className="absolute inset-[25%] rounded-full border border-[#22c55e]/20" />
                  <div className="absolute inset-[37.5%] rounded-full border border-[#22c55e]/20" />

                  {/* Crosshair */}
                  <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#22c55e]/15" />
                  <div className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-[#22c55e]/15" />

                  {/* Rotating sweep (bright leading edge + fading trail) */}
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        'conic-gradient(from 0deg at 50% 50%, rgba(34,197,94,0) 0deg, rgba(34,197,94,0.04) 280deg, rgba(34,197,94,0.35) 348deg, rgba(74,222,128,0.9) 360deg)',
                      animation: 'radarSpin 4s linear infinite',
                      transformOrigin: 'center',
                    }}
                  />

                  {/* Center glowing core */}
                  <div
                    className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4ade80]"
                    style={{ boxShadow: '0 0 12px 2px rgba(74,222,128,0.8)' }}
                  />

                  {/* 5 radar nodes — wrapper positions, inner dot pulses */}
                  <div
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: "77%", top: "22%" }}
                  >
                    <div
                      className="h-2.5 w-2.5 rounded-full bg-[#4ade80]"
                      style={{
                        animation: "radarNodePulse 4s linear infinite",
                        animationDelay: "-0.49s",
                      }}
                    />
                  </div>
                  <div
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: "84%", top: "62%" }}
                  >
                    <div
                      className="h-2.5 w-2.5 rounded-full bg-[#4ade80]"
                      style={{
                        animation: "radarNodePulse 4s linear infinite",
                        animationDelay: "-1.22s",
                      }}
                    />
                  </div>
                  <div
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: "72%", top: "78%" }}
                  >
                    <div
                      className="h-2.5 w-2.5 rounded-full bg-[#4ade80]"
                      style={{
                        animation: "radarNodePulse 4s linear infinite",
                        animationDelay: "-1.58s",
                      }}
                    />
                  </div>
                  <div
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: "24%", top: "72%" }}
                  >
                    <div
                      className="h-2.5 w-2.5 rounded-full bg-[#4ade80]"
                      style={{
                        animation: "radarNodePulse 4s linear infinite",
                        animationDelay: "-2.56s",
                      }}
                    />
                  </div>
                  <div
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: "18%", top: "35%" }}
                  >
                    <div
                      className="h-2.5 w-2.5 rounded-full bg-[#4ade80]"
                      style={{
                        animation: "radarNodePulse 4s linear infinite",
                        animationDelay: "-3.28s",
                      }}
                    />
                  </div>

                  {/* Bottom micro-label */}
                  <div className="hidden sm:block absolute bottom-2 left-0 right-0 text-center text-[8px] tracking-[0.2em] uppercase text-[#22c55e]/30 font-mono pointer-events-none">
                    SIZE • STABLE • HOVER TO INSPECT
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
