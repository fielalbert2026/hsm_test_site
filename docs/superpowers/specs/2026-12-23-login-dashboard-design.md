# Design: Login + Dashboard (approved 2026-12-23)

Short design per brainstorming; user approved the playback message and said "Go, implement those 3 you recommended."

## Intent

HSM Worx needs one sign-on place: a redesigned login page and the dashboard it lands on, in a dark minimalist-glassmorphism world built from the logo's own palette. No backend yet; temporary credentials `test` / `admin`.

## Approaches considered

1. **Centered glass card over blurred orbs** — the tutorial-default glassmorphism login. Rejected as the AI-slop look the brief explicitly bans.
2. **Split brand scene (chosen)** — floating glass form sheet beside floating photo sheets of real company engagements, liquid-glass energy from the Magnific reference but carrying HSM's own content; dashboard inherits the same DNA (photo hero band + glass bento).
3. **Single-page scrolly login (Bobbin/Shift style)** — wrong mode for an Operate surface; a login is one task, not a scroll.

## Approved scope

1. **Login (`index.html`)** — dark scene, violet/blue/gold ambient glows, glass form sheet: visible labels, show/hide password, inline errors (aria-live), shake on failure, 5-attempt 30s lockout, Enter submits, demo-credentials hint chip, focus-visible gold ring, reduced-motion respected, works at 375px. Success → `sessionStorage` flag → `dashboard.html`.
2. **Dashboard (`dashboard.html`)** — auth guard; photo hero band crossfading all 11 engagement photos (the carousel: prev/next, counter, pause on hover) with greeting overlay; bento grid of 6 module cards (varied spans — Employee Records 5/12, Company Profile 4/12, Bright Side 3/12, App Tracking 3/12, Leaderboards 5/12, Business Analytics 4/12) + approved additions: **My Profile** slim session bar (signed-in user + sign out), **Announcements** strip (2 samples labeled "Sample" until Company Profile manages them), **Bright Side quick drop** (native `<dialog>`, saves to localStorage, toast confirm). One staggered entrance reveal; no emoji icons — inline SVG set, one stroke weight.
3. **Master plan (`docs/MASTER_PLAN.md`)** — living document; updated every working session: module status, decisions log, next-up.

## System

- Palette from logo pixels: ink `#121118`–`#1E1D26`, cream `#F4F2EC`, violet `#7833BD` (ambient only, never text), blue `#1993D9` (interactive), gold `#F39E0F` (highlight/focus), red `#EC1211` → tint `#FF8A80` (errors). Dark text on blue buttons (5:1).
- Type: Archivo (Google Fonts, 400–800), tight-tracked heavy display, 1.5 body.
- Tokens in `styles/tokens.css`; page CSS beside it. Classic JS, works from `file://`.

## Non-goals

No backend, no real auth, no fake "forgot password", no module pages yet (master plan tracks them).
