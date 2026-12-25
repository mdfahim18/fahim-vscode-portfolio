export interface ShowcaseProject {
  id: number;
  name: string;
  description: string;
  stack: string[];
  image: string;
  url: string;
  githubUrl?: string;
  year?: string;
  role?: string;
  features?: string[];
  highlights?: string[];
}

export const showcaseProjects: ShowcaseProject[] = [
  {
    id: 1,
    name: "EventHive",
    description:
      "EventHive is a backend application designed to power an event management platform. Built with Node.js, Express.js, TypeScript, and PostgreSQL, it provides a structured REST API for managing event-related data and operations. The project follows a layered architecture to separate routes, controllers, and business logic, making the codebase easier to maintain and extend.",
    stack: ["Node.js", "Express.js", "TypeScript", "PostgreSQL", "Postman"],
    image: "/projects-image/event-hive.png",
    url: "https://eventhive-assignment-2.vercel.app/",
    githubUrl: "https://github.com/mdfahim18/B8A3",
    year: "2025",
    role: "Backend Developer",
    features: [
      "Layered architecture with routes, controllers, and services",
      "JWT authentication with role-based access control",
      "Input validation and structured error handling",
      "Fully documented REST API tested in Postman",
    ],
    highlights: [
      "Separation of concerns for easier maintenance and extension",
      "PostgreSQL persistence with typed query layer",
      "Scales cleanly from prototype to production traffic",
    ],
  },
  {
    id: 7,
    name: "School Management System",
    description:
      "Frontend app for managing school activities with NextAuth, Recharts for data visualization, and Redux Toolkit.",
    stack: ["Next.js", "Tailwind CSS", "NextAuth", "Recharts", "Redux"],
    image: "/projects-image/school-manage-system.png",
    url: "https://school-management-system-gamma-two.vercel.app/",
    githubUrl: "https://github.com/mdfahim18/SCL-MGT-SYS",
    year: "2025",
    role: "Frontend Developer",
    features: [
      "Student, teacher, and class record management",
      "Role-based access with NextAuth sessions",
      "Interactive charts for attendance and results",
    ],
    highlights: ["Built with Redux Toolkit for predictable state"],
  },
  {
    id: 3,
    name: "Weather App",
    description:
      "Real-time weather app with location search, smart unit conversions (K→C, m/s→km/h), and dynamic day/night UI.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/projects-image/weather-app.png",
    url: "https://nextjs-weather-app-indol.vercel.app/",
  },
  {
    id: 4,
    name: "Shadcn Dashboard",
    description:
      "A responsive and modern dashboard interface designed for web applications with clean data visualization.",
    stack: ["Next.js", "React", "Tailwind CSS", "Shadcn UI"],
    image: "/projects-image/shadecn-dashboard.png",
    url: "https://shadecn-dashboard-mu.vercel.app/",
  },
  {
    id: 2,
    name: "Shopping Cart App",
    description:
      "E-commerce web app with category filtering, sorting, price range, and a dynamic Redux-powered cart.",
    stack: ["Next.js", "Redux Toolkit", "Tailwind CSS"],
    image: "/projects-image/shopping-cart.png",
    url: "https://my-react-cart-project1.netlify.app/",
  },
  {
    id: 5,
    name: "Car Showcase",
    description:
      "Car catalogue with custom filters, search, and pagination, fetching real-time data from Rapid API.",
    stack: ["Next.js", "Tailwind CSS", "Headless UI", "Rapid API"],
    image: "/projects-image/car-showcase.png",
    url: "https://nextjs-car-showcase1.netlify.app/",
  },
  {
    id: 6,
    name: "Unsplash Image Gallery",
    description:
      "A sleek image gallery app powered by the Unsplash API. Explore and search high-quality photos.",
    stack: ["React", "Tailwind CSS", "Unsplash API"],
    image: "/projects-image/unsplash-image.png",
    url: "https://my-react-unsplash-image-project.netlify.app/",
  },
  {
    id: 8,
    name: "Anime Vault",
    description:
      "Explore popular anime series with server-side rendering, infinite scroll, and a responsive masonry layout.",
    stack: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    image: "/projects-image/anime-vault.png",
    url: "https://nextjs-anime-vault.netlify.app/",
  },
];
