"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Dialog } from "@headlessui/react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href: string;
};

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/**
 * Sticky header with:
 * - Logo
 * - Desktop navigation
 * - CTA button
 * - Theme toggle
 * - Mobile hamburger menu with animated panel
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 280);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-40 w-full",
        "transition-all duration-200",
        isScrolled
          ? "bg-bg/80 backdrop-blur-md shadow-md rounded-full mx-auto my-2 max-w-7xl"
          : "bg-bg/0"
      )}
    >
      <nav
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8",
          isScrolled ? "h-16" : "h-20"
        )}
        aria-label="Global"
      >
        <div className="flex flex-1 items-center gap-3">
          <Link
            href="/"
            className="-m-1.5 p-1.5 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2 rounded-md"
            aria-label="Go to homepage"
          >
            <Image
              src="/assets/placeholders/logo-mark.svg"
              alt="Studio logo"
              width={48}
              height={48}
              className={cn(
                "transition-all",
                isScrolled ? "h-8 w-8" : "h-12 w-12"
              )}
              priority
            />
            <span
              className={cn("font-bold", isScrolled ? "text-lg" : "text-xl")}
            >
              Web Studio
            </span>
          </Link>
        </div>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center justify-center gap-x-2">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-semibold leading-6 px-4 py-2 rounded-sm",
                  "transition-all hover:text-primary hover:border hover:border-zinc-600",
                  active ? "text-yellow-500" : "text-text"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Right side controls */}
        <div className="flex flex-1 justify-end items-center gap-3">
          <Link
            href="/contact"
            className={cn(
              "hidden sm:inline-flex",
              "apple-button",
              "px-6 py-2 text-sm"
            )}
          >
            Book a call
          </Link>

          <ThemeToggle className={cn(isScrolled ? "scale-90" : "scale-100")} />

          {/* Mobile menu trigger */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Mobile menu dialog */}
      <AnimatePresence>
        {mobileOpen ? (
          <Dialog
            as="div"
            className="relative z-50 md:hidden"
            open={mobileOpen}
            onClose={setMobileOpen}
          >
            <motion.div
              className="fixed inset-0 bg-black/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <div className="fixed inset-0 overflow-hidden">
              <div className="absolute inset-0 overflow-hidden">
                <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
                  <motion.div
                    className="pointer-events-auto w-screen max-w-md"
                    initial={{ x: 420 }}
                    animate={{ x: 0 }}
                    exit={{ x: 420 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  >
                    <Dialog.Panel className="h-full bg-bg p-6 shadow-xl">
                      <div className="flex items-center justify-between">
                        <Dialog.Title className="text-lg font-semibold">
                          Menu
                        </Dialog.Title>
                        <button
                          type="button"
                          className="rounded-md p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2"
                          onClick={() => setMobileOpen(false)}
                          aria-label="Close menu"
                        >
                          <X className="h-6 w-6" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-6 space-y-2">
                        {navItems.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              "block rounded-md px-4 py-3 text-base font-semibold",
                              "hover:bg-black/5 dark:hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2"
                            )}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>

                      <div className="mt-6">
                        <Link
                          href="/contact"
                          onClick={() => setMobileOpen(false)}
                          className="apple-button w-full"
                        >
                          Book a call
                        </Link>
                      </div>
                    </Dialog.Panel>
                  </motion.div>
                </div>
              </div>
            </div>
          </Dialog>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
