# Style tokens

The project uses CSS variables (RGB channels) as design tokens and exposes them through Tailwind color utilities.

## Color tokens

Defined in `src/app/globals.css`:

- `--color-primary`: warm orange
- `--color-accent`: golden yellow
- `--color-bg`: warm off-white (light) / near-black (dark)
- `--color-text`: near-black (light) / white (dark)

Tailwind mapping (see `tailwind.config.ts`):

- `bg-bg`  background
- `text-text`  foreground text
- `text-primary`  accent / links

## Typography

Defined in `src/app/layout.tsx`:

- Google font: **Poppins**
- Weights: 400, 500, 600, 700
- Used as `font-sans` via `--font-sans`

## Motion

Tailwind animations in `tailwind.config.ts`:

- `animate-floating`
  - subtle up/down movement (used on the hero illustration)
- `animate-marquee`
  - horizontal marquee loop

## Buttons

Global component class in `src/app/globals.css`:

- `.apple-button`  pill button with gradient + glow hover

## Shadows

- `shadow-glow`  warm glow used for highlights/dots
