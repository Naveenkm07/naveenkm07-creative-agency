"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Dialog } from "@headlessui/react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

import { portfolioProjects, type PortfolioProject } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

export function WorkGrid() {
  const tags = React.useMemo(() => {
    const set = new Set<string>();
    for (const p of portfolioProjects) {
      for (const t of p.tags) set.add(t);
    }
    return ["All", ...Array.from(set)];
  }, []);

  const [activeTag, setActiveTag] = React.useState<string>("All");
  const [open, setOpen] = React.useState(false);
  const [activeProject, setActiveProject] = React.useState<PortfolioProject | null>(
    null
  );

  const filtered =
    activeTag === "All"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.tags.includes(activeTag));

  const openQuickView = (p: PortfolioProject) => {
    setActiveProject(p);
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    setActiveProject(null);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {tags.map((tag) => {
          const active = tag === activeTag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              aria-pressed={active}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-semibold transition-colors",
                "border border-black/10 bg-white/70 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2",
                "dark:border-white/10 dark:bg-zinc-900/40 dark:hover:bg-zinc-900/60",
                active ? "text-yellow-600" : "text-text"
              )}
            >
              {tag}
            </button>
          );
        })}
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="group overflow-hidden rounded-3xl border border-black/5 bg-white/70 shadow-lg dark:border-white/10 dark:bg-zinc-900/40"
          >
            <div className="relative h-64 overflow-hidden">
              <Image
                src={p.image.src}
                alt={p.image.alt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />

              <div className="absolute inset-0 bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="absolute inset-0 flex items-end justify-between gap-3 p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <button
                  type="button"
                  onClick={() => openQuickView(p)}
                  className="rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-black hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2"
                >
                  Quick view
                </button>

                <Link
                  href={`/work/${p.slug}`}
                  className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-black hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2"
                >
                  Case study
                </Link>
              </div>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap gap-2">
                {p.tags.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-[rgba(255,212,21,0.18)] px-3 py-1 text-xs font-semibold text-black dark:text-white"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <h3 className="mt-4 text-xl font-semibold text-text">{p.title}</h3>
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                {p.summary}
              </p>

              <div className="mt-5">
                <Link
                  href={`/work/${p.slug}`}
                  className="inline-flex items-center font-semibold text-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2 rounded"
                >
                  View case study <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {open && activeProject ? (
          <Dialog
            as="div"
            className="relative z-50"
            open={open}
            onClose={close}
          >
            <motion.div
              className="fixed inset-0 bg-black/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <div className="fixed inset-0 flex items-center justify-center p-4">
              <Dialog.Panel className="w-full max-w-2xl">
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                  className="overflow-hidden rounded-3xl bg-white shadow-xl dark:bg-zinc-900"
                >
                <div className="relative h-56">
                  <Image
                    src={activeProject.image.src}
                    alt={activeProject.image.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 768px"
                  />

                  <button
                    type="button"
                    onClick={close}
                    className="absolute right-4 top-4 inline-flex items-center justify-center rounded-full bg-white/90 p-2 text-black hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2"
                    aria-label="Close dialog"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="p-8">
                  <Dialog.Title className="text-2xl font-bold text-text">
                    {activeProject.title}
                  </Dialog.Title>

                  <p className="mt-3 text-gray-700 dark:text-gray-300">
                    {activeProject.description}
                  </p>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <p className="text-sm font-semibold text-text">Highlights</p>
                      <ul className="mt-3 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                        {activeProject.highlights.slice(0, 3).map((h) => (
                          <li key={h} className="flex gap-2">
                            <span
                              className="mt-2 h-1.5 w-1.5 rounded-full bg-primary"
                              aria-hidden="true"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-text">Details</p>
                      <dl className="mt-3 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                        <div className="flex justify-between gap-4">
                          <dt className="font-semibold">Year</dt>
                          <dd>{activeProject.year}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="font-semibold">Role</dt>
                          <dd>{activeProject.role}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      href={`/work/${activeProject.slug}`}
                      onClick={close}
                      className="apple-button"
                    >
                      View case study
                    </Link>

                    <Link
                      href="/contact"
                      onClick={close}
                      className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white px-8 py-3 font-semibold text-text transition-colors hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2 dark:border-white/10 dark:bg-zinc-900 dark:hover:bg-white/10"
                    >
                      Start a project
                    </Link>
                  </div>
                </div>
                </motion.div>
              </Dialog.Panel>
            </div>
          </Dialog>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
