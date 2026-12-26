# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: static HTML/CSS/vanilla JS — matches the existing hand-authored index.html + styles/ folder, no framework or build step needed at this stage.

## Users

- **Primary:** HSM-authorized employees (all staff) — log in once to reach their modules. Usage: frequent, work-hours, desktop-first, phones on the floor or on the go.
- **Secondary:** HR and administrators — operate Employee Records; other employees cannot browse staff records.
- **Tertiary:** General public — view the public Company Profile page only.

## Product Purpose

A single sign-on hub and ERP suite for HSM Worx. One login lands the user on a dashboard of modules. The suite grows one module at a time: Employee Records (internal, HR/admin only), Application Tracking System (HR), Bright Side (suggestions/concerns dropbox), Company Profile (public-facing, with announcements), Leaderboards per Department (KPIs), Business Analytics (company standing). Success: an employee can log in, instantly see where everything lives, and reach an available module in one click.

## Positioning

One sign-on place for every HSM-authorized user, built in-house around HSM's own modules rather than a generic ERP suite.

## Operating Context

Office workstations and phones; no backend or database yet — auth is a temporary hardcoded check (user: `test`, pass: `admin`) until real storage exists. Engagement photos in `/images/engagements` are the company's real activity record.

## Capabilities and Constraints

- Six planned modules (listed above) — the how's are deliberately undecided yet; master plan tracks them.
- No backend, database connection, or real auth today. Temporary credentials and browser route guards are prototype-only and must never protect real data.
- Employee records are restricted to HR and administrators. The first database phase stores records only; employee login accounts are deferred.
- The approved first-phase employee fields are employee number, legal name, preferred name, work email, department, job title, employment status, start date, and manager. See `docs/employee-enrollment-security-plan.md` for the Supabase security plan.
- Company Profile content will be publicly visible; internal modules must not leak into it.

## Brand Commitments

- Logos: `images/hsm_worx_logo.png` (wordmark, transparent bg, dark-ink text with brand color accents) and `images/hsm_worx_logo_only.jpg` (mark on white) — use these, no AI-generated substitutes, no recoloring.
- Palette (extracted from logo pixels): ink `#252621`; violet `#7833BD`/`#785A96`; gold `#F39E0F`/`#E6A63A`; blue `#1993D9`/`#3594CA`; red `#EC1211`/`#DA4C4B`; cream/silver neutrals `#E4E4E4`–`#CDCDCE`.
- Visual direction: the user-selected **category-standard HR operations workspace** — familiar navigation, filters, forms, and an employee table, implemented with HSM's palette rather than generic template colors. Ink and silver establish hierarchy; blue marks actions and selection, gold marks attention, violet groups supporting features, and red denotes errors. The HSM logo and real engagement photos remain unchanged.
- Typography: Archivo for interface copy and data, with system UI fallbacks.
- Voice: plain, no over-explaining, no emoji icons, no filler copy.

## Evidence on Hand

- `images/engagements/` — 11 real company engagement photos (openings, events) for dashboard carousel/background.
- Login, dashboard, and Employee Records (`index.html`, `dashboard.html`, `employee_records.html`) — use the shared HR operations system while preserving existing workflows and product content.

## Product Principles

1. One login, everything findable — the dashboard is the map.
2. Plain and real: no filler copy, no decorative fakery, real company imagery.
3. Grow one module at a time without reworking what ships.

## Accessibility & Inclusion

Standard web: keyboard operable, visible focus, 4.5:1 text contrast, respects reduced motion.
