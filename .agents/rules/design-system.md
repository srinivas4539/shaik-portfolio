# Portfolio Design System & Development Rules

This file outlines the core rules and constraints to maintain the "Elegant Tech" aesthetic and technical structure of this portfolio. Any agent or developer making edits to this project must follow these rules.

## Design Identity: "Elegant Tech"

The portfolio is designed to blend a feminine aesthetic with a professional engineering (ECE) background.

### 1. Color Palette

Strictly adhere to the following color tokens:
- **Base Background**: Warm Soft Cream (`#FAF7F2` or CSS var `--bg-cream`).
- **Surface/Card Background**: Translucent White (`rgba(255, 255, 255, 0.85)` or CSS var `--bg-card`).
- **Primary Accent**: Medium Blush Rose Gold (`#C88D8D` or CSS var `--accent-rose`).
- **Hover Primary Accent**: Deep Blush Rose Gold (`#B57575` or CSS var `--accent-rose-hover`).
- **Light Pink Base**: Very Soft Pastel Pink (`#FBF0F0` or CSS var `--accent-pink-light`).
- **Secondary Accent**: Warm Gold (`#D4A373` or CSS var `--accent-rose-gold`).
- **Primary Text**: Deep Charcoal Navy (`#1F242E` or CSS var `--text-dark`).
- **Secondary/Muted Text**: Slate Grey (`#5A6275` or CSS var `--text-muted`).

### 2. Typography

- **Headings**: `Playfair Display`, Georgia, serif (CSS var `--font-heading`). Use for section headers, cards titles, and hero titles.
- **Body Text**: `Montserrat`, system-ui, sans-serif (CSS var `--font-body`). Use for descriptions, navigation, buttons, and progress indicators.
- **Header Font Weight**: Use `600` or `700` for main headings.
- **Body Font Weight**: Use `400` for descriptions and `500` or `600` for bold/accentuated tags.

### 3. Visual ECE Accents

- **Circuit Overlays**: Keep the faint rose-gold SVG circuit board lines overlay in the background (`.circuit-bg-overlay`). Do not remove or hide it on desktop viewports.
- **Icons**: Utilize FontAwesome icons with the primary accent color (`var(--accent-rose)`) for tech stack representation, badges, and bullet points.

### 4. Interactive Components & Animations

- **Scroll Reveals**: All main cards and sections must use the `.reveal` class. The intersection observer in `script.js` will add the `.active` class to translate and fade them in gracefully.
- **Progress Bars**: Skill bars must initialize at `0%` width and transition to their targets when the `.active` class is added.
- **Modals**: Detailed project write-ups must be placed in overlays using the standard modal overlay structure. Do not navigate away from the page for detail summaries.
- **Form Submission**: When contact forms are submitted, play the loading spinner and transition to the `#formSuccess` screen using JavaScript.

## Code Quality Rules

- Keep styles organized in `styles.css` under the defined categories.
- Ensure all pages are fully responsive down to `320px` width using media queries.
- Ensure standard accessibility guidelines (such as `aria-expanded` on the hamburger menu and `aria-label` on buttons/links) are maintained when adding new controls.
- Any print representation of the portfolio must link to `resume.html`, which handles standard A4 formatting with `window.print()` capability.
