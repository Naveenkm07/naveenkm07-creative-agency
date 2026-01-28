import Link from "next/link";

import { siteConfig } from "@/lib/site";

/**
 * Footer with site links + social links.
 * Content is placeholder and should be replaced with real company details.
 */
export function SiteFooter() {
  const footerLinks = [
    { label: "About", href: "/about" },
    { label: "Work", href: "/work" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ];

  return (
    <footer className="border-t border-gray-300/60 bg-bg">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <nav aria-label="Footer" className="grid grid-cols-2 gap-3 sm:flex sm:justify-center sm:gap-10">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2 rounded"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-10 flex justify-center gap-6">
          {siteConfig.socialLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,212,21,0.7)] focus-visible:ring-offset-2 rounded"
            >
              {l.label}
            </a>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-gray-600 dark:text-gray-300">
          © 2026 Naveenkm07. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
