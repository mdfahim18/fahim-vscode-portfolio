export interface Project {
  id: number;
  name: string;
  description: string;
  tags: string[];
  stack: string[];
  stars: number;
  forks: number;
  watchers: number;
  size: string;
  updated: string;
  language: string;
  languageColor: string;
  status?: string;
  url: string;
}

export const projectFilters: string[] = [
  "All",
  "TypeScript",
  "JavaScript",
  "HTML & CSS",
  "PHP",
  "Express.js",
  "PostgreSQL",
  "Next.js",
  "React",
];

export const projects: Project[] = [
  {
    id: 1,
    name: "fahim-vscode-portfolio",
    description:
      "Interactive developer portfolio built like VS Code, with a full IDE workspace and a clean normal view.",
    tags: ["Portfolio", "Next.js", "Tailwind CSS"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand"],
    stars: 18,
    forks: 4,
    watchers: 3,
    size: "1.4 MB",
    updated: "2 days ago",
    language: "TypeScript",
    languageColor: "#3178c6",
    status: "POPULAR",
    url: "https://github.com/mdfahim18/fahim-vscode-portfolio",
  },
  {
    id: 2,
    name: "EventHive",
    description:
      "Event discovery and booking platform connecting organizers with attendees through a single dashboard.",
    tags: ["Events", "Booking", "Full Stack"],
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Node.js"],
    stars: 12,
    forks: 3,
    watchers: 2,
    size: "2.1 MB",
    updated: "5 days ago",
    language: "TypeScript",
    languageColor: "#3178c6",
    status: "POPULAR",
    url: "https://github.com/mdfahim18/EventHive",
  },
  {
    id: 3,
    name: "Porichita",
    description:
      "Bengali fashion storefront with a product catalog, cart flow, and a lightweight admin panel.",
    tags: ["E-commerce", "Storefront", "Full Stack"],
    stack: ["React", "JavaScript", "Express.js", "PostgreSQL"],
    stars: 9,
    forks: 2,
    watchers: 1,
    size: "980 KB",
    updated: "1 week ago",
    language: "JavaScript",
    languageColor: "#f1e05a",
    url: "https://github.com/mdfahim18/Porichita",
  },
  {
    id: 4,
    name: "Reparo",
    description:
      "Home service and repair marketplace that connects customers with trusted local technicians.",
    tags: ["Marketplace", "Services", "Full Stack"],
    stack: ["Next.js", "React", "TypeScript", "Express.js", "PostgreSQL"],
    stars: 7,
    forks: 1,
    watchers: 2,
    size: "1.8 MB",
    updated: "2 weeks ago",
    language: "TypeScript",
    languageColor: "#3178c6",
    url: "https://github.com/mdfahim18/Reparo",
  },
  {
    id: 5,
    name: "DiviAnimator",
    description:
      "GSAP-powered animation toolkit for Divi 5 with 15+ extensions and interactive modules.",
    tags: ["WordPress", "Animation", "Plugin"],
    stack: ["PHP", "JavaScript", "GSAP", "WordPress"],
    stars: 15,
    forks: 5,
    watchers: 4,
    size: "740 KB",
    updated: "3 weeks ago",
    language: "PHP",
    languageColor: "#4F5D95",
    status: "POPULAR",
    url: "https://github.com/mdfahim18/DiviAnimator",
  },
  {
    id: 6,
    name: "TaskFlow",
    description:
      "Minimal task management app with drag-friendly boards, labels, and a clean responsive interface.",
    tags: ["Productivity", "Web App", "UI"],
    stack: ["HTML & CSS", "JavaScript", "Express.js"],
    stars: 4,
    forks: 1,
    watchers: 1,
    size: "320 KB",
    updated: "1 month ago",
    language: "JavaScript",
    languageColor: "#f1e05a",
    url: "https://github.com/mdfahim18/TaskFlow",
  },
  {
    id: 7,
    name: "DevPulse",
    description:
      "Developer analytics dashboard that tracks repository activity, pull requests, and release cadence in real time.",
    tags: ["Dashboard", "Analytics", "Realtime"],
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL"],
    stars: 11,
    forks: 2,
    watchers: 3,
    size: "1.6 MB",
    updated: "3 days ago",
    language: "TypeScript",
    languageColor: "#3178c6",
    url: "https://github.com/mdfahim18/DevPulse",
  },
  {
    id: 8,
    name: "ShopSphere",
    description:
      "Multi-vendor e-commerce platform with product management, order tracking, and secure checkout.",
    tags: ["E-commerce", "Payments", "Admin"],
    stack: ["React", "JavaScript", "Express.js", "PostgreSQL"],
    stars: 8,
    forks: 2,
    watchers: 1,
    size: "2.4 MB",
    updated: "1 week ago",
    language: "JavaScript",
    languageColor: "#f1e05a",
    url: "https://github.com/mdfahim18/ShopSphere",
  },
  {
    id: 9,
    name: "Notely",
    description:
      "Lightweight note-taking app with Markdown support, tagging, and instant local search.",
    tags: ["Notes", "Markdown", "Productivity"],
    stack: ["React", "TypeScript", "Express.js"],
    stars: 6,
    forks: 1,
    watchers: 0,
    size: "410 KB",
    updated: "2 weeks ago",
    language: "TypeScript",
    languageColor: "#3178c6",
    url: "https://github.com/mdfahim18/Notely",
  },
  {
    id: 10,
    name: "WeatherWise",
    description:
      "Responsive weather forecast interface with location lookup, hourly charts, and clean animations.",
    tags: ["Weather", "API", "Frontend"],
    stack: ["HTML & CSS", "JavaScript"],
    stars: 5,
    forks: 1,
    watchers: 1,
    size: "260 KB",
    updated: "3 weeks ago",
    language: "HTML & CSS",
    languageColor: "#e34c26",
    url: "https://github.com/mdfahim18/WeatherWise",
  },
  {
    id: 11,
    name: "FitTrack",
    description:
      "Fitness tracking web app for workouts, goals, and progress streaks with a mobile-first layout.",
    tags: ["Fitness", "Tracking", "Mobile First"],
    stack: ["React", "JavaScript", "Express.js", "PostgreSQL"],
    stars: 13,
    forks: 3,
    watchers: 2,
    size: "1.1 MB",
    updated: "4 days ago",
    language: "JavaScript",
    languageColor: "#f1e05a",
    status: "POPULAR",
    url: "https://github.com/mdfahim18/FitTrack",
  },
  {
    id: 12,
    name: "CodeCollab",
    description:
      "Real-time collaborative code editor with rooms, syntax highlighting, and shared terminal sessions.",
    tags: ["Collaboration", "Editor", "Realtime"],
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Express.js"],
    stars: 21,
    forks: 6,
    watchers: 5,
    size: "3.2 MB",
    updated: "1 day ago",
    language: "TypeScript",
    languageColor: "#3178c6",
    status: "POPULAR",
    url: "https://github.com/mdfahim18/CodeCollab",
  },
];
