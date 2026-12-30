export interface VideoPart {
  id: string;
  number: string;
  title: string;
  description: string;
  videoUrl: string;
  bannerImage?: string;
  bannerTitle?: string;
  bannerSubtitle?: string;
}

export const videoParts: VideoPart[] = [
  {
    id: "1",
    number: "01",
    title: "Who I Am",
    description: "A short intro — who I am and what I do.",
    videoUrl: "/videos/part-1.mp4",
    bannerImage: "/video-overlays/Video-1-image.jpg",
    bannerTitle: "Who I Am — Sylhet, Bangladesh",
    bannerSubtitle:
      "Software Engineer & Full-Stack Developer from Sylhet, Bangladesh",
  },
  {
    id: "what-im-doing",
    number: "02",
    title: "What I'm Doing Now",
    description: "My current role and the projects I'm building.",
    videoUrl: "",
  },
  {
    id: "what-im-learning",
    number: "03",
    title: "What I'm Learning",
    description: "Docker, Redis, NestJS, LLMs and RAG.",
    videoUrl: "",
  },
  {
    id: "skills-future",
    number: "04",
    title: "Skills & Future Plans",
    description: "My core stack, focus and what's next.",
    videoUrl: "",
  },
];
