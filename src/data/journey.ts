export interface JourneyItem {
  id: string;
  number: string;
  period: string;
  role: string;
  company: string;
  description: string[];
  tags: string[];
}

export const journeyItems: JourneyItem[] = [
  {
    id: "1",
    number: "01",
    period: "2022 — 2023",
    role: "Curiosity & Foundation",
    company: "Self-Taught & YouTube",
    description: [
      "From high school, logic, math, and problem-solving always interested me. Without a science background, CSE seemed out of reach, so I chose Commerce and Accounting—but the curiosity for tech never left.",
      "After HSC 2022, I started watching coding videos (Bro Code, freeCodeCamp, JavaScript Mastery) and self-taught Python from docs and YouTube out of pure curiosity."
    ],
    tags: ["Python", "Problem Solving", "Self-Taught", "Fundamentals"]
  },
  {
    id: "2",
    number: "02",
    period: "2023 — 2024",
    role: "Web Development Roadmap",
    company: "Self-Paced Learning",
    description: [
      "A friend shared a web development roadmap, and everything clicked. I started learning HTML, CSS, JavaScript, and React step by step.",
      "Building small projects helped me enjoy the process, and I decided to turn web development into my career."
    ],
    tags: ["HTML", "CSS", "JavaScript", "React"]
  },
  {
    id: "3",
    number: "03",
    period: "FEB 2025 — PRESENT",
    role: "Software Engineer (Frontend)",
    company: "DiviExpand",
    description: [
      "In 2025, with solid frontend experience, I received an offer from DiviExpand to work as a remote plugin developer while still learning backend.",
      "Developed and published DiviAnimator (GSAP-powered plugin for Divi 5) on the Elegant Themes Marketplace—building 15+ extensions and 10+ interactive modules (Gravity Falling Elements with Matter.js, Marquee, Sticky Elements, Cursor Follower) plus custom PHP/TypeScript admin panels."
    ],
    tags: ["GSAP", "Matter.js", "PHP", "TypeScript", "WordPress"]
  },
  {
    id: "4",
    number: "04",
    period: "2026 — PRESENT",
    role: "Backend & AI Engineering",
    company: "Programming Hero & Production Studies",
    description: [
      "In 2026, I realized frontend alone isn't enough in the AI era. I began studying how real production systems work behind the scenes—users, clients, requirements, databases, and architecture.",
      "Enrolled in Programming Hero (October 2026) for Software Engineering with AI Engineering, diving into Docker, LLMs, RAG, System Design, and scalable backend engineering."
    ],
    tags: ["Node.js", "PostgreSQL", "Docker", "LLM", "RAG", "System Design"]
  }
];
