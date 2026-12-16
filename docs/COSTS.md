# Costs, Subscriptions & Infrastructure Assessment

**Project:** MedFlow ZW  
**Author:** Douglas Kowo  
**Pricing Baseline Note:** Provider free tiers and quotas vary by region and can change at any time. Verify official pricing pages immediately before enabling any paid production workload. Never assume $0/month forever.

## 1. Current Dependencies & Cost Profile
| Component | Current Implementation | Free-Tier / Cost Notes | Upgrade / Paid Trigger |
|---|---|---|---|
| Application Runtime | Express + Vite (`server.ts`) on AI Studio / Cloud Run | Covered by current hosting environment; production Cloud Run or OCI/Vercel depends on traffic/egress | Custom domain DNS + production traffic above free allowances |
| Transactional Email | Resend API or SMTP (`nodemailer`) | Resend offers a free tier with daily/monthly limits (verify current caps on resend.com/pricing); Gmail/workspace SMTP subject to daily caps | High facility invitation volume or custom verified sending domain volume |
| Iconography | `@remixicon/react` (MIT / Remix Icon License v1.0) | $0 — locally bundled | None |
| AI / External APIs | None called automatically in user clinical flows | $0 while disabled | Enabling Gemini clinical assistance requires explicit token budget & privacy review |
| Future Production DB (Recommended) | Managed PostgreSQL (Neon / Cloud SQL) | Neon free tier has compute/storage/autosuspend limits; Cloud SQL has hourly/instance cost | Storing live PHI, audit logs, and automated point-in-time backups |

## 2. Owner Approval Rule
No paid APIs, SMS/WhatsApp gateways, or managed databases will be enabled in production without explicit cost breakdown and owner approval from Douglas Kowo.
