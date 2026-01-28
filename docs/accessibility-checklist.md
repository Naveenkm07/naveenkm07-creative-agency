# Accessibility checklist

Use this list when replacing placeholder content or adding new components.

## Semantics

- Use correct headings (`h1`..`h6`) in order.
- Prefer semantic elements: `header`, `main`, `nav`, `section`, `footer`.

## Keyboard

- All interactive elements must be reachable via keyboard.
- Ensure visible focus states on:
  - buttons
  - links
  - form inputs
  - dialog close buttons

## Dialogs / overlays

- Use accessible dialogs (Headless UI `Dialog`).
- Ensure escape key closes the dialog.
- Ensure focus is trapped inside while open.

## Forms

- Every input needs a `<label>`.
- Provide clear error text and `aria-describedby` for invalid fields.

## Motion

- Respect `prefers-reduced-motion`.
- Avoid motion-only meaning (content must be readable without animation).

## Contrast

- Validate color contrast for text on light/dark backgrounds.
- Check hover/active/focus states too.

## Images

- Provide meaningful `alt` text.
- Decorative images should use empty `alt`.
