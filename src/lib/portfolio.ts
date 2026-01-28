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
    slug: "aurora-photo",
    title: "Aurora Photo Studio",
    summary: "A clean portfolio site designed for fast browsing and crisp visuals.",
    description:
      "A modern, minimal photography portfolio with curated galleries, lightweight pages, and a polished contact flow.",
    tags: ["Portfolio", "Brand", "Performance"],
    year: "2025",
    role: "Design + Development",
    stack: ["Next.js", "Tailwind", "SEO"],
    image: {
      src: "/assets/placeholders/projects/project-aurora.svg",
      alt: "Abstract placeholder thumbnail for Aurora Photo Studio case study",
    },
    highlights: [
      "Galleries organized by story, not by file structure",
      "Mobile-first navigation and accessible image captions",
      "Optimized loading and smooth micro-interactions",
    ],
  },
  {
    id: "p2",
    slug: "nimbus-agency",
    title: "Nimbus Creative Agency",
    summary: "A bold agency landing page with clear sections and conversion-first CTAs.",
    description:
      "A responsive agency website featuring animated hero messaging, services, and a case study library.",
    tags: ["Agency", "Landing", "Animation"],
    year: "2025",
    role: "UI Engineering",
    stack: ["Next.js", "Framer Motion", "Tailwind"],
    image: {
      src: "/assets/placeholders/projects/project-nimbus.svg",
      alt: "Abstract placeholder thumbnail for Nimbus Creative Agency case study",
    },
    highlights: [
      "Sticky navigation with accessible mobile panel",
      "Reusable section components for fast iteration",
      "Clear hierarchy and generous whitespace",
    ],
  },
  {
    id: "p3",
    slug: "terra-commerce",
    title: "Terra Commerce",
    summary: "A product-led storefront concept with strong UX and consistent branding.",
    description:
      "A conceptual e-commerce UI focusing on product discovery, trust signals, and fast page transitions.",
    tags: ["E-commerce", "UX", "UI"],
    year: "2024",
    role: "UX + UI",
    stack: ["Next.js", "Tailwind", "Design System"],
    image: {
      src: "/assets/placeholders/projects/project-terra.svg",
      alt: "Abstract placeholder thumbnail for Terra Commerce case study",
    },
    highlights: [
      "Filter patterns designed for keyboard and touch",
      "Accessible components and predictable focus order",
      "Token-based styling for easy theming",
    ],
  },
  {
    id: "p4",
    slug: "atlas-saas",
    title: "Atlas SaaS Dashboard",
    summary: "A dashboard layout optimized for clarity, density, and readable data.",
    description:
      "A SaaS dashboard concept with clear information architecture, responsive tables, and refined empty states.",
    tags: ["SaaS", "Dashboard", "Design"],
    year: "2024",
    role: "Front-end Development",
    stack: ["React", "TypeScript", "Tailwind"],
    image: {
      src: "/assets/placeholders/projects/project-atlas.svg",
      alt: "Abstract placeholder thumbnail for Atlas SaaS Dashboard case study",
    },
    highlights: [
      "Responsive layout patterns for complex data",
      "Readable typography and consistent spacing",
      "Reusable card and table building blocks",
    ],
  },
  {
    id: "p5",
    slug: "saffron-learning",
    title: "Saffron Learning Hub",
    summary: "An educational microsite concept with a warm tone and clear navigation.",
    description:
      "A content-first site emphasizing readability, structured content blocks, and a friendly visual identity.",
    tags: ["Education", "Content", "SEO"],
    year: "2023",
    role: "Design + Content Structure",
    stack: ["Next.js", "SEO", "Content"],
    image: {
      src: "/assets/placeholders/projects/project-saffron.svg",
      alt: "Abstract placeholder thumbnail for Saffron Learning Hub case study",
    },
    highlights: [
      "Semantic headings and structured sections",
      "Readable spacing scale and accessible contrast",
      "Optimized metadata patterns for content pages",
    ],
  },
  {
    id: "p6",
    slug: "ember-events",
    title: "Ember Events",
    summary: "A clean event page concept with schedule blocks and quick contact routes.",
    description:
      "An event landing page with focused CTAs, agenda layout, and a simple registration/contact flow.",
    tags: ["Landing", "Events", "Conversion"],
    year: "2023",
    role: "Development",
    stack: ["Next.js", "Tailwind"],
    image: {
      src: "/assets/placeholders/projects/project-ember.svg",
      alt: "Abstract placeholder thumbnail for Ember Events case study",
    },
    highlights: [
      "Clear agenda layout optimized for scanning",
      "Focus-visible styles on all interactive elements",
      "Lightweight assets for fast load on mobile",
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return portfolioProjects.find((p) => p.slug === slug) ?? null;
}
