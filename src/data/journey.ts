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
    period: "MAR 2025 — PRESENT",
    role: "Full Stack Software Developer",
    company: "Tech Corp",
    description: [
      "Building production-grade web applications using Next.js, TypeScript, and Node.js.",
      "Focused on performance, accessibility, and developer experience across the full stack.",
    ],
    tags: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    id: "2",
    number: "02",
    period: "JAN 2024 — FEB 2025",
    role: "Frontend Engineer",
    company: "Web Studio",
    description: [
      "Developed responsive user interfaces with React and Tailwind CSS.",
      "Collaborated with designers to ship pixel-perfect features on tight deadlines.",
    ],
    tags: ["React", "Tailwind", "Figma", "JavaScript"],
  },
  {
    id: "3",
    number: "03",
    period: "JUN 2022 — DEC 2023",
    role: "Junior Web Developer",
    company: "Digital Agency",
    description: [
      "Maintained legacy codebases and migrated them to modern frameworks.",
      "Integrated REST APIs and supported backend services for client projects.",
    ],
    tags: ["Vue.js", "Laravel", "MySQL", "Git"],
  },
  {
    id: "4",
    number: "04",
    period: "SEP 2021 — MAY 2022",
    role: "Intern Software Developer",
    company: "Startup Labs",
    description: [
      "Assisted senior developers in building internal tools and dashboards.",
      "Wrote unit tests and participated in code reviews.",
    ],
    tags: ["Python", "Django", "SQL", "Testing"],
  },
];
