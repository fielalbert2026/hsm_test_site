---
name: HSM Worx ERP
description: One sign-on for everything HSM — dark glassmorphism world from the logo's own palette.
colors:
  ink-ground: "#100F15"
  ink-raised: "#1E1D26"
  cream: "#F4F2EC"
  cream-muted: "#C6C3BC"
  cream-faint: "#97948D"
  brand-violet: "#7833BD"
  brand-gold: "#F39E0F"
  brand-blue: "#1993D9"
  error-soft: "#FF8A80"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontWeight: 800
    letterSpacing: "-0.03em"
    lineHeight: 1.1
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: "9px"
  md: "14px"
  lg: "20px"
spacing:
  1: "4px"
  2: "8px"
  3: "12px"
  4: "16px"
  5: "24px"
  6: "32px"
  7: "48px"
components:
  button-primary:
    backgroundColor: "{colors.brand-blue}"
    textColor: "#0A1F2E"
    rounded: "{rounded.md}"
    height: "50px"
    fontWeight: 700
  glass-sheet:
    backgroundColor: "rgba(30, 29, 38, 0.55)"
    textColor: "{colors.cream}"
    rounded: "{rounded.lg}"
    backdropFilter: "blur(18px)"
---

# Design System: HSM Worx ERP

## Overview

**Creative North Star: "One glass door onto everything HSM."**
A dark, quiet world where the company's own face — its logo palette and real engagement
photos — glows through frosted glass. Violet, gold, and blue are the logo's own pixels:
violet is atmosphere only, blue means "you can act", gold highlights and focuses, red only
reports errors. Real photography is the content; there is no stock and no decorative fakery.

**Key Characteristics:**
- Ink ground (`#100F15`) with slow-drifting violet/blue/gold ambient fields behind frosted sheets.
- Glass surfaces: `rgba(30,29,38,0.55)` + 18px backdrop blur + cream-tinted 1px borders.
- One focal moment per surface; everything else stays quiet and equal.

## Colors

Warm-cream text on near-black violet-tinted ink; the logo's accent triad does real jobs.

### Primary
- **Brand Blue** (#1993D9): the only action color — buttons, links, the quick-drop pill. Text on blue is `#0A1F2E` (4.98:1).
- **Brand Gold** (#F39E0F / bright #E6A63A): module icon chips, focus rings, the Sample flag. Never body text on light grounds.

### Secondary
- **Brand Violet** (#7833BD): ambient glows and glass tints only — never text, never buttons.

### Neutral
- **Ink Ground** (#100F15 → raised #1E1D26): page and surface ground.
- **Cream** (#F4F2EC): primary text. **Cream Muted** (#C6C3BC): secondary text. **Cream Faint** (#97948D): notes only (5.5:1 on glass).

### Named Rules
**The One Action Color Rule.** If it's blue, you can press it; if you can press it, it's blue. Disabled actions lose the blue.

**The Violet Breathes Rule.** Violet appears only as large, blurred, slow fields — atmosphere behind glass, never ink.

## Typography

**Display / Body:** Archivo (Google Fonts, 400–800), system-ui fallback — one family carries everything.
### Hierarchy
- **Display** (800, clamp(1.7rem, 3.4vw, 2.6rem), -0.03em): hero greeting only.
- **Title** (700, 1.05–1.2rem): card names, section heads.
- **Body** (400, 1rem/1.5): inputs, descriptions at 0.85–0.92rem.
- **Label** (600, 0.85rem): field labels, chips, counters (tabular numerals for counts).

## Layout

12-column bento for modules (spans 5/3/4 · 4/5/3 on desktop, 6-col at ≤1000px, 1-col at ≤640px).
Login is a two-column scene (prints 1.15fr | sheet 480px) collapsing to a single centered column ≤900px.
Spacing rhythm 4/8/12/16/24/32/48; more space above headings than below.

## Elevation & Depth

**Shadow Vocabulary:** `0 2px 6px rgba(5,4,10,.35), 0 12px 32px rgba(5,4,10,.35)` (rest) →
`0 4px 10px …, 0 24px 56px …` (hover/hero). Neutral black shadows only — colored glows are not used.
Depth comes from blur: `backdrop-filter: blur(18px) saturate(1.15)` on glass; stronger `blur(24px)` on dialogs.

## Shapes

Radii 9/14/20px, consistently rounded-rectangular; pills (999px) for chips and counters.
Glass borders: 1px `rgba(244,242,236,0.12)`, brightened to 0.22 on hover/focus; top edge slightly
brighter to catch light. Photo prints carry small rotations (−4° to +3°) as physical objects.

## Components

- **Buttons** — Primary: blue fill, dark ink text `#0A1F2E`, 50px, radius 14px, hover lifts −1px with brighter blue. Ghost: transparent, glass border. Pills for in-card actions.
- **Inputs** — 48px, dark translucent fill `rgba(16,15,21,0.5)`, glass border, gold caret; focus turns the border gold and raises fill opacity; `:user-invalid` turns it error-soft.
- **Cards (module bento)** — glass sheet anatomy, 148px min-height, gold-tinted 44px icon chip, name + one-line description; hover raises −2px and brightens border.
- **Hero carousel** — full-bleed photos in a 20px-radius frame, bottom scrim for legibility, Ken Burns push 1.04→1.12 over 9s, crossfade 900ms; glass prev/next buttons (44px) + tabular counter pill.
- **Dialog** — native `<dialog>`, glass-strong background, blur 24px, dimmed backdrop with 4px blur.
- **Toast** — fixed bottom-center glass pill, `role="status"`.

## Do's and Don'ts

### Do:
- **Do** sample new accents from the logo's pixels first — the palette is the brand.
- **Do** keep one focal moment per surface; siblings stay quiet.
- **Do** use real engagement photos as content; captions describe the actual event.

### Don't:
- **Don't** recolor or regenerate the logo — it sits on a light plate, unchanged.
- **Don't** use violet for text, buttons, or small accents; it is atmosphere only.
- **Don't** add colored glow shadows or gradient text; depth is neutral shadow + blur.
- **Don't** use emoji as icons; the stroke set is 1.8-weight inline SVG.
