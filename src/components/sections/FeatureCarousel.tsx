"use client";

import * as React from "react";
import { Dialog } from "@headlessui/react";
import { AnimatePresence, motion } from "framer-motion";

type Feature = {
  title: string;
  description: string;
  icon: string;
  details: string;
};

const features: Feature[] = [
  {
    title: "Minimal design",
    description: "Clean aesthetics that keep the focus on your message.",
    icon: "✨",
    details:
      "We use intentional whitespace, consistent typography, and clear hierarchy to keep pages readable and premium—without feeling empty.",
  },
  {
    title: "SEO-ready structure",
    description: "Semantic HTML, sensible metadata, and performance best practices.",
    icon: "🔍",
    details:
      "From headings to Open Graph tags, we bake in discoverability and technical SEO foundations so your site can scale.",
  },
  {
    title: "Responsive by default",
    description: "Layouts that adapt smoothly across breakpoints.",
    icon: "📱",
    details:
      "We design and implement mobile-first, then enhance for tablet and desktop—ensuring consistent spacing and interactions.",
  },
  {
    title: "Fast performance",
    description: "Optimized assets, smart loading, and lean UI.",
    icon: "⚡",
    details:
      "Fast sites retain attention. We optimize images, reduce layout shift, and keep interactions snappy.",
  },
  {
    title: "Accessibility",
    description: "Inclusive patterns with strong focus states and keyboard flow.",
    icon: "🌈",
    details:
      "We follow practical WCAG guidance—semantic HTML first, ARIA only when necessary, and visible focus for everyone.",
  },
];

/**
 * Horizontal draggable feature cards + detail modal.
 */
export function FeatureCarousel() {
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const [dragWidth, setDragWidth] = React.useState(0);

  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState<Feature | null>(null);

  React.useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const calc = () => {
      setDragWidth(Math.max(0, el.scrollWidth - el.offsetWidth));
    };

    calc();
    window.addEventListener("resize", calc);

    return () => window.removeEventListener("resize", calc);
  }, []);

  const openModal = (f: Feature) => {
    setActive(f);
    setOpen(true);
  };

  return (
    <section
      aria-label="Why choose us"
      className="bg-gradient-to-b from-bg to-black/0 py-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-text">Why teams choose us</h2>
          <p className="mt-3 text-gray-700 dark:text-gray-300">
            A set of patterns that make websites feel refined—and work harder.
          </p>
        </div>

        <div ref={trackRef} className="mt-12 cursor-grab overflow-hidden">
          <motion.div
            drag="x"
            dragConstraints={{ left: -dragWidth, right: 0 }}
            whileTap={{ cursor: "grabbing" }}
            className="flex"
          >
            {features.map((f) => (
              <motion.div
                key={f.title}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
                className="min-w-[300px] h-[400px] p-8 m-4 bg-white/70 dark:bg-zinc-900/40 rounded-3xl shadow-lg flex flex-col justify-between border border-black/5 dark:border-white/10"
              >
                <div>
                  <div className="text-4xl">{f.icon}</div>
                  <h3 className="mt-4 text-xl font-semibold text-text">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-gray-700 dark:text-gray-300">
                    {f.description}
                  </p>
                </div>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => openModal(f)}
                    className="text-primary font-semibold hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2 rounded"
                  >
                    Learn more →
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {open && active ? (
          <Dialog
            as="div"
            className="relative z-50"
            open={open}
            onClose={() => setOpen(false)}
          >
            <motion.div
              className="fixed inset-0 bg-black/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <div className="fixed inset-0 flex items-center justify-center p-4">
              <Dialog.Panel className="w-full max-w-lg">
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 20 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="rounded-2xl bg-white p-8 shadow-xl dark:bg-zinc-900"
                >
                <div className="flex items-start justify-between gap-4">
                  <Dialog.Title className="text-2xl font-bold text-text">
                    {active.title}
                  </Dialog.Title>

                  <button
                    type="button"
                    className="rounded-md px-3 py-2 text-sm font-semibold hover:bg-black/5 dark:hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2"
                    onClick={() => setOpen(false)}
                  >
                    Close
                  </button>
                </div>

                <p className="mt-4 text-gray-700 dark:text-gray-300">
                  {active.details}
                </p>
                </motion.div>
              </Dialog.Panel>
            </div>
          </Dialog>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
