# MedFlow ZW — Zimbabwe Healthcare EHR & Interoperability Platform

**Owner & Author:** Douglas Kowo (`douglasnkowo3036@gmail.com`)

MedFlow ZW connects Zimbabwean hospitals, clinics, pharmacies, diagnostic laboratories, and patients with unified clinical workflows, dual-currency USD/ZiG billing, offline clinic continuity, HL7 FHIR referrals, and strict role-locked access.

## Architecture & Key Entry Points
- **Public Citizen Portal & Registration:** `/`, `/patients`, `/hospitals`, `/interoperability`, `/about`, `/privacy`, `/terms`
- **Private Login Link Activation:** `/?invite=<token>` (marked `noindex, nofollow`)
- **Central Administration Control Centre:** `/admin/login` and `/admin/dashboard` (initial admin username: `Braai`, password configured via `ADMIN_BOOTSTRAP_PASSWORD` or first-run secure claim flow)
- **SEO & Discovery Endpoints:** `/sitemap.xml`, `/sitemap-pages.xml`, `/sitemap-images.xml`, `/robots.txt`, `/manifest.webmanifest`, `/humans.txt`, `/llms.txt`, `/.well-known/security.txt`

## Prerequisites & Commands
- **Install dependencies:** `npm install` (or `bun install`)
- **Development server (Express + Vite on port 3000):** `npm run dev`
- **Type check / Lint:** `npm run lint`
- **Production build:** `npm run build`
- **Production start:** `npm start`

## Environment Variables (Configure in Settings -> Secrets, never commit values)
- `APP_URL` — Public deployment base URL
- `ADMIN_BOOTSTRAP_USERNAME` — Defaults to `Braai`
- `ADMIN_BOOTSTRAP_PASSWORD` — Initial admin password (or claim interactively on first `/admin/login` visit)
- `RESEND_API_KEY` or `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM` — Email login link dispatch
- `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` — Search engine verification tokens

## Project Governance & Registers
- `docs/PROJECT_INPUTS.md` — Missing owner & legal inputs
- `docs/DECISIONS.md` — Architecture & UX decisions
- `docs/ASSUMPTIONS.md` — Tracked assumptions & prototype scope
- `docs/COSTS.md` — Stack & cost transparency
- `docs/COMPLIANCE_MATRIX.md` — Zimbabwe Cyber & Data Protection Act / S.I. 155 of 2024 compliance matrix
- `docs/RELEASE_CHECKLIST.md` — 22-point polish & SHIELD 27 launch blockers
- `security-prompt.md` — SHIELD 27 security audit checklist
