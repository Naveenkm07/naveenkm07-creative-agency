"use client";

import * as React from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

type Step = {
  step: string;
  title: string;
  description: string;
  details: string;
};

const steps: Step[] = [
  {
    step: "01",
    title: "Discovery",
    description: "We align on goals, scope, and the story your site should tell.",
    details:
      "You'll get a clear outline of pages, content blocks, and a structure that supports conversion—before we touch visuals.",
  },
  {
    step: "02",
    title: "Design",
    description: "We design a clean system for layout, typography, and spacing.",
    details:
      "We focus on readability, hierarchy, and a consistent component language so the UI feels premium across breakpoints.",
  },
  {
    step: "03",
    title: "Build",
    description: "We implement the UI with responsive, accessible components.",
    details:
      "You'll get a modern Next.js build with Tailwind tokens, sensible motion, and performance-minded assets.",
  },
  {
    step: "04",
    title: "Launch",
    description: "We ship, validate, and hand off a site that's easy to extend.",
    details:
      "We provide deployment guidance, basic SEO hygiene, and a clean structure you can grow without rewrites.",
  },
];

export function Timeline() {
  const ref = React.useRef<HTMLElement | null>(null);
  const [expanded, setExpanded] = React.useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      ref={ref}
      className="bg-bg py-20 overflow-hidden"
      aria-label="Timeline"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="text-center">
          <h2 className="text-3xl font-bold text-text sm:text-4xl">
            A clear process
          </h2>
          <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">
            Discovery, design, build, launch—repeatable and transparent.
          </p>
        </Reveal>

        <div className="relative mt-16">
          {/* Center guide line (desktop) */}
          <div
            className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-black/10 dark:bg-white/10 lg:block"
            aria-hidden="true"
          />
          <motion.div
            className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 origin-top bg-primary lg:block"
            style={{ scaleY: lineScaleY }}
            aria-hidden="true"
          />

          <div className="space-y-10 lg:space-y-16">
            {steps.map((s, idx) => {
              const left = idx % 2 === 0;
              const isOpen = expanded === idx;
              const contentId = `timeline-details-${idx}`;

              return (
                <div
                  key={s.step}
                  className="relative lg:grid lg:grid-cols-2 lg:gap-x-12"
                >
                  {/* Dot */}
                  <div
                    className="pointer-events-none absolute left-1/2 top-8 hidden -translate-x-1/2 lg:block"
                    aria-hidden="true"
                  >
                    <div className="h-4 w-4 rounded-full bg-primary shadow-glow" />
                  </div>

                  <div
                    className={cn(
                      left ? "lg:pr-12" : "lg:col-start-2 lg:pl-12",
                      left ? "lg:text-right" : "lg:text-left"
                    )}
                  >
                    <Reveal delay={idx * 0.05}>
                      <div className="rounded-3xl border border-black/5 bg-white/70 p-8 shadow-lg dark:border-white/10 dark:bg-zinc-900/40">
                        <div
                          className={cn(
                            "flex items-baseline gap-4",
                            left ? "lg:justify-end" : "lg:justify-start"
                          )}
                        >
                          <span className="text-xs font-bold tracking-[0.2em] text-primary">
                            {s.step}
                          </span>
                          <h3 className="text-xl font-semibold text-text">
                            {s.title}
                          </h3>
                        </div>

                        <p className="mt-3 text-gray-700 dark:text-gray-300">
                          {s.description}
                        </p>

                        <button
                          type="button"
                          onClick={() =>
                            setExpanded((prev) => (prev === idx ? null : idx))
                          }
                          aria-expanded={isOpen}
                          aria-controls={contentId}
                          className={cn(
                            "mt-6 inline-flex items-center text-primary font-semibold hover:underline underline-offset-4",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2 rounded"
                          )}
                        >
                          {isOpen ? "Hide details" : "View details"}
                          <span aria-hidden="true" className="ml-1">
                            {isOpen ? "↑" : "→"}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen ? (
                            <motion.div
                              id={contentId}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className={cn(left ? "lg:text-right" : "lg:text-left")}
                            >
                              <p className="mt-4 text-sm text-gray-700 dark:text-gray-300">
                                {s.details}
                              </p>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </div>
                    </Reveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
