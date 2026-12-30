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
    id: "3",
    number: "03",
    title: "Skills & What I'm Learning",
    description:
      "Next.js, React, TypeScript, Node.js, Express, PostgreSQL, MongoDB — alongside Docker, Redis, NestJS, LLMs and RAG.",
    videoUrl: "/videos/part-3.mp4",
    bannerImage: "/video-overlays/Video-3-banner-image.png",
    bannerTitle: "Skills & What I'm Learning",
    bannerSubtitle:
      "Next.js · React · TypeScript · Node.js · Express · PostgreSQL · MongoDB · Docker · Redis · NestJS · LLM · RAG",
    overlays: [
      {
        image: "https://cdn.simpleicons.org/nextdotjs/EFEFEF",
        start: 2,
        end: 9,
        position: { x: 14, y: 78, width: 7 },
      },
      {
        image: "https://cdn.simpleicons.org/react/61DAFB",
        start: 3,
        end: 9,
        position: { x: 26, y: 78, width: 7 },
      },
      {
        image: "https://cdn.simpleicons.org/typescript/3178C6",
        start: 4,
        end: 9,
        position: { x: 38, y: 78, width: 7 },
      },
      {
        image: "https://cdn.simpleicons.org/nodedotjs/5FA04E",
        start: 4.5,
        end: 9,
        position: { x: 50, y: 78, width: 7 },
      },
      {
        image: "https://cdn.simpleicons.org/express/EFEFEF",
        start: 5,
        end: 9,
        position: { x: 62, y: 78, width: 7 },
      },
      {
        image: "https://cdn.simpleicons.org/postgresql/4169E1",
        start: 7,
        end: 9,
        position: { x: 74, y: 78, width: 7 },
      },
      {
        image: "https://cdn.simpleicons.org/mongodb/47A248",
        start: 7.5,
        end: 9,
        position: { x: 86, y: 78, width: 7 },
      },
    ],
  },
  {
    id: "4",
    number: "04",
    title: "Skills & Future Plans",
    description:
      "My core stack, strong system design and what's next — building production-grade software end to end.",
    videoUrl: "/videos/part-4.mp4",
    bannerImage: "/video-overlays/Video-4-banner-image.png",
    bannerTitle: "Skills & Future Plans",
    bannerSubtitle:
      "Production-grade software · Strong system design · Scalable architecture · Open to opportunities",
    overlays: [
      {
        image: "/video-overlays/Video-4-system-image.png",
        start: 7,
        end: 8,
        position: { x: 50, y: 82, width: 34 },
      },
      {
        image: "/video-overlays/Video-4-growth-image.png",
        start: 13,
        end: 14,
        position: { x: 50, y: 82, width: 34 },
      },
    ],
  },
];
