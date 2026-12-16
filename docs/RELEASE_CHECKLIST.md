# Pre-Launch Release, Polish & Security Checklist

**Project:** MedFlow ZW  
**Author:** Douglas Kowo  
**Last Verified:** 2026-12-15

## A. 22-Point Website Polish Checklist
1. **Custom domain:** `PENDING OWNER INPUT` — Currently running on preview Cloud Run URL (`APP_URL`).
2. **Real routes & meaningful URLs:** `IMPLEMENTED` — `/`, `/patients`, `/hospitals`, `/interoperability`, `/about`, `/privacy`, `/terms`, `/login`, `/admin/login`, `/admin/dashboard`.
3. **Branded 404 with HTTP 404:** `IMPLEMENTED` — Unknown non-asset URLs return HTTP `404` status + `noindex` + branded recovery UI.
4. **Unique page titles:** `IMPLEMENTED` — Server & client sync unique titles per public route.
5. **Unique meta descriptions:** `IMPLEMENTED` — Tailored per route; obsolete `meta keywords` removed.
6. **Canonical URLs:** `IMPLEMENTED` — Dynamic absolute canonical resolved from `APP_URL` / request host.
7. **Logical headings & primary H1:** `IMPLEMENTED` — Single primary H1 per view.
8. **Valid XML sitemaps:** `IMPLEMENTED` — `/sitemap.xml`, `/sitemap-pages.xml`, `/sitemap-images.xml`.
9. **Production `robots.txt`:** `IMPLEMENTED` — Allows public routes; disallows `/api/` and `/*?invite=*`.
10. **Optional `llms.txt`:** `IMPLEMENTED` — Accurately documented as optional orientation, not a Google ranking factor.
11. **Favicon, touch icon & manifest:** `IMPLEMENTED` — Theme-consistent marks + `/manifest.webmanifest`.
12. **Internal links:** `IMPLEMENTED` — Footer & public navigation connect all public pages cleanly.
13. **Breadcrumbs:** `IMPLEMENTED` — Contextual workspace header breadcrumb + Schema.org `BreadcrumbList`.
14. **Accurate structured data:** `IMPLEMENTED` — `Organization`, `WebSite`, `WebApplication`, `BreadcrumbList` (removed deprecated `FAQPage` rich-result markup).
15. **LocalBusiness schema:** `NOT APPLICABLE` — Multi-facility national SaaS platform rather than a single public storefront; `Organization` schema used instead.
16. **Social sharing images & metadata:** `IMPLEMENTED` — OpenGraph & Twitter/X `summary_large_image` using `/og-card.jpg`.
17. **Alt text & accessible media:** `IMPLEMENTED` — Descriptive alt text + `SafeImage` resilient fallbacks.
18. **No fake testimonials or unapproved claims:** `OWNER REVIEW` — Seeded Zimbabwe hospital/patient datasets are clearly framed as prototype demonstration records; remove/replace with live tenant DB before public production launch.
19. **Zero console/runtime errors:** `TESTED` — TypeScript `tsc --noEmit` & Vite production build pass cleanly.
20. **Production source maps:** `IMPLEMENTED` — Vite production build omits inline/public source maps by default (`sourcemap: false`).
21. **JS/asset optimisation:** `IMPLEMENTED` — Locally bundled `@remixicon/react` tree-shaken imports; no third-party icon CDN.
22. **Remove dev overlays:** `IMPLEMENTED` — No debug banners or placeholder starter titles; Central Admin separated at `/admin/login`.

## B. Conversion, Trust & Launch Blockers Summary
- **Launch Blockers Before Live Patient Onboarding:**
  1. Connect persistent server-side database (PostgreSQL / Firestore) with row-level tenant isolation (do not store real PHI in browser `localStorage`).
  2. Supply verified business phone/address and obtain qualified legal review of `/privacy` & `/terms` + POTRAZ S.I. 155 of 2024 assessment.
  3. Set production secrets (`ADMIN_BOOTSTRAP_PASSWORD`, `RESEND_API_KEY` or `SMTP_*`, `GOOGLE_SITE_VERIFICATION`) via Secrets panel and run `gitleaks` in CI.
