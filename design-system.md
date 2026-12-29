# Y-Cuts Production — Frontend Design System
**Specification type:** Implementation contract for AI coding assistants  
**Product:** Y-Cuts Production landing page  
**Version:** 1.0  
**Primary language:** Arabic (RTL)  
**Secondary language:** English (LTR)

---

## 1. Project & Aesthetic Overview

### 1.1 Product and visual direction

Build a polished landing page for **Y-Cuts Production**, a creative video-editing and audiovisual-production brand.

The visual direction is **Cinematic Dark Tech**:
- Deep midnight-navy backgrounds establish a cinematic, premium atmosphere.
- Electric cyan is the signature accent for calls to action, active navigation, focus indicators, and restrained glow effects.
- Blue-toned surfaces and fine borders create depth without making the interface feel heavy.
- The uploaded Y-Cuts artwork is the main visual anchor of the hero section. Use the supplied source image as an image asset; do not recreate, approximate, or replace its logo or embedded artwork with CSS.
- Keep the composition spacious, precise, and editorial. The interface should feel like a professional production studio, not a gaming dashboard.

Use glassmorphism sparingly. It is acceptable for a small number of overlays or translucent panels, but content cards should remain readable, solid, and high contrast. Avoid excessive blur, neon outlines on every element, animated backgrounds, and decorative effects that compete with the hero artwork.

### 1.2 Design principles

1. **Clarity first:** every section must have a clear heading, concise supporting copy, and an obvious next action where relevant.
2. **Artwork-led composition:** the hero artwork is the primary visual focus.
3. **Restrained accent:** cyan is an accent, not a background for large areas of text.
4. **Consistent spacing:** use the spacing scale and container widths defined below. Do not improvise arbitrary margins.
5. **Accessible interaction:** all controls must be keyboard accessible, have visible focus states, and expose meaningful accessible names.
6. **Responsive by design:** adapt layout and typography at the specified breakpoints; do not simply shrink the desktop page.

### 1.3 RTL/LTR and language rules

- The default document language is Arabic: set `<html lang="ar" dir="rtl">`.
- Use logical CSS properties (`margin-inline`, `padding-inline`, `inset-inline`, `border-inline`, `text-align: start`) instead of left/right-specific properties.
- Navigation order and reading flow must follow RTL in Arabic mode.
- When English content is displayed, wrap that content in an element with `lang="en" dir="ltr"`; do not reverse the entire page for isolated English labels.
- If the product later adds a language switcher, switch the root `lang` and `dir` attributes together. Preserve the same component hierarchy in both directions.
- Use `dir="auto"` only for user-generated or unknown-direction text, not as a substitute for correct page-level direction.
- Icons that imply direction (back, next, chevrons) must mirror in RTL. Brand marks, play icons, and non-directional icons must not mirror.
- Keep numeric values, email addresses, URLs, and Latin brand names readable using appropriate `dir="ltr"` wrappers where needed.

---

## 2. Color System & Design Tokens

### 2.1 Canonical palette

The five brand colors below are the canonical palette. Supporting tokens are derived from these colors for borders, states, and secondary text.

| Token | HEX | RGB | Role |
|---|---:|---:|---|
| Primary Brand | `#193952` | `25, 57, 82` | Brand-blue surfaces, selected secondary elements, restrained emphasis |
| Secondary / Accent | `#12BCEB` | `18, 188, 235` | Primary CTAs, active states, focus accents, small highlights |
| Background | `#050B14` | `5, 11, 20` | Main page background |
| Surface / Card | `#0D1A28` | `13, 26, 40` | Cards, navigation surfaces, panels, input backgrounds |
| Primary Text | `#F2F7FA` | `242, 247, 250` | Main headings and body text |

### 2.2 Supporting tokens and state colors

These supporting colors extend the five-color palette without changing the brand identity.

