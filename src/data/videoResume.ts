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
  overlays?: VideoOverlay[];
}

export const videoParts: VideoPart[] = [
  {
    id: "1",
    number: "01",
    title: "Who I Am",
    description: "A short intro — who I am and what I do.",
    videoUrl: "/videos/part-1.mp4",
    overlays: [
      {
        image: "/video-overlays/Video-1-image.jpg",
        caption: "",
        start: 8,
        end: 10,
        position: { x: 50, y: 50, width: 100 },
      },
    ],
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
