export interface TechSkill {
  name: string;
  icon: string;
  color?: string;
  lib: "si" | "fa" | "di" | "lucide";
  status?: "known" | "learning" | "future";
}

export interface TechCategory {
  id: string;
  label: string;
  code: string;
  skills: TechSkill[];
}

export const techCategories: TechCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    code: "FE",
    skills: [
      { name: "HTML5", icon: "SiHtml5", color: "#E34F26", lib: "si" },
      { name: "CSS3", icon: "SiCss", color: "#1572B6", lib: "si" },
      { name: "JavaScript", icon: "SiJavascript", color: "#F7DF1E", lib: "si" },
      { name: "TypeScript", icon: "SiTypescript", color: "#3178C6", lib: "si" },
      { name: "React", icon: "SiReact", color: "#61DAFB", lib: "si" },
      { name: "Next.js", icon: "SiNextdotjs", color: "#EFEFEF", lib: "si" },
      { name: "Tailwind CSS", icon: "SiTailwindcss", color: "#38B2AC", lib: "si" },
      { name: "Bootstrap", icon: "SiBootstrap", color: "#7952B3", lib: "si" },
      { name: "Sass", icon: "SiSass", color: "#CC6699", lib: "si" },
      { name: "Redux Toolkit", icon: "SiRedux", color: "#764ABC", lib: "si" },
      { name: "React Query", icon: "SiReactquery", color: "#FF4154", lib: "si" },
      { name: "Framer Motion", icon: "SiFramer", color: "#0055FF", lib: "si" },
      { name: "GSAP", icon: "SiGreensock", color: "#88CE02", lib: "si" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    code: "BE",
    skills: [
      { name: "Node.js", icon: "SiNodedotjs", color: "#339933", lib: "si" },
      { name: "Express.js", icon: "SiExpress", color: "#EFEFEF", lib: "si" },
      { name: "Nest.js", icon: "SiNestjs", color: "#E0234E", lib: "si" },
      { name: "PHP", icon: "SiPhp", color: "#777BB4", lib: "si" },
      { name: "Laravel", icon: "SiLaravel", color: "#FF2D20", lib: "si" },
      { name: "REST API", icon: "Webhook", color: "#EFEFEF", lib: "lucide" },
      { name: "OOP", icon: "Boxes", color: "#EFEFEF", lib: "lucide" },
      { name: "Auth", icon: "KeyRound", color: "#EFEFEF", lib: "lucide" },
      { name: "RBAC", icon: "ShieldCheck", color: "#EFEFEF", lib: "lucide" },
    ],
  },
  {
    id: "database",
    label: "Database",
    code: "DB",
    skills: [
      { name: "SQL", icon: "Database", color: "#EFEFEF", lib: "lucide" },
      { name: "PostgreSQL", icon: "SiPostgresql", color: "#4169E1", lib: "si" },
      { name: "Drizzle ORM", icon: "SiDrizzle", color: "#C5F74F", lib: "si" },
      { name: "Prisma", icon: "SiPrisma", color: "#EFEFEF", lib: "si" },
      { name: "MongoDB", icon: "SiMongodb", color: "#47A248", lib: "si" },
      { name: "Mongoose", icon: "SiMongoose", color: "#E11D48", lib: "si" },
      { name: "Redis", icon: "SiRedis", color: "#FF4438", lib: "si" },
      {
        name: "Vector Database",
        icon: "DatabaseZap",
        color: "#EFEFEF",
        lib: "lucide",
      },
    ],
  },
  {
    id: "devops",
    label: "DevOps",
    code: "DO",
    skills: [
      { name: "Docker", icon: "SiDocker", color: "#2496ED", lib: "si" },
      {
        name: "Multi-Container Application",
        icon: "Boxes",
        color: "#EFEFEF",
        lib: "lucide",
      },
      { name: "NGINX", icon: "SiNginx", color: "#009639", lib: "si" },
      { name: "AWS", icon: "FaAws", color: "#FF9900", lib: "fa", status: "learning" },
      {
        name: "GitHub Actions",
        icon: "SiGithubactions",
        color: "#2088FF",
        lib: "si",
      },
      { name: "CI/CD", icon: "RefreshCcw", color: "#EFEFEF", lib: "lucide" },
      { name: "VPS", icon: "Server", color: "#EFEFEF", lib: "lucide" },
      { name: "Linux", icon: "FaLinux", color: "#FCC624", lib: "fa" },
    ],
  },
  {
    id: "ai",
    label: "AI Engineering",
    code: "AI",
    skills: [
      { name: "LLM", icon: "BrainCircuit", color: "#EFEFEF", lib: "lucide" },
      { name: "RAG", icon: "FileSearch", color: "#EFEFEF", lib: "lucide" },
      {
        name: "LangChain",
        icon: "SiLangchain",
        color: "#EFEFEF",
        lib: "si",
        status: "learning",
      },
      { name: "Multi-Agent Systems", icon: "Bot", color: "#EFEFEF", lib: "lucide" },
      {
        name: "Prompt Engineering",
        icon: "TerminalSquare",
        color: "#EFEFEF",
        lib: "lucide",
      },
      { name: "Tool Calling", icon: "Wrench", color: "#EFEFEF", lib: "lucide" },
      {
        name: "AI Guardrails",
        icon: "ShieldAlert",
        color: "#EFEFEF",
        lib: "lucide",
      },
      { name: "Embeddings", icon: "Binary", color: "#EFEFEF", lib: "lucide" },
      {
        name: "Gemini API",
        icon: "SiGooglegemini",
        color: "#8E75B2",
        lib: "si",
      },
      {
        name: "Ollama",
        icon: "SiOllama",
        color: "#EFEFEF",
        lib: "si",
        status: "learning",
      },
    ],
  },
  {
    id: "fundamentals",
    label: "Fundamentals",
    code: "SE",
    skills: [
      {
        name: "Multi-tenant Architecture",
        icon: "Layers3",
        color: "#EFEFEF",
        lib: "lucide",
      },
      {
        name: "Database Design Techniques",
        icon: "Database",
        color: "#EFEFEF",
        lib: "lucide",
      },
      {
        name: "SaaS Product Development",
        icon: "AppWindow",
        color: "#EFEFEF",
        lib: "lucide",
      },
      { name: "Clean Code", icon: "FileCode2", color: "#EFEFEF", lib: "lucide" },
      {
        name: "Industry Best Practices",
        icon: "BadgeCheck",
        color: "#EFEFEF",
        lib: "lucide",
      },
      { name: "System Design", icon: "Network", color: "#EFEFEF", lib: "lucide" },
      { name: "Testing", icon: "FlaskConical", color: "#EFEFEF", lib: "lucide" },
      { name: "Scalability", icon: "TrendingUp", color: "#EFEFEF", lib: "lucide" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    code: "TL",
    skills: [
      { name: "Git", icon: "FaGitAlt", color: "#F05032", lib: "fa" },
      { name: "GitHub", icon: "FaGithub", color: "#EFEFEF", lib: "fa" },
      { name: "VS Code", icon: "Code2", color: "#007ACC", lib: "lucide" },
      { name: "Postman", icon: "SiPostman", color: "#FF6C37", lib: "si" },
      { name: "Notion", icon: "SiNotion", color: "#EFEFEF", lib: "si" },
      { name: "Jira", icon: "SiJira", color: "#2684FF", lib: "si" },
      { name: "npm", icon: "SiNpm", color: "#CB3837", lib: "si" },
      { name: "Bun", icon: "SiBun", color: "#EFEFEF", lib: "si" },
      { name: "pnpm", icon: "SiPnpm", color: "#F69220", lib: "si" },
    ],
  },
];