| Token | HEX | RGB | Usage |
|---|---:|---:|---|
| Secondary Text | `#A9BACB` | `169, 186, 203` | Supporting paragraphs, metadata, muted labels |
| Border | `#1B3A50` | `27, 58, 80` | Card/input outlines and separators |
| Strong Border | `#28536F` | `40, 83, 111` | Hovered card outlines and emphasized dividers |
| Accent Hover | `#35CDF4` | `53, 205, 244` | Hover state for cyan controls |
| Accent Active | `#079BC7` | `7, 155, 199` | Pressed/active state for cyan controls |
| Primary Hover | `#214B69` | `33, 75, 105` | Hover state for primary-blue surfaces |
| Primary Active | `#102B40` | `16, 43, 64` | Pressed state for primary-blue surfaces |
| Focus Ring | `#65DDF8` | `101, 221, 248` | Visible keyboard focus outline |
| Disabled Surface | `#142331` | `20, 35, 49` | Disabled control background |
| Disabled Text | `#718397` | `113, 131, 151` | Disabled labels only |

### 2.3 CSS Custom Properties

Define these tokens once in the global stylesheet. Use RGB channel variables for alpha-aware color composition.

```css
:root {
  color-scheme: dark;

  /* Canonical brand palette */
  --color-primary: #193952;
  --color-primary-rgb: 25 57 82;

  --color-accent: #12BCEB;
  --color-accent-rgb: 18 188 235;

  --color-background: #050B14;
  --color-background-rgb: 5 11 20;

  --color-surface: #0D1A28;
  --color-surface-rgb: 13 26 40;

  --color-text-primary: #F2F7FA;
  --color-text-primary-rgb: 242 247 250;

  /* Supporting tokens */
  --color-text-secondary: #A9BACB;
  --color-text-secondary-rgb: 169 186 203;

  --color-border: #1B3A50;
  --color-border-rgb: 27 58 80;

  --color-border-strong: #28536F;
  --color-border-strong-rgb: 40 83 111;

  --color-accent-hover: #35CDF4;
  --color-accent-hover-rgb: 53 205 244;

  --color-accent-active: #079BC7;
  --color-accent-active-rgb: 7 155 199;

  --color-primary-hover: #214B69;
  --color-primary-hover-rgb: 33 75 105;

  --color-primary-active: #102B40;
  --color-primary-active-rgb: 16 43 64;

  --color-focus: #65DDF8;
  --color-focus-rgb: 101 221 248;

  --color-disabled-surface: #142331;
  --color-disabled-surface-rgb: 20 35 49;

  --color-disabled-text: #718397;
  --color-disabled-text-rgb: 113 131 151;

  /* Semantic aliases */
  --page-bg: var(--color-background);
  --panel-bg: var(--color-surface);
  --text-primary: var(--color-text-primary);
  --text-secondary: var(--color-text-secondary);
  --interactive: var(--color-accent);

  /* Layout and effects */
  --container-max: 1200px;
  --page-gutter: clamp(1rem, 4vw, 2rem);
  --radius-sm: 0.5rem;
  --radius-md: 0.75rem;
  --radius-lg: 1rem;
  --radius-xl: 1.25rem;
  --shadow-card: 0 12px 36px rgb(0 0 0 / 0.22);
  --shadow-accent: 0 0 24px rgb(var(--color-accent-rgb) / 0.22);
  --transition-ui: 180ms ease;
}
```

### 2.4 Tailwind CSS `theme.extend` configuration

Use the following configuration with Tailwind CSS v3. If the project uses Tailwind v4, map the same CSS variables into the v4 theme entry point while preserving token names and values.

