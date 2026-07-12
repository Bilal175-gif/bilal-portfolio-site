export type NavigationItem = {
  label: string;
  href: string;
};

export type Skill = {
  name: string;
  level: number;
};

export type SkillGroup = {
  title: string;
  icon: string;
  description: string;
  skills: Skill[];
};

export type Project = {
  title: string;
  slug: string;
  category: string;
  description: string;
  stack: string[];
  highlights: string[];
  preview: string[];
  image?: string;
  imageAlt?: string;
  liveUrl?: string;
  featured?: boolean;
};

export type ExperienceItem = {
  period: string;
  title: string;
  company: string;
  summary: string;
  highlights: string[];
};

export const navigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Learning", href: "/learning" },
  { label: "Contact", href: "/contact" },
];

export const profile = {
  name: "M Bilal Shah Gillani",
  role: "Creative Frontend Developer",
  tagline:
    "Designing immersive, high-performance web experiences where motion, depth, and clarity work together.",
  availability: "Open to modern frontend and product engineering opportunities",
  location: "Pakistan",
  linkedin: "https://www.linkedin.com/in/m-bilal-shah-gillani-3a7980220/",
  intro: [
    "Bilal leans toward frontend work where the details carry real weight: layouts feel deliberate, motion supports the story, and performance remains part of the craft.",
    "His portfolio direction blends polished interface systems, cinematic interaction design, and responsive implementation so the final experience feels premium without becoming heavy or distracting.",
  ],
  quickFacts: [
    { label: "Design Lens", value: "Immersive, dark, product-first" },
    { label: "Build Bias", value: "Motion with performance discipline" },
    { label: "Current Focus", value: "Next.js, GSAP, and 3D storytelling" },
  ],
  principles: [
    {
      title: "Motion With Intent",
      description:
        "Every transition, reveal, and hover treatment should clarify hierarchy or amplify the narrative, not compete with it.",
    },
    {
      title: "Systems Before Noise",
      description:
        "Reusable sections, consistent spacing, and clean component boundaries keep ambitious visuals maintainable over time.",
    },
    {
      title: "Depth Without Drag",
      description:
        "Rich visuals, subtle glow, and 3D presence are paired with lazy loading and restrained effects to keep the experience fast.",
    },
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend Systems",
    icon: "Code2",
    description:
      "Component architecture, responsive layout thinking, and modern React patterns for product-grade interfaces.",
    skills: [
      { name: "Next.js / React", level: 96 },
      { name: "Component Architecture", level: 92 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Responsive UI Engineering", level: 94 },
    ],
  },
  {
    title: "Motion & Narrative",
    icon: "Sparkles",
    description:
      "Scroll choreography and micro-interactions that add texture while preserving readability and flow.",
    skills: [
      { name: "GSAP / ScrollTrigger", level: 93 },
      { name: "Micro-interactions", level: 89 },
      { name: "Scroll Storytelling", level: 91 },
      { name: "Interaction Prototyping", level: 88 },
    ],
  },
  {
    title: "3D & Spatial UI",
    icon: "Orbit",
    description:
      "WebGL-driven scenes and perspective-based UI moments that create depth without overwhelming the page.",
    skills: [
      { name: "Three.js / React Three Fiber", level: 84 },
      { name: "Scene Composition", level: 80 },
      { name: "Lighting & Materials", level: 77 },
      { name: "3D UI Experiments", level: 82 },
    ],
  },
  {
    title: "Delivery & Quality",
    icon: "Gauge",
    description:
      "Performance-aware implementation with maintainable structure, lazy loading, and recruiter-friendly polish.",
    skills: [
      { name: "Code Splitting", level: 87 },
      { name: "Lazy Loading", level: 89 },
      { name: "Accessibility Passes", level: 83 },
      { name: "Performance Tuning", level: 86 },
    ],
  },
];

export const projects: Project[] = [
  {
    title: "LaunchMind AI",
    slug: "launchmind-ai",
    category: "AI Startup Platform",
    description:
      "A focused AI workspace that helps founders, students, and early teams turn raw ideas into startup-ready plans. LaunchMind brings idea analysis, feasibility reports, pitch-deck preparation, competitor research, SWOT analysis, and MVP planning into one clear product experience.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "AI Workflows"],
    highlights: [
      "Idea analysis and feasibility reporting",
      "Pitch decks, competitor research, and SWOT analysis",
      "Structured MVP planning from a single workspace",
    ],
    preview: ["Feasibility Report", "Pitch Deck", "MVP Plan"],
    image: "/projects/launchmind-og.jpg",
    imageAlt: "LaunchMind AI startup planning workspace preview",
    liveUrl: "https://launchmind.app",
    featured: true,
  },
  {
    title: "Healthcare Management App",
    slug: "healthcare-management-app",
    category: "Healthtech Platform",
    description:
      "A modern healthcare application built with TypeScript, Next.js, Tailwind CSS, and Appwrite, focused on appointment workflows, patient-facing clarity, and secure dashboard operations for everyday medical use.",
    stack: ["TypeScript", "Next.js", "Tailwind CSS", "Appwrite"],
    highlights: ["Appointment booking flow", "Patient and admin dashboards", "Appwrite-powered data handling"],
    preview: ["Appointments", "Patient Portal", "Care Records"],
  },
  {
    title: "Library Management System",
    slug: "library-management-system",
    category: "Operations System",
    description:
      "A library workflow platform built with Vue.js, JavaScript, Tailwind CSS, and Node.js for managing catalog visibility, borrow and return cycles, and smoother day-to-day admin control.",
    stack: ["Vue.js", "JavaScript", "Tailwind CSS", "Node.js"],
    highlights: ["Book issue and return flow", "Catalog and inventory tracking", "Administrative control panels"],
    preview: ["Book Catalog", "Borrow Logs", "Admin Access"],
  },
  {
    title: "E-Commerce Storefront",
    slug: "e-commerce-storefront",
    category: "Commerce Platform",
    description:
      "A responsive e-commerce application built with Vue.js, JavaScript, Tailwind CSS, and Node.js, designed around product discovery, cart flow, and a cleaner customer purchase journey.",
    stack: ["Vue.js", "JavaScript", "Tailwind CSS", "Node.js"],
    highlights: ["Product browsing and filters", "Cart and checkout journey", "Order management workflow"],
    preview: ["Product Grid", "Cart Flow", "Order Queue"],
  },
];

export const experience: ExperienceItem[] = [
  {
    period: "Today",
    title: "Frontend Experience Design",
    company: "Interactive web products",
    summary:
      "Building interfaces that combine product clarity with a cinematic feel, using motion and spacing to guide attention rather than distract from it.",
    highlights: ["Storytelling layouts", "UI polish", "Design-system thinking"],
  },
  {
    period: "Workflow",
    title: "Motion-led Implementation",
    company: "Animation systems and interaction detail",
    summary:
      "Using scroll logic, deliberate easing, and hover response to create rhythm across the page while keeping each interaction lightweight and purposeful.",
    highlights: ["GSAP sequences", "ScrollTrigger orchestration", "Micro-motion refinement"],
  },
  {
    period: "Delivery",
    title: "Performance-aware Engineering",
    company: "Responsive, maintainable builds",
    summary:
      "Pairing rich visuals with lazy-loaded scenes, modular components, and careful front-end structure so the end result feels polished and scalable.",
    highlights: ["Code splitting", "Responsive systems", "Maintainable architecture"],
  },
];

export const contact = {
  title: "Let's build something that feels as sharp as it performs.",
  description:
    "If you're hiring, collaborating, or exploring a polished product experience, LinkedIn is the fastest way to start the conversation.",
  primaryCta: {
    label: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/m-bilal-shah-gillani-3a7980220/",
  },
  secondaryCta: {
    label: "Jump to Projects",
    href: "/work",
  },
};
