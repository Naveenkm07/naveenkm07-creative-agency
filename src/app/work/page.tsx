import type { Metadata } from "next";

import { WorkGrid } from "@/components/work/WorkGrid";

export const metadata: Metadata = {
  title: "Work",
  description: "A selection of placeholder case studies and UI patterns.",
};

export default function WorkPage() {
  return (
    <div className="pt-28">
      <section className="bg-bg py-20" aria-label="Work">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-text sm:text-5xl text-center">
            Recent work
          </h1>
          <p className="mt-4 text-lg text-gray-700 dark:text-gray-300 text-center max-w-3xl mx-auto">
            Explore a set of placeholder case studies designed to demonstrate
            layout, motion, and component patterns.
          </p>

          <div className="mt-12">
            <WorkGrid />
          </div>
        </div>
      </section>
    </div>
  );
}
