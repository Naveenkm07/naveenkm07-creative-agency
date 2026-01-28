# SEO checklist

## Metadata

- Set page-level `metadata` for:
  - title
  - description
  - OpenGraph
- Ensure canonical URLs are correct (`siteConfig.url`).

## Structured data

- JSON-LD is injected in `src/app/layout.tsx` for Organization.
- Update `siteConfig.socialLinks` and `siteConfig.url` to match your real brand.

## Indexing

- `src/app/robots.ts` defines indexing rules.
- `src/app/sitemap.ts` outputs a sitemap including case-study routes.

## Content

- Ensure each page has:
  - exactly one `h1`
  - descriptive headings
  - meaningful link text (avoid Click here)

## Performance

- Use `next/image` for images.
- Keep CLS low (set stable dimensions, avoid layout shift).
