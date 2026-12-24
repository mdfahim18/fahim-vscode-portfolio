"use client";

import { useState } from "react";
import { Menu, X, Code2 } from "lucide-react";
import { useUIStore } from "@/store/ui-store";

const navLinks = [
  { href: "#", label: "Home" },
  { href: "#", label: "Journey" },
  { href: "#", label: "GitHub" },
  { href: "#", label: "Projects" },
  { href: "#", label: "Stack" },
  { href: "#", label: "Contact" },
];

export function NormalNavbar() {
  const setViewMode = useUIStore((s) => s.setViewMode);
  const toggleViewMode = useUIStore((s) => s.toggleViewMode);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-transparent backdrop-blur-sm border-b border-white/5 h-16"
    >
      <div className="flex items-center justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        {/* Brand */}
        <div className="flex items-center gap-2 flex-col items-center">
          <span className="text-lg sm:text-xl font-sans font-bold text-[#EB4100] tracking-tight">
            MF
          </span>
          <div className="h-[6px] w-[6px] rounded-full bg-[#EB4100]" />
        </div>

        {/* Desktop: text-only nav links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-sans font-medium">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[#EFEFEF] hover:text-[#EB4100] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop: IDE toggle + Get in Touch */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={() => setViewMode("ide")}
            className="flex h-8 w-8 items-center justify-center rounded text-[#EFEFEF] hover:text-[#030303] hover:bg-[#EB4100] transition-colors"
            title="Open IDE"
            aria-label="Open IDE"
          >
            <Code2 size={16} />
          </button>
          <button
            type="button"
            className="px-4 py-2 text-xs sm:text-sm font-medium text-[#030303] bg-[#EB4100] hover:bg-[#c73700] rounded-md transition-colors"
          >
            Get in Touch
          </button>
        </div>

        {/* Mobile: hamburger + IDE toggle */}
        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="flex h-8 w-8 items-center justify-center rounded text-[#EFEFEF] hover:text-white hover:bg-white/10 transition-colors"
            title="Menu"
            aria-label="Menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setViewMode("ide")}
            className="flex h-8 w-8 items-center justify-center rounded text-[#EFEFEF] hover:text-[#030303] hover:bg-[#EB4100] transition-colors"
            title="Open IDE"
            aria-label="Open IDE"
          >
            <Code2 size={16} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#030303] border-b border-white/5">
          <div className="px-4 pb-4 pt-2 space-y-4">
            <div className="flex flex-col gap-3 font-sans font-medium">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[#EFEFEF] hover:text-[#EB4100] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="pt-2 border-t border-white/5 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setViewMode("ide")}
                className="flex items-center gap-2 text-sm font-medium text-[#EFEFEF] hover:text-white transition-colors"
              >
                <Code2 size={16} /> Open IDE
              </button>
              <button
                type="button"
                className="px-4 py-2 text-sm font-medium text-[#030303] bg-[#EB4100] hover:bg-[#c73700] rounded-md transition-colors w-full"
              >
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
