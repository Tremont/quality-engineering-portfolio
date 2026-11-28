# ADR 0003: Design system and site shell

- **Status:** Accepted
- **Deciders:** Site owner (djuan.dev)

## Context

The site presents Djuan Ellis (Quality Engineer | Test Automation | AI-Assisted Quality Engineering) to recruiters, hiring managers, QA directors, engineering managers, and SDET leads. It should read as a precise, engineering-grade product (closer to GitHub, Stripe, Linear, or Vercel than a generic portfolio), and the interface itself should show attention to quality and accessibility.

## Decision drivers

1. **Accessibility and readability**: WCAG 2.1 AA contrast, keyboard operability, visible focus.
2. **Recruiter-friendly clarity**: scannable layout, restrained styling, verified content only.
3. **Quality signal**: consistent tokens and components, tested in CI.
4. **Simplicity and privacy**: few dependencies, no third-party font or script requests.

## Options considered

### Option A: CSS-variable design tokens wired into Tailwind, hand-built components (chosen)

Tokens live in `src/app/globals.css` as CSS variables, with light values in `:root` and dark values in `.dark`. Tailwind v4 `@theme inline` maps them to utilities (`bg-surface`, `text-muted-foreground`, and so on). Components in `src/components/ui` use those utilities.

### Option B: Component library (shadcn/ui, MUI, Chakra)

Faster to start, but adds dependencies and a recognisable "template" look, and hides the design decisions this site is meant to demonstrate.

### Option C: Hard-coded Tailwind palette classes

Simplest, but theming requires duplicating `dark:` variants everywhere and there is no single source of truth.

## Decision

Option A, with the details below.

### Tokens

- **Palette:** slate neutrals with a blue primary and a cyan accent used sparingly. Semantic names: `background`, `surface`, `surface-muted`, `foreground`, `muted-foreground`, `border`, `border-strong`, `primary`, `primary-hover`, `primary-foreground`, `accent`, `success`.
- **Typography:** system font stack (no web-font requests). A Tailwind type scale with a consistent heading hierarchy.
- **Spacing:** Tailwind's default 4px-based scale. Content width is controlled by a `Container` component.
- **Radius:** `sm` 4px, `md` 6px, `lg` 10px, `xl` 14px.
- **Elevation:** `raised`, `floating`, `overlay` shadows. Borders carry most separation; shadows are subtle.
- **Buttons:** variants `primary`, `secondary`, `outline`, `ghost`; sizes `sm`, `md`, `lg`.
- **Cards:** variants `default`, `muted`, `elevated`, `outline`.

### Theme behavior

- Light, dark, and system. The default is system.
- A `.dark` class on `<html>` drives dark tokens. A small inline script in `<head>` applies the stored choice (`localStorage` key `theme`) or the OS preference before first paint, avoiding a flash of the wrong theme.
- The toggle is a three-button group (Light, System, Dark) using `aria-pressed`. In system mode, OS preference changes apply live.

### Layout and navigation

- Root layout: skip link, sticky header, `<main id="main-content">`, footer.
- Navigation items: Home, Professional Experience, Skills, Projects, AI Engineering, Automation Showcase, Resume, Contact. Defined once in `src/content/navigation.ts`.
- Desktop navigation shows from the `xl` breakpoint. Below it, a Menu button (`aria-expanded`, `aria-controls`) opens a mobile panel. It moves focus to the first link, closes on Escape (returning focus to the button), on outside click, when focus leaves, and on route change.
- The current page link carries `aria-current="page"`.
- Each section route is a stub with a page header only. No content has been invented.

### Components

`Button`, `Card`, `Section`, `PageHeader`, `Stats`, `Badge`, `Experience`, `Timeline`, plus layout components. A noindex `/design-system` page demonstrates them.

### Content rules

Components are demonstrated only with verified facts from [the roadmap](../roadmap.md), labeled as prior industry experience. No placeholder metrics, dates, employers, or proficiency claims.

### Accessibility standards

- WCAG 2.1 AA: 4.5:1 for text, 3:1 for UI component boundaries and focus indicators.
- Visible focus ring on all interactive elements; semantic landmarks and heading order.
- `prefers-reduced-motion` disables transitions and animation.
- Axe checks run in CI for every route in both themes.

### Computed contrast ratios

Calculated with the WCAG relative-luminance formula.

| Theme | Pair                                                      | Ratio         |
| ----- | --------------------------------------------------------- | ------------- |
| Light | foreground `#0f172a` on background `#ffffff`              | 17.85         |
| Light | foreground on surface `#f8fafc`                           | 17.06         |
| Light | foreground on surface-muted `#f1f5f9`                     | 16.30         |
| Light | muted-foreground `#475569` on background / surface        | 7.58 / 7.24   |
| Light | muted-foreground on surface-muted                         | 6.92          |
| Light | primary `#1d4ed8` on background / surface                 | 6.70 / 6.41   |
| Light | white on primary / primary-hover `#1e40af`                | 6.70 / 8.72   |
| Light | accent `#0e7490` on background / surface                  | 5.36 / 5.12   |
| Light | success `#15803d` on background                           | 5.02          |
| Light | border-strong `#64748b` on background (UI, 3:1)           | 4.76          |
| Dark  | foreground `#e2e8f0` on background `#0b1220`              | 15.19         |
| Dark  | foreground on surface `#111a2e` / surface-muted `#172138` | 14.07 / 12.99 |
| Dark  | muted-foreground `#94a3b8` on background / surface        | 7.30 / 6.76   |
| Dark  | muted-foreground on surface-muted                         | 6.25          |
| Dark  | primary `#60a5fa` on background / surface                 | 7.36 / 6.82   |
| Dark  | primary-foreground `#0b1220` on primary / hover `#93c5fd` | 7.36 / 10.38  |
| Dark  | accent `#22d3ee` on background / surface                  | 10.36 / 9.60  |
| Dark  | success `#4ade80` on background                           | 10.74         |
| Dark  | border-strong `#64748b` on background (UI, 3:1)           | 3.93          |

## Consequences

**Positive**

- One source of truth for design values; theming is a CSS concern, not per-component logic.
- No third-party UI or font dependencies; fast and privacy-friendly.
- Accessibility is enforced automatically in CI in both themes.

**Negative / tradeoffs**

- Components are hand-built and must be maintained.
- System fonts give less typographic control than a web font; revisit if branding needs it.
- Axe catches only a subset of accessibility issues; manual keyboard and screen-reader review is still required (Phase 5 audit).

## Enforcement

- The `validate` workflow runs lint, Prettier check, type check, build, and Playwright tests, including axe in light and dark themes, theme switching, skip link, and navigation keyboard behavior.
- Contrast values above must be re-checked whenever a token color changes.
