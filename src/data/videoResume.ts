export interface VideoOverlay {
  image: string;
  caption?: string;
  start: number; // seconds
  end: number; // seconds
  position?: { x: number; y: number; width: number }; // center x,y and width, in % of player
}

export interface VideoPart {
  id: string;
  number: string;
  title: string;
  description: string;
  videoUrl: string;
  bannerImage?: string;
  bannerTitle?: string;
  bannerSubtitle?: string;
  overlays?: VideoOverlay[];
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
    id: "2",
    number: "02",
    title: "What I'm Doing Now",
    description: "My current role and the projects I'm building.",
    videoUrl: "/videos/part-2.mp4",
    bannerImage: "/video-overlays/Video-2-banner-image.png",
    bannerTitle: "What I'm Doing Now",
    bannerSubtitle:
      "DiviExpand · DiviAnimator (GSAP, Divi 5) · Full-Stack: REST APIs, JWT, PostgreSQL",
    overlays: [
      {
        image: "/video-overlays/Video-2-image.png",
        start: 3,
        end: 6,
        position: { x: 50, y: 50, width: 100 },
      },
      {
        image: "/video-overlays/Video-2-Divi-Animator.png",
        start: 8,
        end: 9,
        position: { x: 50, y: 50, width: 100 },
      },
    ],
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
