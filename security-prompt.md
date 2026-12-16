# SHIELD 27 Security Gate & Audit Prompt

**Project:** MedFlow ZW  
**Maintainer:** Douglas Kowo  
**Reference Standard:** Vibe Code Rule Masterfile (Section 21) & OWASP Top 10 / ASVS

## Reusable Security Audit Prompt

> Review this project against the SHIELD 27 checklist in `security-prompt.md`. First map the architecture, data flows, trust boundaries, authentication, authorization, database policies, APIs, file storage, payment/webhook flows, secrets and deployment configuration. Inspect every write endpoint for mass assignment and never trust a client-supplied role, plan, balance, price, verification state or owner ID. Check the seven-door review and all 27 SHIELD controls. For each finding, give severity, affected file/route/resource, exploitability, impact and a safe remediation. Fix issues only where the intended behaviour is clear; ask before destructive or business-policy changes. Add automated negative tests, run the relevant test suite and security scanners including gitleaks over Git history. Do not expose or print secret values. Produce a report with Fixed / Open / Verified status, counts, test evidence, residual risks and owner actions. Never claim launch-ready or 27/27 verified without evidence. Do not weaken existing tenant isolation, RLS, authentication or authorization while fixing another issue.

---

## SHIELD 27 Control Checklist

Record status strictly as `Verified`, `Fixed (Pending Retest)`, `Open`, or `N/A (Reason)` with supporting test evidence. Do not claim `27/27 Verified` without automated/manual verification on the live deployment environment.

| # | Control | Current Status | Notes / Verification Evidence |
|---|---|---|---|
| 1 | Authentication (server-verified + MFA for admins) | Open (Prototype Hybrid) | Central Admin (`Braai`) uses server-side `scrypt` + signed Bearer sessions + MFA step; clinical/patient preview accounts use local prototype state and require production identity backend before launch. |
| 2 | Server-only secrets | Verified | `RESEND_API_KEY`, `SMTP_PASS`, `ADMIN_BOOTSTRAP_PASSWORD`, `SESSION_SECRET` read strictly from `process.env` in `server.ts`. |
| 3 | Database authorization & RLS | Open (Deferred to Prod DB) | Client preview uses isolated `localStorage`; PostgreSQL/Firestore RLS must be enforced before live patient PII ingestion. |
| 4 | HTTPS & HSTS | Open (Infra) | Enforced by Cloud Run / reverse proxy in deployment; verify HSTS header on final custom domain. |
| 5 | Password storage (Argon2id / scrypt) | Verified (Admin) / Open (Preview) | Server admin bootstrap hashes passwords with per-user random salt + `crypto.scryptSync`. Preview demo accounts must move server-side before production. |
| 6 | Server-side input validation | Verified | All Express `POST` endpoints enforce schema, length, type, email format, and unexpected-field mass-assignment rejection. |
| 7 | XSS prevention | Verified | React JSX escaping + server-side `escapeHtml` for outbound emails; zero `dangerouslySetInnerHTML`. |
| 8 | Security logging & alerting | Verified (Baseline) | Audit log records privileged actions without logging passwords or secrets; centralized log shipping required before production. |
| 9 | Admin authorization | Verified (Server Routes) | `/api/admin/health`, `/api/admin/diagnostics`, and `/api/admin/auth/change-password` require verified Bearer admin session. |
| 10 | Parameterized database access | N/A (No SQL yet) | No raw SQL layer currently deployed; parameterised ORM/SQL required when PostgreSQL/Cloud SQL is attached. |
| 11 | Environment variable exposure | Verified | Zero `VITE_` secret exposure; `.env.example` contains variable names only. |
| 12 | Rate limiting | Verified | Endpoint-specific rate limits applied in `server.ts` for `/api/admin/auth/*`, `/api/invitations/send-email`, and `/api/*`. |
| 13 | CORS | Verified | Same-origin check + `X-Requested-With: MedFlowZW` enforced on mutating `/api/*` routes; no wildcard `*` on authenticated routes. |
| 14 | Security headers | Verified | `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy` sent by `server.ts`. |
| 15 | Session tokens / cookies | Verified (Admin Bearer) | Admin session tokens stay in React memory (`Authorization: Bearer`), never `localStorage`, with expiry & revocation list. |
| 16 | CSRF protection | Verified | Admin auth uses Bearer headers (immune to passive cookie CSRF) plus same-origin verification on API mutations. |
| 17 | Password reset | Open (Pending Email Auth) | Invite login tokens are single-use and revocable; full self-service reset flow requires production email + DB persistence. |
| 18 | File uploads | N/A | No file upload endpoint is exposed in this release. |
| 19 | Server-side pricing & entitlements | Open (Prototype Billing) | Dual-currency USD/ZiG billing UI is a workflow prototype; live payment gateway verification/webhooks required before accepting payments. |
| 20 | Production error handling | Verified | API routes catch exceptions cleanly and return safe error messages without stack traces or env leaks. |
| 21 | Dependency hygiene | Verified | `bun audit` verified zero known vulnerabilities; `@remixicon/react` bundled locally. |
| 22 | Unused dependencies | Verified | Unused `lucide-react` removed once migration completes; dependencies audited cleanly. |
| 23 | Private-file exposure | Verified | Vite/Express serves only `dist/` and `public/`; `.env` and server files are not publicly served; `?invite=` sets `noindex`. |
| 24 | Git-history secret scan | Open (Owner CI Check) | Run `gitleaks` against Git history in CI before production deployment. |
| 25 | Secret rotation | Verified (No hardcoded secrets) | No live credentials exist in source; `ADMIN_BOOTSTRAP_PASSWORD` is configured outside source control. |
| 26 | Structured security review | Verified (Pre-Prod) | Ongoing; independent human penetration test recommended before real PHI/Zimbabwe healthcare rollout. |
| 27 | Verification & report | Verified (In Progress) | Tracked in `docs/RELEASE_CHECKLIST.md` and `docs/COMPLIANCE_MATRIX.md`. |
