# HSM ERP — Master Plan

> Living document. Updated at the end of every working session. Last updated: **2026-12-26** (session 6 — conventional HR workspace selected; Supabase employee-data security planned).

## What this is

One sign-on place for every HSM-authorized user, growing into HSM's ERP suite one module at a time. Plain HTML/CSS/JS today, no backend yet — the plan records how that changes when it must.

## Current state

| Piece | Status | Notes |
|---|---|---|
| Login (`index.html`) | ✅ Prototype | HSM-branded sign-in form; `test` / `admin` demo credentials in `login.js`; show/hide password; lockout is UX only; `sessionStorage` is not real authentication |
| Dashboard (`dashboard.html`) | ✅ Prototype | Shared HR workspace shell, greeting, 11-photo carousel, module directory, Bright Side local-only drop, labeled sample announcements, sign-out |
| Employee Records (`employee_records.html`) | ✅ Shell shipped | HR/admin-only by product policy; responsive search + status filter; illustrative sample rows; add/save remains unavailable until authenticated Supabase access is configured |
| Shared styles (`styles/tokens.css`) | ✅ Shipped | HSM logo-palette tokens, Archivo interface type, focus and reduced-motion rules |
| Design system (`DESIGN.md`) | ✅ Shipped | Category-standard HR operations workspace documented from the built pages; sidecar `.impeccable/design.json` updated |
| PRODUCT.md | ✅ Shipped | Product truth, HR/admin records boundary, and selected visual direction |
| Master plan (`docs/MASTER_PLAN.md`) | ✅ Shipped | This file |
| Design doc (`docs/superpowers/specs/2026-12-23-login-dashboard-design.md`) | 📚 Historical | Records the earlier visual approach; the current Concourse Board direction is in `DESIGN.md` |

## Modules

| Module | Status | Owns data | Next decision |
|---|---|---|---|
| Employee Records (internal) | 🟡 Shell on its own page | HR + admins | Fields per employee; who edits vs. views; LOA handling; real data source (table rows are hardcoded samples) |
| Application Tracking System (HR) | 🗺 Planned | HR + hiring parties | Pipeline stages; candidate vs. applicant wording |
| Bright Side | ✅ Shell on dashboard | Everyone | Where submissions land once a backend exists (email? DB row?) — currently localStorage on each device |
| Company Profile (public) | 🗺 Planned | Authorized editors | Host/URL; who approves announcements |
| Leaderboards per Department | 🗺 Planned | Dept heads | KPI list per department; update cadence |
| Business Analytics | 🗺 Planned | Leadership | First 3 metrics that matter |

Module pages: Employee Records is live (`employee_records.html`, dashboard card links to it); the other five cards still link to `#` placeholders until each module's page is built.

## Decisions log

| Date | Decision | Why |
|---|---|---|
| 2026-12-23 | Static HTML/CSS/vanilla JS, no framework | Matches existing files; nothing needs more yet |
| 2026-12-23 | Dark glassmorphism world from logo palette (violet/gold/blue/cream on ink) | User's brief, pinned; extracted real palette from logo pixels |
| 2026-12-23 | Split login scene: photo prints + glass form; dashboard: photo hero + bento | Approved design doc; Magnific/Shift inspiration, not copy |
| 2026-12-23 | `sessionStorage` session flag for auth | Placeholder until real auth; dies with the tab, no persistence risk |
| 2026-12-23 | Sample announcements labeled "Sample" | No data source yet — never present invented content as real |
| 2026-12-23 | Blue = only action color; violet = atmosphere only | DESIGN.md rules, from the logo's own roles |
| 2026-12-24 | `box-sizing: border-box` on inputs; `.who` truncates with ellipsis | Root-caused phone overlap: inputs bled 28px past the sheet (content-box + 100% width); session bar collided with logo at 320px. Verified by geometry probe at 320/390px |
| 2026-12-24 | Unified card hover (lift + cursor-follow violet glow + icon/name response) replaces six per-card animations | One motion language reads more premium than six tricks; reduced-motion disables all of it |
| 2026-12-25 | Shared ambient wall on `body` (violet/blue/gold radials) + violet-leaning glass + brand hairlines on every glass surface + hero halo | User feedback: pages read flat gray; glass had nothing colorful behind it to blur. Wall now paints brand light behind all glass on every page and viewport |
| 2026-12-25 | Employee Records ships as a page: search + status filter + glass table; row actions are toasts, not real edits | First module page built on the established world; no backend yet, so rows are hardcoded samples and every action honestly says "coming soon" |
| 2026-12-25 | Demo credentials off the login sheet (were on-screen in `.demo-note`) | Credentials in the DOM teach anyone looking over a shoulder the keys; they live in login.js only, and the master plan records them |
| 2026-12-26 | The user-selected Concourse Board replaces the glass visual world across login, dashboard, and Employee Records | A matte, task-first layout better supports daily work; it keeps the logo palette and real photos while removing blur, glow, and card-heavy dashboard treatment |
| 2026-12-26 | The dashboard greeting sits above, not over, the engagement carousel | Keep people and event context unobscured while retaining the carousel controls and count |
| 2026-12-26 | The user chose the category-standard HR operations direction for the next redesign; BambooHR, Rippling, and Workday are the craft benchmarks | Familiar navigation, filters, and roster patterns should disappear behind HR work while HSM's logo palette keeps the interface specific to the company |
| 2026-12-26 | Employee records are HR/admin-only; records first, employee accounts later; the initial field list is confirmed | Minimize employee-data exposure and avoid introducing authentication accounts before access control is ready |

## Next up (order)

1. **Provision a safe Supabase setup** — project URL selected; create a staging project, configure invite-only HR/admin Auth users and MFA, then apply/test the migration and RLS before any real employee data.
2. **Connect Employee Records** — implement authenticated list/create/update against Supabase with field validation and audit logging. Do not enable enrollment until the allow/deny tests pass.
3. **Replace demo auth** — remove `test`/`admin` and browser-only authorization; use Supabase Auth and server-controlled roles. Employee accounts remain out of scope for the first records phase.
4. **Announcements** — Company Profile editors publish; dashboard strip reads them for real.
5. **Public Company Profile page** — separate from the login-gated app.

## Risks / watch-outs

- Temp credentials are client-side only — anyone can read them in the source. Fine for demo; must die before any real user data exists.
- Engagement photos are full-res JPGs (200–630 KB); if the dashboard feels slow on mobile, generate resized thumbs.
- OneDrive folder — file locking can confuse tools; keep working copies closed when running builds.
- Google Fonts (Archivo) loads from the network; offline it falls back to system-ui. Self-host the font files when this ships for real.
