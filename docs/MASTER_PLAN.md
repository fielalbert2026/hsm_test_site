# HSM ERP — Master Plan

> Living document. Updated at the end of every working session. Last updated: **2026-12-23** (session 1 — login + dashboard).

## What this is

One sign-on place for every HSM-authorized user, growing into HSM's ERP suite one module at a time. Plain HTML/CSS/JS today, no backend yet — the plan records how that changes when it must.

## Current state

| Piece | Status | Notes |
|---|---|---|
| Login (`index.html`) | ✅ Shipped | Dark glassmorphism redesign; temp credentials `test`/`admin`; 5-try lockout; session flag in `sessionStorage` |
| Dashboard (`dashboard.html`) | ✅ Shipped | Auth guard, photo hero carousel (11 engagement photos), 6 module cards + My Profile bar, Announcements strip, Bright Side quick drop |
| Shared styles (`styles/tokens.css`) | ✅ Shipped | Design tokens from logo palette; login/dashboard CSS beside it |
| Master plan (`docs/MASTER_PLAN.md`) | ✅ Shipped | This file |
| PRODUCT.md | ✅ Shipped | Product truth record for design work |

## Modules

| Module | Status | Owns data | Next decision |
|---|---|---|---|
| Employee Records (internal) | 🗺 Planned | HR + admins | Fields per employee; who edits vs. views; LOA handling |
| Application Tracking System (HR) | 🗺 Planned | HR + hiring parties | Pipeline stages; candidate vs. applicant wording |
| Bright Side | ✅ Shell on dashboard | Everyone | Where submissions land once a backend exists (email? DB row?) |
| Company Profile (public) | 🗺 Planned | Authorized editors | Host/URL; who approves announcements |
| Leaderboards per Department | 🗺 Planned | Dept heads | KPI list per department; update cadence |
| Business Analytics | 🗺 Planned | Leadership | First 3 metrics that matter |

Module pages: not started. Dashboard cards link to `#` placeholders until each module's page is built.

## Decisions log

| Date | Decision | Why |
|---|---|---|
| 2026-12-23 | Static HTML/CSS/vanilla JS, no framework | Matches existing files; nothing needs more yet |
| 2026-12-23 | Dark glassmorphism world from logo palette (violet/gold/blue/cream on ink) | User's brief, pinned; extracted real palette from logo pixels |
| 2026-12-23 | `sessionStorage` session flag for auth | Placeholder until real auth; dies with the tab, no persistence risk |
| 2026-12-23 | Sample announcements labeled "Sample" | No data source yet — never present invented content as real |

## Next up (order)

1. **Pick the first real module page** — recommendation: Employee Records, it anchors everything else.
2. **Decide the backend shape** — static hosting + a small API vs. something like Firebase/Supabase; this unlocks real auth and Bright Side storage.
3. **Real auth** — hashed passwords, roles (employee/HR/admin), lockout server-side. Replace the `test`/`admin` check.
4. **Announcements** — Company Profile editors publish; dashboard strip reads them for real.
5. **Public Company Profile page** — separate from the login-gated app.

## Risks / watch-outs

- Temp credentials are client-side only — anyone can read them in the source. Fine for demo; must die before any real user data exists.
- Engagement photos are full-res JPGs (200–630 KB); if the dashboard feels slow on mobile, generate resized thumbs.
- OneDrive folder — file locking can confuse tools; keep working copies closed when running builds.
