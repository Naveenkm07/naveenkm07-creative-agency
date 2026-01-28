import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getProjectBySlug } from "@/lib/portfolio";

type PageProps = {
  params: {
    slug: string;
  };
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return {
      title: "Project not found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
    },
  };
}

export default function WorkDetailPage({ params }: PageProps) {
  const project = getProjectBySlug(params.slug);

  if (!project) notFound();

  return (
    <div className="pt-28">
      <section className="bg-bg py-12" aria-label="Case study">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Link
            href="/work"
            className="inline-flex items-center font-semibold text-primary hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2 rounded"
          >
            <span aria-hidden="true">←</span> Back to work
          </Link>

          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-start">
            <div className="relative h-96 overflow-hidden rounded-3xl border border-black/5 bg-white/70 shadow-lg dark:border-white/10 dark:bg-zinc-900/40">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>

            <div>
              <h1 className="text-4xl font-bold tracking-tight text-text sm:text-5xl">
                {project.title}
              </h1>

              <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">
                {project.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-[rgba(255,212,21,0.18)] px-3 py-1 text-xs font-semibold text-black dark:text-white"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <dl className="mt-8 grid grid-cols-2 gap-4 text-sm text-gray-700 dark:text-gray-300">
                <div>
                  <dt className="font-semibold text-text">Year</dt>
                  <dd className="mt-1">{project.year}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-text">Role</dt>
                  <dd className="mt-1">{project.role}</dd>
                </div>
              </dl>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/contact" className="apple-button">
                  Start a project
                </Link>

                <Link
                  href="/work"
                  className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white px-8 py-3 font-semibold text-text transition-colors hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2 dark:border-white/10 dark:bg-zinc-900 dark:hover:bg-white/10"
                >
                  Browse more
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-text">Overview</h2>
              <p className="mt-4 text-gray-700 dark:text-gray-300">
                {project.description}
              </p>

              <h2 className="mt-10 text-2xl font-bold text-text">Highlights</h2>
              <ul className="mt-4 space-y-3 text-gray-700 dark:text-gray-300">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span
                      className="mt-2 h-2 w-2 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="rounded-3xl border border-black/5 bg-white/70 p-8 shadow-lg dark:border-white/10 dark:bg-zinc-900/40">
              <h3 className="text-lg font-bold text-text">Stack</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold text-text dark:border-white/10 dark:bg-zinc-950"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <h3 className="mt-8 text-lg font-bold text-text">Next step</h3>
              <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
                Want something similar? Tell us about your goals and we&apos;ll reply
                with a plan.
              </p>

              <Link href="/contact" className="apple-button mt-6 w-full">
                Contact us
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
