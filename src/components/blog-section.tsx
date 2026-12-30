"use client";

import { useEffect, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { blogStories, type BlogStory } from "@/data/blog";

function BlogModal({
  story,
  onClose,
}: {
  story: BlogStory;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#080808] p-6"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={story.title}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-lg border border-white/10 bg-black/40 hover:border-[#EB4100]/60 flex items-center justify-center text-[#EFEFEF]/70 hover:text-[#EB4100] cursor-pointer transition-colors"
        >
          <X size={16} />
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#EB4100]/10 text-[#EB4100] border border-[#EB4100]/25 uppercase tracking-wide">
            {story.category}
          </span>
          <span className="text-xs text-[#EFEFEF]/50">
            {story.date} · {story.readTime}
          </span>
        </div>

        <h3 className="mt-3 text-xl sm:text-2xl font-bold text-[#EFEFEF]">
          {story.title}
        </h3>

        {story.content.map((paragraph, index) => (
          <p
            key={index}
            className="mt-4 text-sm text-[#EFEFEF]/70 leading-relaxed"
          >
            {paragraph}
          </p>
        ))}

        {story.takeaways && story.takeaways.length > 0 && (
          <div className="mt-6">
            <div className="text-xs uppercase tracking-widest text-[#EB4100]">
              Key Takeaways
            </div>
            <ul className="mt-2 space-y-1.5">
              {story.takeaways.map((item) => (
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
      </div>
    </div>
  );
}

export function BlogSection() {
  const [activeStory, setActiveStory] = useState<BlogStory | null>(null);

  return (
    <section
      id="blog"
      className="scroll-mt-20 bg-[#030303] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#EB4100]" />
            <span className="text-xs font-sans font-medium text-[#EB4100] tracking-[0.2em] uppercase">
              Blog
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-bold text-white leading-tight">
            Stories <span className="text-[#EB4100]">&amp; Insights</span>
          </h2>
          <p className="text-sm sm:text-base font-sans text-[#EFEFEF]/60 leading-relaxed max-w-2xl">
            Real lessons from building, breaking and learning as a developer.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mt-10">
          {blogStories.map((story) => (
            <button
              key={story.id}
              type="button"
              onClick={() => setActiveStory(story)}
              className="group relative flex flex-col text-left rounded-2xl border border-white/10 bg-[#080808] p-5 sm:p-6 hover:border-[#EB4100]/60 transition-colors cursor-pointer"
            >
              {/* Faint watermark for depth */}
              <span
                aria-hidden="true"
                className="absolute -right-1 top-2 text-[80px] sm:text-[100px] font-black leading-none text-white/[0.03] select-none pointer-events-none"
              >
                {story.date}
              </span>

              <div className="relative flex items-center justify-between gap-3">
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#EB4100]/10 text-[#EB4100] border border-[#EB4100]/25 uppercase tracking-wide">
                  {story.category}
                </span>
                <span className="text-[11px] text-[#EFEFEF]/50">
                  {story.date} · {story.readTime}
                </span>
              </div>

              <h3 className="relative text-lg sm:text-xl font-bold text-[#EFEFEF] group-hover:text-[#EB4100] transition-colors mt-3">
                {story.title}
              </h3>

              <p className="relative mt-2 text-sm text-[#EFEFEF]/60 leading-relaxed line-clamp-3">
                {story.excerpt}
              </p>

              <span className="relative mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#EB4100]">
                Read Story
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeStory && (
        <BlogModal story={activeStory} onClose={() => setActiveStory(null)} />
      )}
    </section>
  );
}