```js
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "rgb(var(--color-primary-rgb) / <alpha-value>)", // #193952 | rgb(25 57 82)
          hover: "rgb(var(--color-primary-hover-rgb) / <alpha-value>)", // #214B69 | rgb(33 75 105)
          active: "rgb(var(--color-primary-active-rgb) / <alpha-value>)", // #102B40 | rgb(16 43 64)
        },
        accent: {
          DEFAULT: "rgb(var(--color-accent-rgb) / <alpha-value>)", // #12BCEB | rgb(18 188 235)
          hover: "rgb(var(--color-accent-hover-rgb) / <alpha-value>)", // #35CDF4 | rgb(53 205 244)
          active: "rgb(var(--color-accent-active-rgb) / <alpha-value>)", // #079BC7 | rgb(7 155 199)
          focus: "rgb(var(--color-focus-rgb) / <alpha-value>)", // #65DDF8 | rgb(101 221 248)
        },
        background: {
          DEFAULT: "rgb(var(--color-background-rgb) / <alpha-value>)", // #050B14 | rgb(5 11 20)
        },
        surface: {
          DEFAULT: "rgb(var(--color-surface-rgb) / <alpha-value>)", // #0D1A28 | rgb(13 26 40)
          disabled: "rgb(var(--color-disabled-surface-rgb) / <alpha-value>)", // #142331 | rgb(20 35 49)
        },
        text: {
          primary: "rgb(var(--color-text-primary-rgb) / <alpha-value>)", // #F2F7FA | rgb(242 247 250)
          secondary: "rgb(var(--color-text-secondary-rgb) / <alpha-value>)", // #A9BACB | rgb(169 186 203)
          disabled: "rgb(var(--color-disabled-text-rgb) / <alpha-value>)", // #718397 | rgb(113 131 151)
        },
        border: {
          DEFAULT: "rgb(var(--color-border-rgb) / <alpha-value>)", // #1B3A50 | rgb(27 58 80)
          strong: "rgb(var(--color-border-strong-rgb) / <alpha-value>)", // #28536F | rgb(40 83 111)
        },
      },
      fontFamily: {
        arabic: ['"Cairo"', '"IBM Plex Sans Arabic"', "sans-serif"],
        latin: ['"Montserrat"', '"Inter"', "sans-serif"],
        sans: ['"IBM Plex Sans Arabic"', '"Inter"', "sans-serif"],
      },
      maxWidth: {
        container: "1200px",
      },
      boxShadow: {
        card: "var(--shadow-card)",
        accent: "var(--shadow-accent)",
      },
      borderRadius: {
        card: "1rem",
        control: "0.75rem",
      },
      transitionDuration: {
        ui: "180ms",
      },
    },
  },
  plugins: [],
};
```

### 2.5 Strict token usage rules

- `background.DEFAULT` / `--color-background`: page canvas and large uninterrupted background regions only.
- `surface.DEFAULT` / `--color-surface`: cards, navigation backgrounds, input backgrounds, dropdowns, and content panels.
- `brand.DEFAULT` / `--color-primary`: brand-blue accents, secondary button fills, selected surfaces, and subtle decorative blocks. Do not use it as the default body-text color.
- `accent.DEFAULT` / `--color-accent`: primary CTA fills, active navigation indicators, small icons, focus details, and key highlights. Do not use cyan for long paragraphs or large blocks of text.
- `text.primary`: all essential headings, body copy, and labels.
- `text.secondary`: secondary descriptions and metadata. Do not use it for small text on bright cyan backgrounds.
- `border.DEFAULT`: standard one-pixel outlines and separators.
- `border.strong`: hover or selected outlines only.
- Hover/active tokens must be used for their matching interaction states. Do not invent one-off state colors.
- Do not use pure `#000000` or pure `#FFFFFF` as substitutes for the defined background and text colors.
- Do not add gradients that introduce unrelated hues. If a gradient is needed, blend only the defined brand, accent, surface, and background tokens.

### 2.6 Contrast and accessibility requirements

- Target **WCAG 2.2 AA** for all text and interactive controls.
- Normal text must have a contrast ratio of at least **4.5:1**.
- Large text (at least 24px regular or approximately 18.66px bold) must have at least **3:1**.
- UI component boundaries, icons conveying meaning, and focus indicators must have at least **3:1** contrast against adjacent colors.
- AAA (7:1 for normal text) is preferred for long-form body text whenever practical.
- Use dark text on the bright cyan primary CTA; do not use white text on cyan unless a measured contrast check proves it passes.
- The `#A9BACB` secondary text token is intended for dark surfaces. Recheck contrast whenever it is placed over imagery, gradients, or translucent backgrounds.
- Never place essential text directly over a busy image without a solid or sufficiently opaque overlay.
- Validate final combinations with an automated contrast checker. Do not assume that a color passes because it looks bright.
- Do not reduce opacity on text to create a muted style; use the secondary text token instead.

