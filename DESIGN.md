---
name: HSM Worx ERP
description: A familiar HR operations workspace in HSM's logo palette.
colors:
  ink: "#252621"
  silver: "#E4E4E4"
  silver-raised: "#CDCDCE"
  blue: "#1993D9"
  gold: "#F39E0F"
  violet: "#7833BD"
  red: "#EC1211"
typography:
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.85rem"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.035em"
rounded:
  sm: "4px"
  md: "8px"
  lg: "12px"
  pill: "999px"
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
    backgroundColor: "{colors.blue}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.gold}"
  button-secondary:
    backgroundColor: "{colors.silver}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
    height: "44px"
  field:
    backgroundColor: "{colors.silver}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "11px 13px"
    height: "48px"
---

# Design System: HSM Worx ERP

## Overview

**Creative North Star: "The HSM Operations Desk."**

HSM Worx uses the familiar structure of HR operations software so the interface recedes
behind the work. A persistent navigation rail, compact toolbar, searchable roster, and
clearly labeled controls make routine tasks easy to scan without turning the product into
a financial dashboard or a collection of decorative cards.

The HSM logo palette supplies the visual character. Ink and silver establish hierarchy;
blue, gold, violet, and red each have a specific operational role. Archivo keeps headings,
forms, navigation, and employee data in one consistent voice. Real company photography
remains the dashboard's visual feature.

### Key Characteristics

- Recognizable HR navigation, filters, forms, and employee table patterns.
- A restrained ink-and-silver foundation with HSM logo colors used by role.
- Flat structure, clear spacing, and compact borders instead of ornamental dashboard chrome.
- Real engagement photography and explicitly labeled prototype content.

## Colors

The palette stays close to HSM's logo; color indicates function rather than decoration.

### Primary

- **Action Blue** (`#1993D9`): Primary actions, selected navigation, and actionable module cues.
- **Attention Gold** (`#F39E0F`): Attention and hover emphasis, plus clear keyboard focus.

### Secondary

- **Grouping Violet** (`#7833BD`): Supporting module groups and secondary status cues.

### Tertiary

- **Error Red** (`#EC1211`): Validation and error borders; pair with ink copy.

### Neutral

- **Ink** (`#252621`): Main text, navigation rail, borders, and controls.
- **Silver** (`#E4E4E4`): Main work surface and fields.
- **Raised Silver** (`#CDCDCE`): Grouped toolbars, hover surfaces, and contained controls.

**The Palette Role Rule.** Keep logo colors within their established roles; do not add hues
or use accent fills as decoration. Use ink text on logo-color fills and avoid blue or red
for small body copy on silver.

## Typography

**Body and headings:** Archivo with a `system-ui, sans-serif` fallback. One family keeps
the employee data, navigation, and form controls coherent and legible.

### Hierarchy

- **Title** (700, `1.85rem`, `1.18` line-height, `-0.035em` tracking): Page headings.
- **Body** (400, `1rem`, `1.5` line-height): Interface copy and employee details.
- **Supporting labels** (usually `0.7rem`–`0.9rem`, 500–600): Table labels, status, controls,
  and metadata; keep dense copy readable and sentence case.

## Layout

The application uses a persistent 248px navigation rail and compact top bar on desktop.
The rail narrows to 220px at 940px, then moves above the workspace as a horizontal
navigation strip at 760px. Main content is centered up to 1380px, with 32px top padding and
responsive 20px–48px side gutters.

The sign-in page is a two-column brand-and-form layout that stacks at 760px. The dashboard
places a bounded real-photo carousel beside a plain module list and stacks those regions
at 960px. Employee Records places its enrollment state above the search and status toolbar,
result count, and table. At 1280px and below, each employee row becomes a labeled record
card; very narrow cards become one column at 420px.

Use the 4/8/12/16/24/32/48px spacing rhythm. Align content to the task, use whitespace and
single-pixel rules to separate groups, and keep the search and result count easy to locate.

**The Task Before Treatment Rule.** Establish hierarchy with alignment and spacing before
adding borders or color emphasis.

## Elevation & Depth

Surfaces are flat and opaque. There are no elevation shadows, colored glows, or blur
effects; raised silver and thin ink rules distinguish grouped controls from the work
surface.

**Shadow Vocabulary:** None.

## Shapes

Use the shared 4px, 8px, and 12px corner scale sparingly for controls, compact badges, and
dialogs. Keep the sign-in sheet, navigation rail, and roster structure square-edged. Status
badges alone use a full pill radius. Table rows are separated by rules on desktop and
become lightly outlined record cards on compact screens.

## Components

- **Buttons:** Primary actions use blue with ink text; hover uses gold. Secondary controls
  use silver with an ink border and raised-silver hover. Keep a 44px minimum target and make
  disabled actions visibly unavailable.
- **Fields and filters:** Keep labels visible, surfaces opaque, borders explicit, and focus
  visible. The employee search and status select share the toolbar; errors use red borders
  with readable ink messages.
- **Navigation:** The dark ink rail anchors the workspace. The current route uses blue and
  ink; on compact screens, navigation becomes a horizontally scrollable strip.
- **Employee records:** Keep the table's employee, department, job title, status, start
  date, manager, and action columns aligned and scannable. On narrow screens, preserve the
  same information as labeled record cards. The result count and empty state explain the
  current filter outcome.
- **Status badges:** Use compact, readable pills; blue tints active, gold tints leave of
  absence, and neutral ink tints resigned status.
- **Module rows:** Use a plain list with clear titles, one-line descriptions, compact
  availability cues, and separators rather than identical raised cards.
- **Photo carousel:** Use real HSM engagement images in a bounded frame, with 44px controls,
  a readable count, and no text over people or event details.
- **Dialogs and feedback:** Use the native dialog for Bright Side and a high-contrast ink
  toast for action feedback. Respect reduced-motion preferences.
- **Prototype notice:** Clearly label sample employee and announcement content. Keep
  enrollment disabled until real authentication and database authorization are in place.

## Do's and Don'ts

### Do:

- **Do** use the HSM logo palette and keep the supplied logo assets unchanged.
- **Do** keep employee and announcement examples visibly labeled as sample content.
- **Do** use the recognizable HR workflow, with the table and filters as the primary records
  interface.
- **Do** keep focus visible, interactions keyboard-operable, and reduced motion respected.

### Don't:

- **Don't** make demo credentials or browser route guards look like real security controls.
- **Don't** enable enrollment or display live employee data before server authentication
  and database authorization are ready.
- **Don't** imitate a credit-score product, add decorative dashboard cards, or introduce
  gradients, glass, blur, or glow.
- **Don't** recolor the HSM logo, put text over the engagement photography, or use emoji as
  icons.
