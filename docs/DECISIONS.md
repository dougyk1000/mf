# Architecture & Engineering Decisions

**Project:** MedFlow ZW  
**Author:** Douglas Kowo

## 1. Current Prototype & Server Hybrid Architecture
- **Frontend:** React 19 + TypeScript + Vite + Tailwind CSS v4 + `@remixicon/react` (locally bundled, zero external icon CDN) + `motion` for compositor-only UI transitions.
- **Backend (`server.ts`):** Express server running on port `3000` with Vite middleware in development and static `dist/` serving in production.
- **Why this fits now:** Allows server-side email dispatch (`nodemailer` / Resend), dynamic SEO route metadata & XML sitemaps (`/sitemap.xml`, `/robots.txt`), rate limiting, security headers, and server-verified Central Admin (`Braai`) authentication (`scrypt` + Bearer tokens) in a single deployable Node/TypeScript service.
- **Migration path to production scale:** Replace browser `localStorage` clinical state (`medflow_zw_state_v3`) with PostgreSQL/Cloud SQL (with strict `organisation_id` tenant row-level security) or Firestore when moving beyond prototype/evaluation into live hospital data.

## 2. Theme & Branding System
- **Preference Modes:** `light`, `dark`, and `system` (defaulting to `system` so OS colour preference is respected on first visit, with instant override persisted in `localStorage`).
- **Theme-Aware Logo Switching:** Light mode automatically renders the dark-ink brand mark (`1797224824006_a51c3898.jpg`); Dark mode automatically renders the white-background/high-contrast brand mark (`1797224820283_924aef44.jpg`).

## 3. Navigation & UX Simplicity
- **Navigation Pattern:** Sticky persistent sidebar drawer on desktop (`lg:sticky`) transitioning cleanly to an accessible mobile overlay drawer with `Escape`/backdrop close controls (Masterfile Section 25).
- **Password UX:** Single password field with accessible Show/Hide, privacy-preserving common-password screening, and cryptographically random generator/passphrase tool (Masterfile Section 26).