---

## 3. Typography Scale & Hierarchy

### 3.1 Google Fonts

Load these font families from Google Fonts, with sensible local/system fallbacks:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=Montserrat:wght@500;600;700;800&display=swap"
  rel="stylesheet"
/>
```

- Arabic display headings: `Cairo`, weights 700–800.
- Arabic body and UI: `IBM Plex Sans Arabic`, weights 400–600.
- English display headings and brand-adjacent labels: `Montserrat`, weights 600–800.
- English body and UI: `Inter`, weights 400–600.
- Use the language-appropriate stack. Avoid mixing Arabic and Latin font families inside a single word or heading unless the content requires it.

### 3.2 Type scale

Use `rem` as the source of truth, assuming a 16px root size. Values below are desktop defaults; use `clamp()` for responsive display headings.

| Role | Desktop size | Mobile size | Weight | Line height | Letter spacing |
|---|---:|---:|---:|---:|---:|
| H1 | `3.5rem` / 56px | `2.25rem` / 36px | 800 | 1.15 | `-0.02em` Latin; normal Arabic |
| H2 | `2.5rem` / 40px | `1.75rem` / 28px | 700 | 1.2 | `-0.015em` Latin; normal Arabic |
| H3 | `1.5rem` / 24px | `1.25rem` / 20px | 700 | 1.3 | normal |
| Body | `1rem` / 16px | `0.9375rem` / 15px | 400 | 1.75 | normal |
| Body Large | `1.125rem` / 18px | `1rem` / 16px | 400–500 | 1.7 | normal |
| Captions | `0.8125rem` / 13px | `0.75rem` / 12px | 400–500 | 1.5 | `0.01em` Latin; normal Arabic |
| Buttons | `0.9375rem` / 15px | `0.875rem` / 14px | 600–700 | 1 | normal |
| Eyebrow / overline | `0.75rem` / 12px | `0.6875rem` / 11px | 700 | 1.4 | `0.08em` Latin; normal Arabic |

Recommended responsive H1 declaration:

```css
.heading-xl {
  font-size: clamp(2.25rem, 4.4vw, 3.5rem);
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.02em;
}
```

For Arabic text, reset negative letter spacing to `normal`; tight tracking often damages Arabic word shapes and readability.

### 3.3 Typography rules

- Use no more than three heading sizes within one viewport.
- Keep body copy to a comfortable reading width of approximately 60–70 characters in LTR and a comparable visual measure in RTL.
- Use sentence case in English navigation and labels. Use natural Arabic casing and phrasing.
- Avoid all-caps English paragraphs. All-caps is allowed for short eyebrow labels such as `Y-CUTS PRODUCTION`.
- Do not use font weight 300 for essential text on dark backgrounds.
- Keep headings concise and avoid placing long Arabic text over the hero artwork.

---

## 4. UI Component Specifications

### 4.1 Global component foundations

| Property | Specification |
|---|---|
| Base page background | `var(--color-background)` |
| Standard surface | `var(--color-surface)` |
| Standard border | `1px solid var(--color-border)` |
| Small radius | `8px` |
| Control radius | `12px` |
| Card radius | `16px` |
| Hero/promo radius | `20px` |
| Standard transition | `180ms ease` |
| Card shadow | `0 12px 36px rgb(0 0 0 / 0.22)` |
| Accent glow | `0 0 24px rgb(18 188 235 / 0.22)` |

### 4.2 Buttons

All buttons must have a minimum height of **48px**, a horizontal padding of **24px** on desktop and **18px** on mobile, and a `12px` radius. Use inline-flex alignment, a `10px` icon gap, and a visible focus ring.

**Primary button**
- Background: `--color-accent`.
- Text: `--color-background` (dark text).
- Border: `1px solid transparent`.
- Hover: `--color-accent-hover`, with a restrained accent shadow.
- Active: `--color-accent-active`.
- Font weight: 700.
- Do not use white text on the accent fill without a verified contrast result.

**Secondary button**
- Background: `--color-primary`.
- Text: `--color-text-primary`.
- Border: `1px solid var(--color-border-strong)`.
- Hover: `--color-primary-hover`.
- Active: `--color-primary-active`.

**Ghost button**
- Background: transparent.
- Text: `--color-text-primary`.
- Border: `1px solid var(--color-border)`.
- Hover: `rgb(var(--color-accent-rgb) / 0.08)` background and `--color-border-strong` border.
- Active: `rgb(var(--color-accent-rgb) / 0.14)` background.

Shared button behavior:
- Transition `background-color`, `border-color`, `color`, `box-shadow`, and `transform` over 180ms.
- Hover transform may be `translateY(-1px)` only; pressed state returns to `translateY(0)`.
- Disabled controls must use disabled tokens and must not show hover animation.
- Use a semantic `<button>` for actions and an `<a>` for navigation.

### 4.3 Cards

- Background: `--color-surface`.
- Border: `1px solid var(--color-border)`.
- Radius: `16px`.
- Padding: `24px` desktop, `18px` mobile.
- Shadow: `--shadow-card`.
- Card title: H3 scale, primary text.
- Card description: body scale, secondary text.
- Icon: accent color; use a consistent 28–36px icon box.
- Hover: border changes to `--color-border-strong`; optional `translateY(-2px)` and subtle shadow increase.
- Do not apply a strong cyan glow to every card. Reserve it for a selected or featured card.

### 4.4 Inputs and form controls

- Minimum height: `48px`.
- Background: `--color-surface`.
- Text: `--color-text-primary`.
- Placeholder: `--color-text-secondary`.
- Border: `1px solid var(--color-border)`.
- Radius: `12px`.
- Padding: `12px 14px` using logical inline properties.
- Focus: `2px solid var(--color-focus)` outline with `2px` offset; do not remove the browser focus indicator without replacing it.
- Error state: use a distinct error message and icon; do not communicate errors using color alone.
- Labels must remain visible above the field; placeholders are not labels.
- Support keyboard navigation, autofill, and accessible error descriptions.

### 4.5 Navigation bar

Desktop:
- Full-width top navigation, minimum height `88px`.
- Inner content max width `1200px`, centered.
- Horizontal padding follows `--page-gutter`.
- Background: `rgb(5 11 20 / 0.92)` with optional `backdrop-filter: blur(14px)`.
- Bottom border: `1px solid var(--color-border)`.
- Brand logo aligned to the inline-start edge; navigation links grouped centrally; primary CTA at inline-end.
- Link typography: `16px`, weight 600, primary text.
- Active link: accent text plus a 2px cyan underline or indicator.
- Hover: accent text; transition 180ms.
- Keep logo proportions intact; never redraw or stretch it.

Mobile:
- Minimum height `68px`.
- Show logo and an accessible menu toggle.
- The menu toggle must expose `aria-expanded` and `aria-controls`.
- Expanded menu should be a readable surface panel with full-width links and adequate touch targets (minimum 44×44px).

### 4.6 Hero artwork treatment

- Use the uploaded Y-Cuts artwork as the central hero visual.
- Preserve the source image aspect ratio; use `object-fit: cover` only if the crop is intentional and the logo/text remain fully visible.
- Prefer `object-fit: contain` when the full supplied composition must remain visible.
- Provide a meaningful Arabic `alt` description, for example: `الهوية البصرية لاستوديو Y-Cuts Production`.
- Do not bake new headlines or buttons into the image. Keep all website text and controls as real HTML for accessibility and responsive behavior.
- If text is layered over the image, use a dark overlay or adjacent solid text panel and verify contrast.
- Use a subtle `1px` accent border and `20px` radius around the hero media container.

---

## 5. Page Layout & Wireframe Blueprint

### 5.1 Global layout

- Main content container: `max-width: 1200px`.
- Center the container with `margin-inline: auto`.
- Desktop page gutter: `32px`.
- Tablet page gutter: `24px`.
- Mobile page gutter: `16px`.
- Section vertical spacing: `96px` desktop, `72px` tablet, `56px` mobile.
- Use a consistent spacing rhythm based on multiples of `4px`.
- Avoid horizontal overflow at all viewport widths.

### 5.2 Breakpoints

Use these breakpoints consistently:

| Device | Width | Layout behavior |
|---|---:|---|
| Mobile | `0–639px` | Single-column layout; stacked hero; compact navigation |
| Tablet | `640–1023px` | Two-column grids where appropriate; hero may stack or use balanced split |
| Desktop | `1024px+` | Full navigation; two-column hero; three-column feature grid |
| Wide desktop | `1280px+` | Keep content capped at 1200px; do not stretch text or cards indefinitely |

Tailwind defaults may be used if they match: `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`. Do not create competing breakpoint systems.

### 5.3 Section 1 — Navbar

Structure:
1. Brand logo / wordmark.
2. Navigation links: الرئيسية، خدماتنا، أعمالنا، من نحن.
3. Primary CTA: ابدأ مشروعك.
4. Mobile menu toggle and collapsible menu.

Layout:
- Desktop: one horizontal row inside the 1200px container.
- Mobile: logo at inline-start, menu control at inline-end.
- Sticky positioning is optional; if enabled, keep the bar visually lightweight and ensure it does not obscure anchor targets.

### 5.4 Section 2 — Hero

Purpose: communicate the studio's value immediately and establish the brand's cinematic visual identity.

Desktop blueprint:
- Two-column composition, approximately `55%` visual / `45%` text, with a `32px` gap.
- Main hero panel can use a subtle border and rounded corners.
- Place the uploaded Y-Cuts artwork prominently on the visual side.
- Text side contains:
  - Eyebrow: `Y-CUTS PRODUCTION`.
  - H1 placeholder: `نحوّل رؤيتك إلى تجربة بصرية استثنائية`.
  - Supporting paragraph describing professional editing, visual effects, and audio engineering.
  - Primary CTA: `شاهد أعمالنا`.
  - Secondary text link: `تعرّف على خدماتنا`.

Mobile blueprint:
- Stack text and image in a deliberate order; default to headline, supporting copy, CTA, then artwork unless the source image is required as the first brand impression.
- H1 uses the mobile size from the typography scale.
- CTAs may stack vertically or wrap without shrinking below 44px touch height.
- Artwork must remain legible and must not be cropped so tightly that the logo is lost.

### 5.5 Section 3 — Features / Services showcase

Show three core service cards:
1. **مونتاج الفيديو** — professional video editing and storytelling.
2. **المؤثرات البصرية** — visual effects and visual polish.
3. **الهندسة الصوتية** — audio cleanup, sound design, and mixing.

Layout:
- Desktop: 3 equal columns with `24px` gaps.
- Tablet: 2 columns; the third card flows to the next row or spans the row if needed.
- Mobile: 1 column with `16px` gaps.
- Each card contains a distinct icon, H3, and concise description.
- Use consistent card heights on desktop where practical; do not force fixed heights that clip text.
- Cards may link to the relevant portfolio category if those destinations exist.

### 5.6 Section 4 — Portfolio / Work showcase

Although the reference mockup emphasizes the hero and services, include a portfolio section to support the studio's core purpose.

Structure:
- Section heading and short introduction.
- A responsive media grid for selected work.
- Desktop: 3 columns; tablet: 2 columns; mobile: 1 column.
- Each project tile should include a thumbnail, project title, and optional category label.
- Use real project assets only. If no portfolio assets are supplied, render neutral placeholders clearly marked for replacement; do not invent client names or claim completed work.
- Add a link or CTA to view more work only if a real destination exists.

### 5.7 Section 5 — CTA

- Use a contained panel with `--color-primary` or `--color-surface` background.
- Heading: concise invitation to start a project.
- Supporting text: one or two lines maximum.
- Primary CTA: `ابدأ مشروعك`.
- Optional secondary contact link.
- Keep the accent glow restrained and ensure the text passes contrast requirements.

### 5.8 Section 6 — Footer

Include:
- Y-Cuts logo/wordmark.
- Short brand description.
- Navigation links.
- Contact and social links only when real URLs or details are provided.
- Copyright line.
- Optional small English brand signature: `Y-Cuts Production`.

Layout:
- Desktop: 3 or 4 columns depending on content.
- Mobile: stacked groups with clear spacing.
- Top divider: `1px solid var(--color-border)`.
- Footer text uses secondary text token; links become accent on hover/focus.

---

## 6. Strict AI Coding Rules

### 6.1 Do

1. **Always use design tokens.** Reference CSS custom properties or Tailwind theme colors for every color in the UI.
2. Keep the five canonical palette colors unchanged. Supporting colors may only use the exact values documented in this file unless a documented accessibility fix is required.
3. Use semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`, `button`, `a`).
4. Preserve Arabic RTL behavior using `dir="rtl"` and logical CSS properties.
5. Use the defined typography families and scale. Keep Arabic tracking normal.
6. Maintain generous whitespace and a consistent 4px-based spacing rhythm.
7. Use the supplied hero image as an image asset and preserve its proportions and important content.
8. Implement responsive behavior at the specified breakpoints.
9. Include keyboard focus styles, accessible labels, meaningful alt text, and sufficient color contrast.
10. Respect `prefers-reduced-motion: reduce`; remove nonessential transitions and animation for users who request reduced motion.
11. Use subtle micro-interactions only: 180ms transitions, small elevation changes, and restrained glow.
12. Optimize images: use modern formats when available, responsive sizing, lazy-load below-the-fold images, and avoid lazy-loading the main hero image if it is the page's LCP element.
13. Keep components reusable and consistent. Build shared Button, Card, Input, Container, SectionHeading, and Navbar components rather than duplicating styles.
14. Use real content and real destination URLs. Mark missing content as a deliberate placeholder for the site owner to replace.
15. Test at 360px, 390px, 768px, 1024px, and 1440px viewport widths.

