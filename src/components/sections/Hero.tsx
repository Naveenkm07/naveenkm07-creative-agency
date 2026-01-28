"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

/**
 * Hero section:
 * - Big gradient headline
 * - Supporting copy
 * - Primary + secondary CTA
 * - Floating illustration
 */
export function Hero() {
  return (
    <section
      className="relative isolate overflow-hidden bg-bg pt-28"
      aria-label="Hero"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/0 via-black/0 to-black/0" />

      <div className="mx-auto max-w-7xl px-6 py-16 lg:flex lg:items-center lg:gap-x-10 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-lg lg:flex-shrink-0">
          <motion.h1
            className="mt-6 text-4xl font-bold tracking-tight text-text sm:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span
              className={
                "bg-gradient-to-r from-[rgb(180,96,0)] via-[rgb(200,120,30)] to-[rgb(160,80,0)] text-transparent bg-clip-text " +
                "drop-shadow-[0_0_20px_rgba(200,120,30,0.35)] dark:from-[rgb(255,212,21)] dark:via-[rgb(253,233,170)] dark:to-[rgb(245,142,24)]"
              }
            >
              Websites that feel premium
            </span>
          </motion.h1>

          <motion.p
            className="mt-6 text-lg leading-8 text-gray-700 dark:text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            We build fast, accessible, conversion-focused web experiences—with a
            clean visual language, thoughtful micro-interactions, and SEO-ready
            structure.
          </motion.p>

          <motion.div
            className="mt-7 flex flex-wrap gap-2"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22 }}
          >
            {[
              "Accessible by default",
              "SEO-ready",
              "Performance-focused",
              "Mobile-first",
            ].map((label) => (
              <span
                key={label}
                className="inline-flex items-center rounded-full border border-black/10 bg-white/70 px-3 py-1 text-xs font-semibold text-text shadow-sm backdrop-blur dark:border-white/10 dark:bg-zinc-900/40"
              >
                <span
                  className="mr-2 h-1.5 w-1.5 rounded-full bg-primary"
                  aria-hidden="true"
                />
                {label}
              </span>
            ))}
          </motion.div>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Link href="/contact" className="apple-button">
              Get a free project outline
            </Link>

            <Link
              href="/work"
              className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-text transition-colors hover:bg-black/5 dark:hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2"
            >
              View recent work <span aria-hidden="true">→</span>
            </Link>
          </motion.div>

          <motion.dl
            className="mt-10 grid max-w-xl grid-cols-3 gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.38 }}
          >
            <div className="rounded-2xl border border-black/5 bg-white/60 p-4 text-center shadow-sm dark:border-white/10 dark:bg-zinc-900/30">
              <dt className="text-xs font-semibold text-gray-600 dark:text-gray-300">
                Typical delivery
              </dt>
              <dd className="mt-1 text-sm font-bold text-text">1-7 days</dd>
            </div>
            <div className="rounded-2xl border border-black/5 bg-white/60 p-4 text-center shadow-sm dark:border-white/10 dark:bg-zinc-900/30">
              <dt className="text-xs font-semibold text-gray-600 dark:text-gray-300">
                Lighthouse focus
              </dt>
              <dd className="mt-1 text-sm font-bold text-text">90+</dd>
            </div>
            <div className="rounded-2xl border border-black/5 bg-white/60 p-4 text-center shadow-sm dark:border-white/10 dark:bg-zinc-900/30">
              <dt className="text-xs font-semibold text-gray-600 dark:text-gray-300">
                Support
              </dt>
              <dd className="mt-1 text-sm font-bold text-text">Friendly & fast</dd>
            </div>
          </motion.dl>
        </div>

        <motion.div
          className="mx-auto mt-16 lg:mt-0"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
        >
          <div className="relative">
            <motion.div
              className="pointer-events-none absolute -inset-12 -z-10 rounded-[48px]"
              animate={{
                opacity: [0.35, 0.55, 0.35],
                scale: [0.98, 1.02, 0.98],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                background:
                  "radial-gradient(closest-side, rgba(245,142,24,0.35), rgba(255,212,21,0.18), rgba(0,0,0,0))",
                filter: "blur(18px)",
              }}
              aria-hidden="true"
            />

            <motion.span
              className="pointer-events-none absolute -right-2 top-10 h-4 w-4 rounded-full bg-primary/70"
              animate={{ y: [0, -10, 0], opacity: [0.55, 0.9, 0.55] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            />
            <motion.span
              className="pointer-events-none absolute left-8 bottom-10 h-3 w-3 rounded-full bg-[rgba(245,142,24,0.55)]"
              animate={{ y: [0, 12, 0], opacity: [0.35, 0.75, 0.35] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            />

            <Image
              src="/assets/placeholders/hero-illustration.svg"
              alt="Abstract illustration representing a modern web build"
              width={520}
              height={520}
              className="w-[520px] max-w-full animate-floating"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
