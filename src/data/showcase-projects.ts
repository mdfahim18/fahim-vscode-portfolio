export interface ShowcaseMetric {
  value: string;
  label: string;
}

export interface ShowcaseProject {
  id: string;
  name: string;
  description: string;
  category: string;
  badge?: string;
  coverImage: string;
  metrics: ShowcaseMetric[];
  url: string;
}

export const showcaseFilters: string[] = [
  "ALL",
  "BUSINESS MANAGEMENT",
  "BUSINESS INTELLIGENCE",
];

export const showcaseProjects: ShowcaseProject[] = [
  {
    id: "webgr",
    name: "WebGR",
    category: "BUSINESS MANAGEMENT",
    badge: "IN PRODUCTION",
    description:
      "WebGR is a complete platform for field teams that unifies commercial and technical operations, organizing routes, schedules and processes in a single system.",
    coverImage: "/projects/webgr-cover.png",
    metrics: [
      { value: "160K+", label: "VISITS RECORDED" },
      { value: "1.2K+", label: "ACTIVE USERS" },
      { value: "150K+", label: "INVOICED ORDERS" },
    ],
    url: "#",
  },
  {
    id: "hub-intelligence",
    name: "Hub Intelligence",
    category: "BUSINESS INTELLIGENCE",
    badge: "IN PRODUCTION",
    description:
      "Hub Intelligence is a BI platform that centralizes data from multiple systems and delivers real-time insights with advanced analytics, automated reporting and...",
    coverImage: "/projects/hub-intelligence-cover.png",
    metrics: [
      { value: "Multisource", label: "DATA INTEGRATION" },
      { value: "Real Time", label: "KPI UPDATES" },
      { value: "Predictive", label: "ADVANCED ANALYSIS" },
    ],
    url: "#",
  },
];
