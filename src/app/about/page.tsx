import type { Metadata } from "next";
import Link from "next/link";

import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about this demo studio and how we approach web projects.",
};

export default function AboutPage() {
  const values = [
    {
      title: "Clarity",
      description:
        "We prioritize structure, hierarchy, and readable layouts so visitors understand your offer fast.",
    },
    {
      title: "Craft",
      description:
        "Polished spacing, typography, and motion details create a premium feel without clutter.",
    },
    {
      title: "Performance",
      description:
        "Fast pages keep users engaged. We optimize assets and build with modern best practices.",
    },
    {
      title: "Accessibility",
      description:
        "Keyboard support, focus states, and semantic HTML make the experience work for more people.",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Understand",
      description:
        "We map goals, audience, and the actions you want people to take. Then we define the pages and content blocks that support that outcome.",
    },
    {
      step: "02",
      title: "Design",
      description:
        "We create a clean layout system with consistent spacing, typography, and components so the site feels cohesive across every page.",
    },
    {
      step: "03",
      title: "Build",
      description:
        "We implement the UI with accessible components, sensible motion, and performance-minded assets to keep everything fast and smooth.",
    },
    {
      step: "04",
      title: "Launch",
      description:
        "We ship, verify, and hand over a structure that is easy to maintain and extend as your work grows.",
    },
  ];

  const toolkit = [
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "Headless UI",
    "SEO fundamentals",
    "Accessibility-first",
    "Performance budgets",
  ];

  return (
    <div className="pt-28">
      <section className="bg-bg py-20" aria-label="About">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-text sm:text-5xl">
              About this studio
            </h1>
            <p className="mt-4 text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
              A small studio focused on clean UI, strong fundamentals, and modern
              web builds that feel premium and stay maintainable.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-7">
              <div className="rounded-3xl border border-black/5 bg-white/70 p-10 shadow-lg dark:border-white/10 dark:bg-zinc-900/40">
                <h2 className="text-2xl font-bold text-text">How we work</h2>
                <p className="mt-4 text-gray-700 dark:text-gray-300">
                  We build websites the same way we build products: start with the
                  outcome, design a clear system, then implement it with care.
                  Every section is intentional—from hierarchy and spacing to
                  interaction states and load performance.
                </p>
                <p className="mt-4 text-gray-700 dark:text-gray-300">
                  The result is a site that communicates quickly, looks sharp on
                  every device, and is easy to update when you add new work.
                </p>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5" delay={0.05}>
              <div className="rounded-3xl border border-black/5 bg-white/70 p-10 shadow-lg dark:border-white/10 dark:bg-zinc-900/40">
                <h2 className="text-2xl font-bold text-text">What you can expect</h2>
                <ul className="mt-5 space-y-3 text-gray-700 dark:text-gray-300">
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                    <span>Clear timelines and lightweight communication.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                    <span>Accessible components with visible focus states.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                    <span>Fast pages with stable layout and optimized assets.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                    <span>Maintainable code you can grow without rewrites.</span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
            {values.map((v, idx) => (
              <Reveal key={v.title} delay={idx * 0.05}>
                <div className="hover-lift rounded-3xl border border-black/5 bg-white/70 p-8 shadow-lg dark:border-white/10 dark:bg-zinc-900/40">
                  <h2 className="text-xl font-bold text-text">{v.title}</h2>
                  <p className="mt-3 text-gray-700 dark:text-gray-300">
                    {v.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-20">
            <Reveal className="text-center">
              <h2 className="text-3xl font-bold text-text sm:text-4xl">Process</h2>
              <p className="mt-4 text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
                A simple, repeatable flow that keeps projects focused and moving.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {steps.map((s, idx) => (
                <Reveal key={s.step} delay={idx * 0.05}>
                  <div className="hover-lift rounded-3xl border border-black/5 bg-white/70 p-8 shadow-lg dark:border-white/10 dark:bg-zinc-900/40">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-xl font-bold text-text">{s.title}</h3>
                      <span className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                        {s.step}
                      </span>
                    </div>
                    <p className="mt-3 text-gray-700 dark:text-gray-300">{s.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-20">
            <Reveal className="text-center">
              <h2 className="text-3xl font-bold text-text sm:text-4xl">Toolkit</h2>
              <p className="mt-4 text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
                A modern stack for fast builds, clean UX, and long-term
                maintainability.
              </p>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="mt-10 rounded-3xl border border-black/5 bg-white/70 p-8 shadow-lg dark:border-white/10 dark:bg-zinc-900/40">
                <div className="flex flex-wrap justify-center gap-3">
                  {toolkit.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-text dark:border-white/10 dark:bg-zinc-950"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-20">
            <div className="rounded-3xl border border-black/5 bg-gradient-to-b from-white/70 to-white/40 p-10 shadow-lg dark:border-white/10 dark:from-zinc-900/50 dark:to-zinc-900/30">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <h2 className="text-2xl font-bold text-text">Ready to build something clean and fast?</h2>
                  <p className="mt-3 text-gray-700 dark:text-gray-300">
                    Share a few details and we will reply with a suggested plan and next steps.
                  </p>
                </div>
                <div className="lg:col-span-4 flex lg:justify-end">
                  <Link href="/contact" className="apple-button">
                    Get in touch
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
