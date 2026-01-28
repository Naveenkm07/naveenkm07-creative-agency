export type PortfolioProject = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  tags: string[];
  year: string;
  role: string;
  stack: string[];
  image: {
    src: string;
    alt: string;
  };
  highlights: string[];
};

/**
 * Placeholder portfolio content.
 * Replace these with real case studies and properly licensed imagery.
 */
export const portfolioProjects: PortfolioProject[] = [
  {
    id: "p1",
    slug: "corporate-business-website",
    title: "Corporate / Business Website",
    summary:
      "Clean, trust-focused sites for companies that need a professional web presence.",
    description:
      "Home, Services, Team, Careers, Contact, CMS for content updates, SEO basics.",
    tags: ["Corporate", "SEO", "CMS"],
    year: "2026",
    role: "Design + Development",
    stack: ["Next.js", "Tailwind", "Sanity", "SEO"],
    image: {
      src: "/assets/placeholders/projects/project-corporate.svg",
      alt: "Abstract placeholder thumbnail for Corporate / Business Website project",
    },
    highlights: [
      "Hero with client logo bar and a subtle sticky header for trust-building navigation.",
      "Team cards with hover lift and accessible layout patterns.",
      "CMS-backed sections for content updates and SEO-ready structure.",
    ],
  },
  {
    id: "p2",
    slug: "ecommerce-store-smb",
    title: "E-commerce Store (Small → Medium)",
    summary:
      "Product catalog, shopping cart, checkout, payment integration, order emails.",
    description:
      "Product filters, variants, secure payments (Stripe/PayPal), admin product CRUD.",
    tags: ["E-commerce", "Payments", "Conversion"],
    year: "2026",
    role: "Front-end + Integrations",
    stack: ["Next.js", "Tailwind", "Stripe", "Shopify Headless"],
    image: {
      src: "/assets/placeholders/projects/project-ecommerce.svg",
      alt: "Abstract placeholder thumbnail for E-commerce Store project",
    },
    highlights: [
      "Quick add to cart, cart slide-in, product image zoom, animated checkout progress.",
      "Product filters and variants designed for keyboard and touch.",
      "Payment-ready checkout patterns with clear, conversion-focused CTAs.",
    ],
  },
  {
    id: "p3",
    slug: "saas-landing-admin-dashboard",
    title: "SaaS Landing + Admin Dashboard",
    summary:
      "Conversion-optimized landing page + signups + simple analytics dashboard for users.",
    description:
      "Pricing & auth, feature pages, onboarding flow, basic usage metrics.",
    tags: ["SaaS", "Dashboard", "Auth"],
    year: "2026",
    role: "Product UI + Development",
    stack: ["Next.js", "Tailwind", "Supabase", "Recharts"],
    image: {
      src: "/assets/placeholders/projects/project-saas.svg",
      alt: "Abstract placeholder thumbnail for SaaS Landing + Admin Dashboard project",
    },
    highlights: [
      "Pricing toggle, onboarding checklist, chart micro-animations.",
      "Pricing & auth flow designed for clarity and conversion.",
      "Responsive dashboard layout with readable data density.",
    ],
  },
  {
    id: "p4",
    slug: "portfolio-personal-brand",
    title: "Portfolio / Personal Brand Website",
    summary:
      "High-impact visual portfolio for creatives (photographers, designers, devs).",
    description:
      "Project gallery, case study pages, résumé/download, contact + booking.",
    tags: ["Portfolio", "Visual", "Case Study"],
    year: "2026",
    role: "Design + Development",
    stack: ["Next.js", "MDX", "Tailwind"],
    image: {
      src: "/assets/placeholders/projects/project-portfolio.svg",
      alt: "Abstract placeholder thumbnail for Portfolio / Personal Brand Website project",
    },
    highlights: [
      "Masonry grid, hover tags, full-screen project modal.",
      "Case study pages designed for storytelling and clarity.",
      "Fast, responsive layouts with accessible focus states.",
    ],
  },
  {
    id: "p5",
    slug: "blog-editorial-content-site-cms",
    title: "Blog / Editorial / Content Site (CMS)",
    summary:
      "Fast, SEO-friendly blog or publication with tagging, author profiles, and subscriptions.",
    description:
      "CMS, RSS, comments (Disqus/Commento), lazy images, structured data.",
    tags: ["Content", "SEO", "CMS"],
    year: "2026",
    role: "Content Architecture + Development",
    stack: ["Next.js", "Tailwind", "Sanity", "SEO"],
    image: {
      src: "/assets/placeholders/projects/project-content.svg",
      alt: "Abstract placeholder thumbnail for Blog / Editorial / Content Site (CMS) project",
    },
    highlights: [
      "Read progress bar, share buttons, related posts cards.",
      "Author profiles and tagging designed for discoverability.",
      "Structured data patterns for better search previews.",
    ],
  },
  {
    id: "p6",
    slug: "landing-page-conversion-funnel",
    title: "Landing Page + Conversion Funnel",
    summary:
      "Single-purpose page built to maximize signups or leads (campaign / product launch).",
    description:
      "Hero CTA, social proof, features, pricing, A/B friendly structure, analytics.",
    tags: ["Landing", "Conversion", "A/B"],
    year: "2026",
    role: "Conversion UI + Development",
    stack: ["Next.js", "Tailwind", "Analytics", "Serverless Forms"],
    image: {
      src: "/assets/placeholders/projects/project-funnel.svg",
      alt: "Abstract placeholder thumbnail for Landing Page + Conversion Funnel project",
    },
    highlights: [
      "Sticky CTA, animated stats, scroll-triggered sections.",
      "A/B-friendly layout blocks and conversion-first messaging.",
      "Form UX designed for speed, clarity, and accessibility.",
    ],
  },
  {
    id: "p7",
    slug: "membership-subscription-platform",
    title: "Membership / Subscription Platform",
    summary:
      "Content gated behind subscriptions: courses, premium articles, communities.",
    description:
      "Paywall, tiered access, recurring billing, user profile, content library.",
    tags: ["Membership", "Subscription", "Learning"],
    year: "2026",
    role: "Product UI + Integrations",
    stack: ["Next.js", "Stripe Subscriptions", "Clerk"],
    image: {
      src: "/assets/placeholders/projects/project-membership.svg",
      alt: "Abstract placeholder thumbnail for Membership / Subscription Platform project",
    },
    highlights: [
      "Onboarding modal, locked/unlocked badges, progress trackers.",
      "Tiered access UX with clear upgrade pathways.",
      "Subscription-ready flows with accessible components.",
    ],
  },
  {
    id: "p8",
    slug: "marketplace-multi-vendor-mini-mvp",
    title: "Marketplace / Multi-vendor Mini (MVP)",
    summary:
      "Small marketplace where multiple vendors list products/services and customers purchase.",
    description:
      "Vendor onboarding, product catalog, payments split, order management.",
    tags: ["Marketplace", "Multi-vendor", "Payments"],
    year: "2026",
    role: "MVP Build + Payments",
    stack: ["Next.js", "Serverless Functions", "Stripe"],
    image: {
      src: "/assets/placeholders/projects/project-marketplace.svg",
      alt: "Abstract placeholder thumbnail for Marketplace / Multi-vendor Mini (MVP) project",
    },
    highlights: [
      "Vendor badges, filter/sort, vendor mini profile popovers.",
      "Vendor onboarding optimized for speed and clarity.",
      "Payments split logic supported by serverless flows.",
    ],
  },
  {
    id: "p9",
    slug: "web-app-progressive-web-app-pwa",
    title: "Web App / Progressive Web App (PWA)",
    summary:
      "Interactive app (to-do, booking, scheduling, appointment), installable, offline caching.",
    description:
      "Client-side routing, service worker, push notifications (optional), responsive UI.",
    tags: ["PWA", "Offline", "Web App"],
    year: "2026",
    role: "Front-end App Development",
    stack: ["Next.js", "Workbox", "TypeScript"],
    image: {
      src: "/assets/placeholders/projects/project-pwa.svg",
      alt: "Abstract placeholder thumbnail for Web App / Progressive Web App (PWA) project",
    },
    highlights: [
      "Push snackbars, drag & drop, smooth offline fallback UI.",
      "Installable experience with responsive layouts.",
      "Offline caching patterns designed for reliability.",
    ],
  },
  {
    id: "p10",
    slug: "admin-dashboard-reporting-system",
    title: "Admin Dashboard & Reporting System",
    summary:
      "Internal tools for data, user management, and analytics for businesses.",
    description:
      "Auth, role permissions, charts, CSV export, CRUD tables.",
    tags: ["Admin", "Analytics", "Internal Tools"],
    year: "2026",
    role: "Dashboard UI + Data",
    stack: ["Next.js", "TanStack Table", "Recharts", "Supabase"],
    image: {
      src: "/assets/placeholders/projects/project-admin.svg",
      alt: "Abstract placeholder thumbnail for Admin Dashboard & Reporting System project",
    },
    highlights: [
      "Table column resize, row actions, export modal.",
      "Role-based UI states with predictable navigation.",
      "Charts and reporting patterns optimized for scanning.",
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return portfolioProjects.find((p) => p.slug === slug) ?? null;
}
