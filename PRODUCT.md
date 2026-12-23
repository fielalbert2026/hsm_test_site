# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: static HTML/CSS/vanilla JS — matches the existing hand-authored index.html + styles/ folder, no framework or build step needed at this stage.

## Users

- **Primary:** HSM-authorized employees (all staff) — log in once to reach their modules. Usage: frequent, work-hours, desktop-first, phones on the floor or on the go.
- **Secondary:** HR department — will operate the Application Tracking System and Employee Records.
- **Tertiary:** General public — view the public Company Profile page only.

## Product Purpose

A single sign-on hub and ERP suite for HSM Worx. One login lands the user on a dashboard of module cards. The suite grows one module at a time: Employee Records (internal), Application Tracking System (HR), Bright Side (suggestions/concerns dropbox), Company Profile (public-facing, with announcements), Leaderboards per Department (KPIs), Business Analytics (company standing). Success: an employee can log in, instantly see where everything lives, and reach a module in one click.

## Positioning

One sign-on place for every HSM-authorized user, built in-house around HSM's own modules rather than a generic ERP suite.

## Operating Context

Office workstations and phones; no backend or database yet — auth is a temporary hardcoded check (user: `test`, pass: `admin`) until real storage exists. Engagement photos in `/images/engagements` are the company's real activity record.

## Capabilities and Constraints

- Six planned modules (listed above) — the how's are deliberately undecided yet; master plan tracks them.
- No backend, no database, no real auth today. Temporary credentials are placeholder-only and must be labeled as such.
- Company Profile content will be publicly visible; internal modules must not leak into it.

## Brand Commitments

- Logos: `images/hsm_worx_logo.png` (wordmark, transparent bg, dark-ink text with brand color accents) and `images/hsm_worx_logo_only.jpg` (mark on white) — use these, no AI-generated substitutes, no recoloring.
- Palette (extracted from logo pixels): ink `#252621`; violet `#7833BD`/`#785A96`; gold `#F39E0F`/`#E6A63A`; blue `#1993D9`/`#3594CA`; red `#EC1211`/`#DA4C4B`; cream/silver neutrals `#E4E4E4`–`#CDCDCE`.
- Visual world, pinned whole by the user's brief (2026-12-23): **minimalist + glassmorphism, dark-themed, animated, following the logo's palette; inspired by (not copied from) onepagelove.com/bobbin, onepagelove.com/shift, magnific.com liquid-glass template; explicitly no AI-slop look.** Applies to login and dashboard alike.
- Voice: plain, no over-explaining, no emoji icons, no filler copy.

## Evidence on Hand

- `images/engagements/` — 11 real company engagement photos (openings, events) for dashboard carousel/background.
- Current login page (`index.html`, `styles/loginstyle.css`) — early hand-authored draft, to be redesigned.

## Product Principles

1. One login, everything findable — the dashboard is the map.
2. Plain and real: no filler copy, no decorative fakery, real company imagery.
3. Grow one module at a time without reworking what ships.

## Accessibility & Inclusion

Standard web: keyboard operable, visible focus, 4.5:1 text contrast, respects reduced motion.
