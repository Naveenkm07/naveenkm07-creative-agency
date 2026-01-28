import Link from "next/link";
import type { ReactNode } from "react";
import {
  Accessibility,
  Code2,
  LayoutTemplate,
  Search,
  Smartphone,
  Zap,
} from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";

type Service = {
  title: string;
  description: string;
  icon: ReactNode;
  href: string;
};

const services: Service[] = [
  {
    title: "Website Design",
    description:
      "Modern layouts with clear hierarchy, strong spacing, and a brand-first visual system.",
    icon: <LayoutTemplate className="h-6 w-6" aria-hidden="true" />,
    href: "/contact",
  },
  {
    title: "Front-end Development",
    description:
      "Component-driven builds with responsive breakpoints, clean code, and reliable performance.",
    icon: <Code2 className="h-6 w-6" aria-hidden="true" />,
    href: "/contact",
  },
  {
    title: "SEO Foundations",
    description:
      "Semantic markup, meta tags, accessible headings, and technical SEO-ready structure.",
    icon: <Search className="h-6 w-6" aria-hidden="true" />,
    href: "/contact",
  },
  {
    title: "Mobile-first UX",
    description:
      "Touch-friendly layouts, readable typography, and navigation patterns that feel effortless.",
    icon: <Smartphone className="h-6 w-6" aria-hidden="true" />,
    href: "/contact",
  },
  {
    title: "Performance Optimization",
    description:
      "Image optimization, smart loading, and polished interactions that keep pages snappy.",
    icon: <Zap className="h-6 w-6" aria-hidden="true" />,
    href: "/contact",
  },
  {
    title: "Accessibility",
    description:
      "Keyboard navigation, focus states, contrast checks, and ARIA only where needed.",
    icon: <Accessibility className="h-6 w-6" aria-hidden="true" />,
    href: "/contact",
  },
];

/**
 * Services grid (cards + micro-interactions).
 */
export function Services() {
  return (
    <section id="services" className="bg-bg py-20" aria-label="Services">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="text-center">
          <h2 className="text-4xl font-bold tracking-tight text-text sm:text-5xl">
            Services built for growth
          </h2>
          <p className="mt-4 text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            Clean design, clear messaging, and robust implementation—so your
            website can communicate, convert, and scale.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <Reveal key={service.title} delay={idx * 0.05}>
              <div className="hover-lift rounded-3xl border border-black/5 bg-white/70 p-8 shadow-lg dark:border-white/10 dark:bg-zinc-900/40">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[rgba(255,212,21,0.18)] text-black dark:text-white">
                  {service.icon}
                </div>

                <h3 className="mt-6 text-xl font-semibold text-text">
                  {service.title}
                </h3>

                <p className="mt-2 text-gray-700 dark:text-gray-300">
                  {service.description}
                </p>

                <div className="mt-6">
                  <Link
                    href={service.href}
                    className="text-primary font-semibold hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2 rounded"
                  >
                    Learn more →
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
