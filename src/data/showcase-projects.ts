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
  problem?: string;
  features?: string[];
  highlights?: string[];
  challenges?: string[];
}

export const showcaseProjects: ShowcaseProject[] = [
  {
    id: 1,
    name: "EventHive",
    year: "2025",
    role: "Backend Developer",
    description:
      "EventHive is a scalable, modular backend platform for managing community events, ticket reservations with seat-count inventory, and role-based event organization. Built with a feature-based layered architecture (route → controller → service) and raw parameterized SQL on PostgreSQL, it provides a structured REST API that is easy to maintain and extend.",
    problem:
      "Organizers needed a reliable way to publish and manage community events, while attendees needed a simple flow to browse events, book tickets with accurate seat inventory, and cancel bookings—without double-booking or inconsistent data. EventHive solves this with stateless JWT auth, role-based access (attendee/organizer), and transactional seat handling.",
    highlights: [
      "Layered architecture with routes, controllers, and services",
      "Stateless JWT authentication with role-based access control (attendee vs organizer)",
      "Attendees can browse events, book tickets, view booking history, and cancel bookings",
      "Organizers can create, update, and delete only their own events",
      "Seat-count inventory: booking deducts available seats; cancellation restores them",
      "Validation with Zod and structured success/error response patterns",
      "PostgreSQL with raw parameterized SQL (no ORM) and typed query layer",
      "Cascade delete for cancelled bookings; events with confirmed bookings cannot be deleted",
      "HTTP status codes used precisely (401/403/404/409/400) for auth, role, ownership, and conflicts",
      "REST API fully tested in Postman; scales cleanly from prototype to production traffic",
    ],
    challenges: [
      "Preventing double-booking and overselling by keeping available_seats consistent on booking and cancellation",
      "Recalculating available_seats correctly when an organizer changes total_seats (blocked if below sold tickets)",
      "Enforcing ownership checks beyond roles (organizer cannot edit/delete another organizer's event; user cannot cancel someone else's booking)",
      "Blocking organizers from booking their own events and attendees from organizer-only actions with correct 403 responses",
      "Handling cascade rules: events with confirmed bookings cannot be deleted, while cancelled bookings are removed with the event",
      "Keeping error responses consistent across validation, auth, ownership, and business-rule failures",
    ],
    stack: ["Node.js", "Express.js", "TypeScript", "PostgreSQL", "Postman"],
    image: "/projects-image/event-hive.png",
    url: "https://eventhive-assignment-2.vercel.app/",
    githubUrl: "https://github.com/mdfahim18/B8A2",
  },
  {
    id: 7,
    name: "School Management System",
    year: "2025",
    role: "Frontend Developer",
    description:
      "A powerful frontend application designed to manage various school activities—assignments, books, courses, classes, messaging, and fee tracking—with a clean, intuitive interface. Built with Next.js, Tailwind CSS, NextAuth and Recharts, it delivers secure authentication and clear data visualization for school data.",
    problem:
      "Schools often manage assignments, library records, courses, classes, messaging and fee payments across disconnected spreadsheets and paper. This project provides one centralized, role-secure frontend where staff can add and manage records, send messages, and see insights through interactive charts.",
    highlights: [
      "Secure sign-in and sign-out implemented with NextAuth",
      "Interactive pie and bar charts using Recharts for detailed school-data insights",
      "Assignments management: add, view and manage assignments for students",
      "Books and library management: add books and manage library records",
      "Course and class management through easy-to-use forms",
      "Messaging system to send and receive messages within the school network",
      "Fee payment tracking with financial record management",
      "Global state management with Redux Toolkit and headless tables with TanStack Table",
      "Accessible UI components using Radix UI popover/select and react-day-picker for dates",
      "Responsive, utility-first styling with Tailwind CSS",
    ],
    challenges: [
      "Structuring global state with Redux Toolkit across many management modules",
      "Wiring secure authentication (NextAuth) with protected management screens",
      "Building reusable forms and data tables for assignments, books, courses and classes",
      "Turning raw school data into readable insights with Recharts pie/bar charts",
      "Keeping the interface consistent and responsive across many CRUD-heavy pages",
    ],
    stack: [
      "Next.js",
      "Tailwind CSS",
      "NextAuth",
      "Recharts",
      "Redux Toolkit",
      "React Day Picker",
    ],
    image: "/projects-image/school-manage-system.png",
    url: "https://school-management-system-gamma-two.vercel.app/",
    githubUrl: "https://github.com/mdfahim18/SCL-MGT-SYS",
  },
  {
    id: 3,
    name: "Weather App",
    year: "2025",
    role: "Frontend Developer",
    description:
      "A simple weather application built with Next.js, Tailwind CSS and TypeScript. Users can view the current weather of their own location and search for weather information in other locations, with smart unit conversions and a clean, responsive interface.",
    problem:
      "Checking the weather should be quick and readable. This app solves that by showing current conditions for the user's location instantly and letting them search any other city, while converting raw API values (Kelvin and m/s) into familiar units (Celsius and km/h) and showing day or night correctly for the searched location.",
    highlights: [
      "Displays current weather conditions for the user's location",
      "Search weather information for other locations",
      "Converts temperature from Kelvin to Celsius",
      "Converts wind speed from meters per second to kilometers per hour",
      "Determines whether it is day or night in the specified location",
      "Uses Next.js API fetching with a weather provider (OpenWeatherMap)",
      "API key kept in .env.local as NEXT_PUBLIC_WEATHER_API_KEY",
      "Responsive UI built with Tailwind CSS and typed with TypeScript",
    ],
    challenges: [
      "Converting raw API units (Kelvin, m/s) into human-friendly Celsius and km/h",
      "Detecting day vs night reliably for the searched location",
      "Handling location-based weather and city search with a clean loading state",
      "Keeping the API key configuration clear via .env.local",
      "Making the layout responsive and readable across devices",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Axios", "React Query"],
    image: "/projects-image/weather-app.png",
    url: "https://nextjs-weather-app-indol.vercel.app/",
    githubUrl: "https://github.com/mdfahim18/nextjs-weather-app",
  },
  {
    id: 4,
    name: "Shadcn Dashboard",
    year: "2025",
    role: "Frontend Developer",
    description:
      "A responsive and modern dashboard interface built with Next.js, React, Tailwind CSS and Shadcn UI for managing data and insights. It provides reusable stat cards with Lucide icons, TanStack Table-powered data tables with pagination, and Recharts bar charts for monthly analytics, forming a clean dashboard foundation for web applications.",
    problem:
      "Dashboards often need a consistent, reusable UI foundation to show stats, tables and charts without rebuilding components on every page. This project solves that by providing a clean Shadcn UI dashboard starter with reusable cards, paginated data tables and responsive chart components.",
    highlights: [
      "Responsive Shadcn UI dashboard layout",
      "Reusable stat Card component with Lucide icon, amount and description",
      "TanStack Table data tables with pagination and Shadcn Table styling",
      "Recharts bar chart for monthly analytics with dollar-formatted axis",
      "Utility-first styling with Tailwind CSS and cn() helper (clsx + tailwind-merge)",
      "Clean, modern and user-friendly interface for managing data and insights",
      "Built with Next.js, React, TypeScript and Tailwind CSS",
    ],
    challenges: [
      "Designing reusable, consistent UI components (cards, tables, charts) with Shadcn UI",
      "Wiring TanStack Table pagination and column rendering with Shadcn Table primitives",
      "Integrating Recharts bar charts responsively with custom axis formatting",
      "Maintaining a clean utility layer (cn / clsx / tailwind-merge) across components",
      "Keeping the dashboard responsive and readable across screen sizes",
    ],
    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Shadcn UI",
      "TanStack Table",
      "Recharts",
      "Lucide React",
    ],
    image: "/projects-image/shadecn-dashboard.png",
    url: "https://shadecn-dashboard-mu.vercel.app/",
    githubUrl: "https://github.com/mdfahim18",
  },
  {
    id: 2,
    name: "Shopping Cart App",
    year: "2025",
    role: "Frontend Developer",
    description:
      "A modern e-commerce web application built with Next.js, TypeScript and Redux Toolkit. Users can browse products by category, view details (price, rating, description), filter and sort items, and manage a fully functional shopping cart with toast notifications and a Redux-powered sidebar navigation.",
    problem:
      "Building a shopping cart across multiple categories requires predictable global state and smooth filtering. This project solves that by centralizing cart operations, category navigation, filtering and sorting in Redux Toolkit, giving users a fast, responsive shopping experience without page reloads.",
    highlights: [
      "Browse products by category: Electronics, Jewelry, Men's Clothing, Women's Clothing",
      "Product details view including price, rating and description",
      "Add products to cart, increment, decrement, remove items and clear the entire cart",
      "Filter products by price range and customer ratings",
      "Sort products by customer reviews, price low-to-high and price high-to-low",
      "Loading animation while product data is being fetched",
      "Redux-powered sidebar navigation with category links and toggle open/close",
      "Toast notifications for cart actions using React Toastify",
      "Product data fetched from Fake Store API via Axios",
      "Built with TypeScript (~97% of codebase), Next.js, Tailwind CSS and Redux Toolkit",
    ],
    challenges: [
      "Managing complex cart operations (increment, decrement, remove, clear) cleanly in Redux Toolkit",
      "Combining category, price range and rating filters with multiple sort modes simultaneously",
      "Syncing Redux-powered sidebar category navigation with Next.js routing and page state",
      "Handling async product fetching with proper loading states and error handling",
      "Keeping cart and filter UI responsive across desktop and mobile screens",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "Axios",
      "React Toastify",
    ],
    image: "/projects-image/shopping-cart.png",
    url: "https://my-react-cart-project1.netlify.app/",
    githubUrl: "https://github.com/mdfahim18/nextjs-shopping-cart",
  },
  {
    id: 5,
    name: "Car Showcase",
    year: "2025",
    role: "Frontend Developer",
    description:
      "A car showcase built with Next.js that fetches car data from a Rapid API and displays it in a user-friendly interface. The project includes a car catalogue, search by model, custom filters (fuel type, year of production and more) and pagination to browse multiple pages of car listings.",
    problem:
      "Browsing a large car catalogue can quickly become overwhelming without good filtering. This project solves that by providing a searchable, filterable and paginated car catalogue so users can quickly find the exact car they want based on model, fuel type, year and other attributes.",
    highlights: [
      "Car catalogue: explore a wide range of cars available in the catalogue",
      "Search: easily search for specific car models using the search bar",
      "Custom filters: filter cars by fuel type, year of production and more",
      "Pagination: navigate through multiple pages of car listings",
      "Accessible UI components powered by Headless UI",
      "Car data fetched dynamically from Rapid API",
      "Responsive, utility-first styling with Tailwind CSS",
      "Clean, user-friendly interface built on Next.js",
    ],
    challenges: [
      "Designing custom filters (fuel type, year, etc.) that work together smoothly with search",
      "Integrating Rapid API data and handling loading states gracefully",
      "Implementing pagination that stays in sync with active search and filter state",
      "Building accessible dropdown/select components with Headless UI",
      "Keeping the car catalogue UI responsive and readable across devices",
    ],
    stack: ["Next.js", "Tailwind CSS", "Headless UI", "Rapid API"],
    image: "/projects-image/car-showcase.png",
    url: "https://nextjs-car-showcase1.netlify.app/",
    githubUrl: "https://github.com/mdfahim18/nextjs-cars-showcase-project",
  },
  {
    id: 6,
    name: "Unsplash Image Gallery",
    year: "2025",
    role: "Frontend Developer",
    description:
      "A sleek image gallery app powered by the Unsplash API. Built with React, Context API and a custom Axios hook, users can search collections and explore high-quality photos in a clean, responsive interface with loading and error states.",
    problem:
      "Finding and browsing curated Unsplash collections usually means juggling raw API URLs and prop-heavy state. This project solves that by wrapping Unsplash collection search in a custom useAxios hook and sharing response, loading and fetchData through Context API, so Search and Images components stay clean and decoupled.",
    highlights: [
      "Search Unsplash collections by keyword in real time",
      "Custom useAxios hook managing response, loading and error states",
      "Context API (ImagesContext) sharing data and fetchData without prop drilling",
      "Initial collection fetch on mount with query support (e.g. cats)",
      "Search button automatically disabled when input is empty",
      "Displays collection preview photos using item.urls.small in a responsive gallery",
      "Centralized axios.defaults.baseURL configured for https://api.unsplash.com",
      "Clean, reusable component split: Search, Images, Image and useAxios",
    ],
    challenges: [
      "Designing a reusable custom hook (useAxios) to handle async API calls and loading/error states",
      "Avoiding prop drilling by wiring fetchData and response through React Context",
      "Mapping nested Unsplash collection preview_photos safely into the gallery UI",
      "Handling empty search input (disabling submit) and clearing input after search",
      "Keeping the gallery responsive while loading external images",
    ],
    stack: ["React", "JavaScript", "Context API", "Axios", "Unsplash API", "CSS"],
    image: "/projects-image/unsplash-image.png",
    url: "https://my-react-unsplash-image-project.netlify.app/",
    githubUrl: "https://github.com/mdfahim18/react-unsplash-image-project",
  },
  {
    id: 8,
    name: "Anime Vault",
    year: "2025",
    role: "Frontend Developer",
    description:
      "Anime Vault is a web application that lets users explore a curated collection of popular anime series. Built with Next.js server-side rendering, React, Tailwind CSS, Framer Motion and React Intersection Observer, it shows each anime's name, genre, episode count, score and high-quality image in a sleek, responsive interface.",
    problem:
      "Browsing anime catalogues often means slow client-rendered pages and poor SEO. Anime Vault solves that by using Next.js server-side rendering for fast first contentful paint, SEO-friendly pages and better social sharing, while dynamically loading more anime as the user scrolls for an endless, smooth browsing experience.",
    highlights: [
      "Browse anime: explore a variety of anime series displayed on the homepage",
      "Load More: dynamically loads additional anime series as users scroll down",
      "Detailed information: each anime card shows name, genre, episode count and score",
      "Eye-catching design with high-quality images and smooth animations",
      "Fully responsive across desktop, tablet and mobile devices",
      "Next.js server-side rendering for better performance, SEO, social sharing and accessibility",
      "Framer Motion for smooth transitions and animations",
      "React Intersection Observer powering the infinite Load More feature",
      "Server-rendered content for faster Time to Interactive and improved security",
    ],
    challenges: [
      "Implementing infinite Load More cleanly with React Intersection Observer",
      "Balancing server-side rendering benefits (SEO, FCP) with client-side interactivity",
      "Designing smooth Framer Motion animations without hurting performance",
      "Displaying rich anime metadata (genre, episodes, score) in a responsive card grid",
      "Keeping the masonry-like layout consistent across desktop and mobile screens",
    ],
    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "React Intersection Observer",
    ],
    image: "/projects-image/anime-vault.png",
    url: "https://nextjs-anime-vault.netlify.app/",
    githubUrl: "https://github.com/mdfahim18/anime-vault",
  },
];
