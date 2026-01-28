import Image from "next/image";
import Link from "next/link";

import { Reveal } from "@/components/motion/Reveal";
import { portfolioProjects } from "@/lib/portfolio";

/**
 * Home page portfolio preview.
 */
export function PortfolioPreview() {
  const projects = portfolioProjects.slice(0, 6);

  return (
    <section id="work" className="bg-bg py-20" aria-label="Portfolio preview">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="text-center">
          <h2 className="text-3xl font-bold text-text sm:text-4xl">Our work</h2>
          <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">
            A small collection of case study-style layouts and UI patterns.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, idx) => (
            <Reveal key={p.id} delay={idx * 0.05}>
              <div className="group overflow-hidden rounded-3xl border border-black/5 bg-white/70 shadow-lg dark:border-white/10 dark:bg-zinc-900/40">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />

                  <div className="absolute inset-0 bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <p className="px-6 text-center text-sm text-white">
                      {p.summary}
                    </p>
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

                  <h3 className="mt-4 text-xl font-semibold text-text">
                    {p.title}
                  </h3>

                  <Link
                    href={`/work/${p.slug}`}
                    className="mt-4 inline-flex items-center font-semibold text-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2 rounded"
                  >
                    View case study <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link href="/work" className="apple-button">
            Explore all projects
          </Link>
        </div>
      </div>
    </section>
  );
}
