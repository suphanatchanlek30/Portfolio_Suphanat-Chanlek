// data/projects.ts

/**
 * Projects - data only, no styling.
 * Sourced from the resume's Projects section and the previous portfolio's
 * project write-ups. Only projects with an available screenshot are listed
 * here (public/projects/); add more by dropping an image in and following
 * the same shape.
 */

export type ProjectItem = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  /** Path under /public */
  image: string;
  techStack: string[];
  role?: string;
  link?: { label: string; href: string };
};

export const projectsContent = {
  sectionTitle: "Projects",
  sectionSubtitle: "A selection of things I've designed, built, and shipped.",
} as const;

export const projectItems: ProjectItem[] = [
  {
    id: "cubic",
    title: "CUBIC - Building Information Catalog",
    tagline: "Centralizing Chulalongkorn University's building data.",
    description:
      "CUBIC centralizes Chulalongkorn University's building information, which was previously scattered across departments in inconsistent, duplicate, and outdated files with no version control. The platform provides a centralized BIM data catalog - building type, year built, floor area, and more - with secure, easy access. Admins can register buildings, review and approve BIM file requests with audit-ready documentation, and manage users; general users can browse buildings, request BIM file access, and track request status. Built as a foundation for a future Smart Campus connecting energy, safety, and facility-management systems.",
    image: "/projects/Chulalongkorn University Building Information Catalog CUBIC.png",
    techStack: ["Next.js", "Go", "PostgreSQL", "AWS EC2", "AWS Cognito", "AWS S3", "Cloudflare"],
    role: "Built and deployed the end-to-end BIM/IFC workflow - access, processing, tracking, and 3D visualization - with authentication, authorization, and RBAC for secure BIM access and approval workflows.",
  },
  {
    id: "sos-backoffice",
    title: "SOS Backoffice Dashboard",
    tagline: "Production backoffice for a food-surplus platform.",
    description:
      "Contributed to the SOS Backoffice by implementing additional frontend features in Next.js/TypeScript, integrating with a NestJS backend to extend end-to-end management across the system. Worked closely with UI/UX to translate Figma specs into responsive, accessible views using Tailwind CSS and reusable components. Focused on production-grade flows - data tables, forms, filters, and pagination - while strengthening state management and error handling, and collaborated with backend to clarify API contracts and fix live-environment issues.",
    image: "/projects/SOS Backoffice Dashboard.webp",
    techStack: ["Next.js", "Nest.js", "Tailwind CSS", "TypeScript", "PostgreSQL"],
  },
  {
    id: "bmv-showtime",
    title: "Big Mountain Village 2026 Showtime",
    tagline: "3,300+ users in 7 days - plan your festival schedule, live.",
    description:
      "A showtime planner for Big Mountain Village 2026, a two-day music festival with 94 shows across 5 stages and a Silence Disco. Festival-goers pick the artists they want to see, catch overlapping set times before they happen, share their schedule with friends, and follow what's on stage in real time. It reached 3,300+ users within 7 days, ranked #1 in search results, and consistently served 1,000+ concurrent users during the event.",
    image: "/projects/Big-Mountain-Music-Village-ShowTime.png",
    techStack: ["Next.js", "Tailwind CSS", "Vercel", "SEO"],
    link: {
      label: "Visit Live Site",
      href: "https://big-mountain-music-village-showtime.vercel.app",
    },
  },
  {
    id: "doh-bim-dashboard",
    title: "DOH BIM Dashboard",
    tagline: "Manage and compare BIM models for highway construction.",
    description:
      "A web platform for managing BIM models and tracking construction projects for Thailand's Department of Highways. Teams keep each project's details, documents, and models in one place; uploaded IFC files are converted to 3D automatically and viewed in the browser, where users can inspect individual elements and compare a model with its previous version to see what was added, moved, or removed. It also covers model approval and 4D progress tracking.",
    image: "/projects/DOH-BIM-Dashboard.png",
    techStack: ["Next.js", "Go (Fiber)", "PostgreSQL", "GORM", "Tailwind CSS", "Docker", "Amazon S3", "Cloudflare"],
    role: "Built the 3D viewer and responsive UI, plus the backend API for IFC conversion and file storage.",
  },
  {
    id: "thai-gov-processor",
    title: "Thai Gov Photo & Doc Processor",
    tagline: "Build once, promote everywhere - CI/CD and GitOps on AWS.",
    description:
      "A web app that resizes photos and merges PDFs to the strict file specs of Thai government application systems, built as a real workload for a team-style delivery pipeline from scratch. Uploads are processed in memory, and only the results are stored, in an S3 bucket that expires them automatically. Terraform provisions the AWS infrastructure and K3s runs the app. Jenkins lints, tests, builds, and blocks critical vulnerabilities with Trivy, then Argo CD deploys from Git. Each image is built once and promoted unchanged from dev to staging to production, with zero-downtime rolling updates, post-deploy smoke tests, rollback by git revert, nightly Terraform drift checks, and Discord alerts.",
    image: "/projects/Thai-Gov-Processor-card.png",
    techStack: ["K3s", "Argo CD", "Terraform", "Jenkins", "Trivy", "AWS EC2", "Amazon ECR", "Amazon S3", "Docker", "Go (Gin)", "Next.js"],
    role: "Built the app, the AWS infrastructure, and the CI/CD and GitOps pipeline end to end.",
    link: {
      label: "View on GitHub",
      href: "https://github.com/suphanatchanlek30/Thai-Gov-Processor",
    },
  },
  {
    id: "ai-master-atlas",
    title: "AI Master Atlas",
    tagline: "46 chapters of AI reference docs, from basics to advanced.",
    description:
      "A searchable AI reference in Thai that covers the whole field in one place: 46 chapters across 8 categories, from math foundations and classical ML to deep learning, LLMs and RAG, evaluation, and MLOps. Readers search any topic, model, or term, read a short summary, adjust values in interactive examples, and go deeper when they need to. It also has a model-selection guide for 21 problem types with baselines and metrics, a model index, a metrics reference with worked calculations, and a bank of 52 interview questions with a 32-term glossary.",
    image: "/projects/AI-Master-Atlas-card.png",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    link: {
      label: "Visit Live Site",
      href: "https://ai-atlas-gamma-green.vercel.app/",
    },
  },
  {
    id: "wasty-website",
    title: "Wasty - SOS Spark Project",
    tagline: "Landing page turning surplus food into support.",
    description:
      "A fully responsive landing page for SOS Spark Project (Spark.Everloaf), an innovation program that leverages AI, gamified experiences, and community action to turn surplus food into meaningful support for people in need. Showcases the project story and goals, the statistical impact of donations, detailed partner profiles, a feature tour of the in-game system, and reviews from contributors. Built to real client requirements, focused on clarity, accessibility, and conversion.",
    image: "/projects/SparkWorld Wasty-website.png",
    techStack: ["Next.js", "Tailwind CSS"],
  },
  {
    id: "k-sure",
    title: "K Sure",
    tagline: "KBTG Kampus Hackathon 2026 - safer rental deposits.",
    description:
      "K Sure is a prototype built for KBTG Kampus Hackathon 2026 (Intern Edition, Software Engineering & Quality track) to fight rental-deposit scams. Instead of transferring a booking fee and deposit upfront, the tenant holds the money in their own account and releases it step by step: the booking fee after viewing the room, the deposit after moving in. Unreleased funds are refunded automatically if the deal expires or is cancelled, and the tenant is warned before transferring money outside the deal. Landlords create a deal and share a QR code, then follow its status in real time. Under the hood, a server-side state machine checks role, status, ownership, and version on every transition, with idempotent requests, optimistic concurrency, and a simulated ledger. All 14 screens are covered by Playwright E2E and visual regression tests against the Figma designs, and the demo is deployed with Terraform on AWS EC2 and Vercel. All money and identity data is simulated.",
    image: "/projects/K-Sure.png",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Go (Fiber)", "PostgreSQL", "Playwright", "Docker", "Terraform", "AWS EC2", "Vercel"],
  },
  {
    id: "federated-learning-dashboard",
    title: "Federated Learning Dashboard",
    tagline: "Research visualization for the PADIN Project.",
    description:
      "A visualization dashboard for the PADIN Project's federated learning research - model performance and experiment metadata derived from FL logs, presented in a minimal, documentation-first style for clear research communication. Tracks a global research network across Thailand and Japan (2 countries, 2 universities, 10+ researchers) while fully preserving local data ownership. Live convergence analysis shows global and per-site F1 scores across training rounds, alongside data-processed and session-duration metrics on an interactive participation map.",
    image: "/projects/Federated Learning Dashboard/Home Page.png",
    techStack: ["Next.js", "Go (Fiber)", "PostgreSQL", "GORM", "Leaflet.js", "AWS EC2", "AWS S3"],
    role: "Built the dashboard for annotation management, model visualization, and the federated research network map.",
  },
  {
    id: "scam-mai",
    title: "Scam Mai",
    tagline: "Check the risk before you transfer, over LINE.",
    description:
      "Scam Mai is a scam-prevention and preventive cyber-insurance platform that lets users check the risk of a transfer before sending money over LINE, while managing coverage and claims in one place. It uses AI and \"ScamGraph\" - a relationship-graph analysis of transfer data - to reduce the chance of falling victim to fraud and to lighten the claims process when an incident does happen.",
    image: "/projects/Scam mai.png",
    techStack: ["Next.js", "TypeScript", "Supabase", "LINE Messaging API"],
    role: "Full-stack developer - built the platform end-to-end.",
  },
  {
    id: "inscence",
    title: "INSCENCE",
    tagline: "Winner, SSPI Hackathon 2024 - travel meets film locations.",
    description:
      "INSCENCE is a responsive, API-driven platform that guides users to real Thai locations featured in films and TV series. Led the frontend, delivering a clean, mobile-first UI with seamless API integration. Built for the SSPI Hackathon 2024 Prototype Competition (Science Thammasat), the project won First Place and earned strong praise from the judging panel.",
    image: "/projects/INSCENCE.png",
    techStack: ["React.js", "Tailwind CSS", "Node.js", "MongoDB", "Cloudinary"],
    role: "Frontend lead - UI/UX implementation and API integration.",
  },
];
