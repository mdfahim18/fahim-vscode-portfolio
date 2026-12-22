"use client";

import { useState } from "react";
import { Menu, X, Home, FileText, ExternalLink, Briefcase, Layers, Mail, LogOut } from "lucide-react";
import { useUIStore } from "@/store/ui-store";

const navLinks = [
  { href: "#", label: "Home", icon: Home },
  { href: "#", label: "Journey", icon: FileText },
  { href: "#", label: "GitHub", icon: ExternalLink },
  { href: "#", label: "Projects", icon: Briefcase },
  { href: "#", label: "Stack", icon: Layers },
  { href: "#", label: "Contact", icon: Mail },
];

export function NormalNavbar() {
  const toggleViewMode = useUIStore((s) => s.toggleViewMode);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#262626]"
    >
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-14">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded bg-[#007acc] flex items-center justify-center text-white text-xs font-bold">
            F
          </div>
          <span className="text-sm sm:text-base font-bold text-white tracking-tight">
            Fahim
          </span>
        </div>

        {/* Desktop: center/right links + actions */}
        <div className="hidden sm:flex items-center gap-6">
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-white transition-colors"
              >
                <link.icon size={16} className="mr-1.5" />
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => toggleViewMode()}
              className="flex h-8 w-8 items-center justify-center rounded text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
              title="Open IDE"
              aria-label="Open IDE"
            >
              <LogOut size={16} />
            </button>
            <button
              type="button"
              className="px-4 py-2 text-sm font-medium text-white bg-[#007acc] hover:bg-[#005a9e] rounded-md transition-colors"
            >
              Get in Touch
            </button>
          </div>
        </div>

        {/* Mobile hamburger */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="flex h-8 w-8 items-center justify-center rounded text-gray-300 hover:text-white hover:bg-white/10 transition-colors md:hidden"
            title="Menu"
            aria-label="Menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <button
            type="button"
            onClick={() => toggleViewMode()}
            className="flex h-8 w-8 items-center justify-center rounded text-gray-300 hover:text-white hover:bg-white/10 transition-colors md:hidden"
            title="Open IDE"
            aria-label="Open IDE"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#0a0a0a] border-b border-[#262626]">
          <div className="px-4 pb-4 pt-2 space-y-4">
            <div className="flex items-center gap-8 text-sm text-gray-300">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center hover:text-white transition-colors"
                >
                  <link.icon size={18} className="mr-2" />
                  {link.label}
                </a>
              ))}
            </div>
            <div className="pt-2 border-t border-[#262626] flex flex-col gap-3">
              <button
                type="button"
                onClick={() => toggleViewMode()}
                className="flex items-center gap-2 text-sm font-medium text-white hover:text-[#007acc] transition-colors"
              >
                <LogOut size={16} /> Open IDE
              </button>
              <button
                type="button"
                className="px-4 py-2 text-sm font-medium text-white bg-[#007acc] hover:bg-[#005a9e] rounded-md transition-colors w-full"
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
