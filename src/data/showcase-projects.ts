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
    url: "https://github.com/mdfahim18/B8A2",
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
      "This is a simple weather application built with Next.js, Tailwind CSS, and TypeScript. It allows users to view the current weather of their location as well as search for weather information in other locations. Features include current weather conditions for the user's location, searching weather in other locations, converting temperature from Kelvin to Celsius, converting wind speed from m/s to km/h, and determining day or night in the specified location.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Axios", "React Query"],
    image: "/projects-image/weather-app.png",
    url: "https://nextjs-weather-app-indol.vercel.app/",
  },
  {
    id: 4,
    name: "Shadcn Dashboard",
    description:
      "A modern, responsive dashboard interface built with Shadcn UI and Tailwind CSS. It features a clean layout with sidebar navigation, summary cards, data tables and charts for visualizing analytics, designed to be a reusable dashboard foundation for web applications.",
    stack: ["Next.js", "React", "Tailwind CSS", "Shadcn UI"],
    image: "/projects-image/shadecn-dashboard.png",
    url: "https://shadecn-dashboard-mu.vercel.app/",
  },
  {
    id: 2,
    name: "Shopping Cart App",
    description:
      "An e-commerce web application built with Next.js and Redux Toolkit. Users can browse product categories (Electronics, Jewelry, Men's Clothing, Women's Clothing), view product details with price, rating and description, add products to cart, increment/decrement/remove items, clear the cart, filter by price range and ratings, sort by reviews/price, see a loading animation while fetching, and use a Redux-powered sidebar navigation.",
    stack: ["Next.js", "Redux Toolkit", "Tailwind CSS", "Axios", "React Toastify"],
    image: "/projects-image/shopping-cart.png",
    url: "https://my-react-cart-project1.netlify.app/",
    features: [
      "Browse products by category",
      "Product details with price and rating",
      "Add, increment, decrement, remove cart items",
      "Clear entire cart",
      "Filter by price range and ratings",
      "Sort by reviews and price",
      "Loading animation while fetching",
      "Redux-powered sidebar navigation",
    ],
  },
  {
    id: 5,
    name: "Car Showcase",
    description:
      "A car showcase built with Next.js that fetches car data from a Rapid API and displays it in a user-friendly interface. Features include a car catalogue, search by model, custom filters (fuel type, year of production, etc.), and pagination to browse multiple pages of car listings.",
    stack: ["Next.js", "Tailwind CSS", "Headless UI", "Rapid API"],
    image: "/projects-image/car-showcase.png",
    url: "https://nextjs-car-showcase1.netlify.app/",
    features: [
      "Car catalogue",
      "Search by model",
      "Custom filters (fuel type, year)",
      "Pagination for car listings",
    ],
  },
  {
    id: 6,
    name: "Unsplash Image Gallery",
    description:
      "A sleek image gallery app powered by the Unsplash API. Users can search and explore high-quality, royalty-free photos in a fully responsive interface with fast image loading, clean grid layouts, and smooth browsing across desktop and mobile.",
    stack: ["React", "Tailwind CSS", "Unsplash API"],
    image: "/projects-image/unsplash-image.png",
    url: "https://my-react-unsplash-image-project.netlify.app/",
  },
  {
    id: 8,
    name: "Anime Vault",
    description:
      "Anime Vault is a web application that lets users explore a curated collection of popular anime series. Built with Next.js server-side rendering, it shows each anime's name, genre, episode count, score, and high-quality image, with a sleek, responsive interface. Features include browsing anime on the homepage, dynamic Load More on scroll, detailed anime cards, eye-catching animations, and full responsiveness across desktop, tablet and mobile.",
    stack: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "React Intersection Observer"],
    image: "/projects-image/anime-vault.png",
    url: "https://nextjs-anime-vault.netlify.app/",
    features: [
      "Browse anime",
      "Load more on scroll",
      "Detailed anime cards",
      "Eye-catching design",
      "Fully responsive",
    ],
  },
];
