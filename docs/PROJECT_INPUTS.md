# Missing Project Information & Owner Inputs Register

**Project:** MedFlow ZW  
**Owner:** Douglas Kowo  
**Maintainer:** Douglas Kowo  
**Last Updated:** 2026-12-15

> Note: Never store API keys, passwords, database credentials, or signing secrets in this register. Secret variable names belong in `.env.example` and are configured via **Settings → Secrets** or a secret manager.

| Field | Status | Required For | Owner Action / Notes |
|---|---|---|---|
| Public business telephone / WhatsApp support number | PENDING | Footer, Patient support, Consumer Protection Act disclosures | Supply verified `+263` support line before live launch |
| Registered legal entity name & company registration no. | PENDING | Terms of Service, Privacy Notice, Facility contracts | Confirm trading entity name vs personal proprietorship |
| Physical address for legal service (Harare, Zimbabwe) | PENDING | Privacy Notice, Consumer Protection Act s 52 | Supply office/service address if operating commercial billing |
| Official custom domain name (`medflow.zw` or alternative) | PENDING | Production canonical URLs, Google Search Console, SPF/DKIM | Connect custom domain when purchased/configured |
| POTRAZ Data Controller Licence & Tier Assessment | LEGAL REVIEW | Zimbabwe Cyber & Data Protection Act [Ch. 12:07] & S.I. 155 of 2024 | Assess Tier 1–4 licensing trigger and submit Form DP1/DP2 before processing real patient data |
| Appointed Data Protection Officer (DPO) | LEGAL REVIEW | S.I. 155 of 2024 Reg. 12(1) | Designate qualified DPO and notify POTRAZ |
| Ministry of Health / MDPCZ / MCAZ regulatory clearance | LEGAL REVIEW | Regulated Zimbabwe healthcare & e-prescribing operations | Confirm clinical facility onboarding agreements before live PHI |
| Privacy Notice & Terms of Service legal sign-off | OWNER REVIEW | Public `/privacy` and `/terms` pages | Drafts live at `/privacy` and `/terms`; require qualified Zimbabwe legal review |
| Email sending domain verification (Resend / SMTP) | PENDING | Automatic delivery of Hospital & Staff login links | Configure `RESEND_API_KEY` (or `SMTP_*`) & `EMAIL_FROM` in Secrets |
| Google Search Console verification token | PENDING | Search indexing & sitemap monitoring | Paste token or `google*.html` filename in `GOOGLE_SITE_VERIFICATION` secret |
| Initial Central Admin (`Braai`) deployment password | OWNER ACTION REQUIRED | `/admin/login` production access | Claim via first-run bootstrap UI or set `ADMIN_BOOTSTRAP_PASSWORD` in Secrets |
| Public contact email | SUPPLIED | `humans.txt`, `security.txt`, Privacy contact | `douglasnkowo3036@gmail.com` confirmed from project metadata |
