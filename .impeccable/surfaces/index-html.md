---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["dashboard.html","employee_records.html"]
---

# HSM Worx visual direction

- **Scope:** `index.html`, `dashboard.html`, and `employee_records.html`, sharing one responsive design system.
- **Mode:** Operate. HSM employees sign in and find modules; HR and administrators review employee records.
- **Job:** Sign in, reach the right module, and let authorized HR staff scan, search, and filter employee records.
- **Proof:** Keep the HSM wordmark, real engagement photography, existing module names, illustrative employee rows, and working controls.
- **Constraints:** Static HTML/CSS/vanilla JS; no live database or server-side authentication. Employee Records is HR/admin-only by policy, but current demo guards are not security controls. Keep sample data clearly labeled. Preserve the carousel and Bright Side dialog. Use only the company's logo palette and its silver neutrals. See `docs/employee-enrollment-security-plan.md` before enabling real records.

## Direction contract

- **THESIS:** HSM Worx uses the familiar structure of HR operations software so the interface recedes behind the employee task, refusing decorative dashboard chrome.
- **OWN-WORLD:** Ink `#252621` anchors the persistent navigation, silver `#E4E4E4` carries the work surface, and raised silver `#CDCDCE` groups controls. HSM blue `#1993D9` marks actions and selection, gold `#F39E0F` marks attention, violet `#7833BD` groups supporting modules, and red `#EC1211` is reserved for errors. Use Archivo throughout, recognizable table and form conventions, restrained borders, and no extra hues or ornamental motifs.
- **STORY:** Staff sign in and find the real module map; HR/admin operators reach the sample roster to search and filter. Non-live modules are marked planned, announcements remain labeled sample, and employee enrollment stays unavailable until secure authentication and the database boundary are implemented.
- **FIRST VIEWPORT:** Sign-in is a direct HSM-branded two-column form. Dashboard and records share an ink left rail and compact top bar. Dashboard leads with a welcome, real engagement photo carousel, and a plain module list, with sample announcements below. Records leads with its title, disabled Add employee action and an adjacent setup note, search, status filter, result count, then the employee table; mobile rows become labeled records.
- **FORM:** The user chose the standing category-standard HR operations direction (canon) from the code-led direction round; `seed:28b0bafead64de1c`. Quality bar: BambooHR, Rippling, and Workday. The familiar rail, toolbar, table, and field patterns are intentional, not ironic.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
