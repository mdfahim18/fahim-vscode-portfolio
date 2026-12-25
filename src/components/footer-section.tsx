import { Code2 } from "lucide-react";

const navigationLinks = [
  { href: "#home", label: "Home" },
  { href: "#journey", label: "Journey" },
  { href: "#github", label: "GitHub" },
  { href: "#projects", label: "Projects" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

const networkLinks = [
  { href: "https://github.com/mdfahim18", label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/mahmudulaminfahim/",
    label: "LinkedIn",
  },
  { href: "mailto:mahmudulaminfahim@gmail.com", label: "Email" },
];

export function FooterSection() {
  return (
    <footer className="relative bg-[#030303] border-t border-white/10 pt-14 pb-8 sm:pt-16 sm:pb-10 overflow-hidden font-[family-name:var(--font-display)]">
      {/* Ambient orange glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 bg-[#EB4100]/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top content grid */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Decorative bracket icon (desktop only) */}
          <span className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[#EB4100] opacity-40 pointer-events-none">
            <Code2 className="w-5 h-5" />
          </span>

          {/* Brand */}
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold font-sans text-[#EB4100] tracking-tight">
                MF
              </span>
              <span className="h-2 w-2 rounded-full bg-[#EB4100] translate-y-[1px]" />
            </div>
            <p className="mt-3 text-[11px] sm:text-xs text-[#EFEFEF]/60 leading-relaxed max-w-xs">
              Building production-grade full-stack web applications with
              Next.js, TypeScript, and scalable architecture.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div className="text-[10px] sm:text-[10px] font-mono uppercase tracking-widest text-[#EFEFEF]/80 mb-4">
              Navigation
            </div>
            <ul className="space-y-2.5 text-[11px] sm:text-xs text-[#EFEFEF]/60">
              {navigationLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="flex items-center gap-2 hover:text-[#EB4100] transition-colors"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#EB4100] shrink-0" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Networks */}
          <div>
            <div className="text-[10px] sm:text-[10px] font-mono uppercase tracking-widest text-[#EFEFEF]/80 mb-4">
              Networks
            </div>
            <ul className="space-y-2.5 text-[11px] sm:text-xs text-[#EFEFEF]/60">
              {networkLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-[#EB4100] transition-colors"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#EB4100] shrink-0" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Let's Talk */}
          <div>
            <div className="text-[10px] sm:text-[10px] font-mono uppercase tracking-widest text-[#EFEFEF]/80 mb-4">
              Let&apos;s Talk
            </div>
            <p className="text-[11px] sm:text-xs text-[#EFEFEF]/60 mb-4">
              Ready to bring your ideas to life?
            </p>
            <a
              href="mailto:mahmudulaminfahim@gmail.com"
              className="block w-full max-w-[220px] text-center rounded-md bg-[#EB4100] hover:bg-[#c73700] text-black font-semibold text-[11px] sm:text-xs py-3 px-4 transition-colors"
            >
              Get In Touch
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-[#EFEFEF]/40">
          <span>© 2026 Mahmudul Amin Fahim. All rights reserved.</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
            {"// SYS.ACTIVE"}
          </span>
        </div>
      </div>
    </footer>
  );
}
