export function Marquee() {
  const items = [
    "Design",
    "Development",
    "UI Systems",
    "Accessibility",
    "Performance",
    "SEO",
    "Brand",
    "Motion",
  ];

  const loop = [...items, ...items];

  return (
    <section aria-label="Marquee" className="bg-bg py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-black/5 bg-white/60 shadow-lg dark:border-white/10 dark:bg-zinc-900/40">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-bg to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-bg to-transparent" />

          <div className="flex w-[200%] animate-marquee select-none">
            {loop.map((label, idx) => (
              <div
                key={`${label}-${idx}`}
                className="flex items-center gap-4 px-8 py-6 whitespace-nowrap"
              >
                <span className="text-sm font-semibold tracking-wide text-text">
                  {label}
                </span>
                <span
                  className="h-2 w-2 rounded-full bg-primary"
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