### 6.2 Do not

1. **Never use hardcoded hex colors in component styles.** All color references must use the defined CSS variables or Tailwind tokens.
2. Do not introduce purple, magenta, red, green, orange, or unrelated gradient hues as decorative brand colors.
3. Do not use pure black or pure white in place of the canonical background and text colors.
4. Do not overuse glassmorphism, blur, glow, gradients, shadows, or animated particles.
5. Do not place long paragraphs over the hero image.
6. Do not distort, stretch, redraw, or replace the supplied logo/artwork.
7. Do not use left/right CSS properties where logical inline/block properties are appropriate.
8. Do not use placeholder text as the only accessible label for form fields.
9. Do not remove focus outlines or rely on color alone to communicate state.
10. Do not create horizontal scrolling, clipped headings, fixed-height cards with overflowing content, or tiny mobile tap targets.
11. Do not fabricate testimonials, client logos, project metrics, contact details, or portfolio work.
12. Do not add autoplay audio or video. Any video must have user controls and respect reduced-motion preferences.
13. Do not add motion that flashes, loops aggressively, or distracts from the content.
14. Do not use emoji as substitutes for the actual brand logo or consistent iconography.

### 6.3 Definition of done

The implementation is complete only when:
- The visual hierarchy matches the Cinematic Dark Tech direction.
- The hero uses the supplied Y-Cuts image without distortion.
- Arabic RTL and English LTR content render correctly.
- All colors come from the token system.
- Typography follows the scale and font pairings.
- Navbar, hero, service cards, portfolio, CTA, and footer are responsive.
- Keyboard navigation and focus indicators work.
- Text and UI contrast have been checked against WCAG 2.2 AA.
- Reduced-motion preferences are respected.
- No horizontal overflow or console errors remain at the required test widths.

---

## Implementation note

This file defines the frontend visual system and page structure. It does not prescribe a specific JavaScript framework, router, CMS, backend, analytics provider, or deployment platform. Choose those separately based on the existing repository and preserve the design tokens and interaction requirements above.
