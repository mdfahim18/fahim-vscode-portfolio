"use client";

import { useState } from "react";
import type { IconType } from "react-icons";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiBootstrap,
  SiSass,
  SiRedux,
  SiReactquery,
  SiFramer,
  SiGreensock,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiPhp,
  SiLaravel,
  SiPostgresql,
  SiDrizzle,
  SiPrisma,
  SiMongodb,
  SiMongoose,
  SiRedis,
  SiDocker,
  SiNginx,
  SiGithubactions,
  SiPostman,
  SiNotion,
  SiJira,
  SiNpm,
  SiBun,
  SiPnpm,
  SiGooglegemini,
  SiLangchain,
  SiOllama,
} from "react-icons/si";
import { FaAws, FaLinux, FaGitAlt, FaGithub } from "react-icons/fa";
import {
  Webhook,
  Boxes,
  KeyRound,
  ShieldCheck,
  Database,
  RefreshCcw,
  Server,
  BrainCircuit,
  FileSearch,
  Bot,
  TerminalSquare,
  Wrench,
  ShieldAlert,
  Binary,
  Layers3,
  DatabaseZap,
  AppWindow,
  FileCode2,
  BadgeCheck,
  Network,
  FlaskConical,
  TrendingUp,
  Code2,
  type LucideIcon,
} from "lucide-react";
import { techCategories, type TechSkill } from "@/data/techstack";

const siIcons: Record<string, IconType> = {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiBootstrap,
  SiSass,
  SiRedux,
  SiReactquery,
  SiFramer,
  SiGreensock,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiPhp,
  SiLaravel,
  SiPostgresql,
  SiDrizzle,
  SiPrisma,
  SiMongodb,
  SiMongoose,
  SiRedis,
  SiDocker,
  SiNginx,
  SiGithubactions,
  SiPostman,
  SiNotion,
  SiJira,
  SiNpm,
  SiBun,
  SiPnpm,
  SiGooglegemini,
  SiLangchain,
  SiOllama,
};

const faIcons: Record<string, IconType> = {
  FaAws,
  FaLinux,
  FaGitAlt,
  FaGithub,
};

const lucideIcons: Record<string, LucideIcon> = {
  Webhook,
  Boxes,
  KeyRound,
  ShieldCheck,
  Database,
  RefreshCcw,
  Server,
  BrainCircuit,
  FileSearch,
  Bot,
  TerminalSquare,
  Wrench,
  ShieldAlert,
  Binary,
  Layers3,
  DatabaseZap,
  AppWindow,
  FileCode2,
  BadgeCheck,
  Network,
  FlaskConical,
  TrendingUp,
  Code2,
};

function SkillIcon({ skill }: { skill: TechSkill }) {
  const Icon =
    skill.lib === "lucide"
      ? lucideIcons[skill.icon]
      : skill.lib === "fa"
        ? faIcons[skill.icon]
        : siIcons[skill.icon];

  if (!Icon) return null;

  return (
    <Icon
      className="w-8 h-8 sm:w-9 sm:h-9 transition-all duration-200 group-hover:scale-110 group-hover:drop-shadow-[0_0_6px_currentColor]"
      style={{ color: skill.color ?? "#EFEFEF" }}
      aria-hidden="true"
    />
  );
}

export function TechStackSection() {
  const [activeCategoryId, setActiveCategoryId] = useState(techCategories[0].id);
  const activeCategory =
    techCategories.find((cat) => cat.id === activeCategoryId) ??
    techCategories[0];
  const skills = activeCategory.skills;

  return (
    <section
      id="stack"
      className="scroll-mt-8 bg-[#030303] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-center gap-3">
          <span className="h-px w-8 sm:w-16 bg-[#EB4100]/60" />
          <span className="text-xs font-sans font-medium text-[#EB4100] tracking-[0.3em] uppercase">
            Tech
          </span>
          <span className="h-px w-8 sm:w-16 bg-[#EB4100]/60" />
        </div>
        <div className="mt-3 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-bold text-white">
            Tech <span className="text-[#EB4100]">Stack</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base font-sans text-[#EFEFEF]/60">
            Select a category and explore the technologies
          </p>
        </div>

        {/* Category tabs */}
        <div className="mt-8 sm:mt-10 flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border border-white/10 rounded-lg">
          {techCategories.map((cat) => {
            const isActive = cat.id === activeCategoryId;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategoryId(cat.id)}
                aria-pressed={isActive}
                className={`flex-1 min-w-[120px] flex items-center justify-center gap-2 py-3 px-4 whitespace-nowrap text-xs sm:text-sm font-mono uppercase tracking-wider cursor-pointer transition-colors border-r border-white/10 last:border-r-0 ${
                  isActive
                    ? "bg-[#EB4100] text-black font-semibold"
                    : "bg-transparent text-[#EFEFEF]/60 hover:text-[#EFEFEF] hover:bg-white/5"
                }`}
              >
                <span
                  className={`text-[10px] ${isActive ? "text-black/70" : "opacity-60"}`}
                >
                  {cat.code}
                </span>
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Module window */}
        <div className="mt-8 sm:mt-10 max-w-3xl mx-auto">
          <div className="relative rounded-xl border border-[#EB4100]/25 bg-[#080808] p-4 sm:p-6 shadow-2xl">
            {/* Top bar */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#eab308]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
              </div>
              <div className="h-px flex-1 bg-white/10" />
              <div className="flex items-center gap-1">
                <span className="h-2.5 w-2.5 border-t border-r border-[#EB4100]/70" />
                <span className="h-2.5 w-2.5 border-b border-l border-[#EB4100]/70" />
              </div>
            </div>

            {/* Skills grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mt-5">
              {skills.map((skill, index) => (
                <div
                  key={skill.name}
                  className="group relative flex flex-col items-center justify-center gap-2.5 rounded-lg border border-white/10 bg-[#0d0d0d] px-3 py-5 sm:py-6 transition-all duration-200 hover:border-[#EB4100]/70 hover:bg-[#EB4100]/5 cursor-pointer"
                >
                  <span className="absolute top-2 right-2.5 text-[9px] font-mono text-[#EFEFEF]/30 group-hover:text-[#EB4100]/80">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="absolute top-1.5 left-1.5 h-2 w-2 border-t border-l border-[#EB4100] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="absolute bottom-1.5 right-1.5 h-2 w-2 border-b border-r border-[#EB4100] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <SkillIcon skill={skill} />
                  <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-center text-[#EFEFEF]/70 group-hover:text-[#EFEFEF]">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Footer bar */}
            <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#EFEFEF]/50">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#EB4100]" />
                STATUS: ACTIVE
              </span>
              <span>{skills.length} MODULES</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
