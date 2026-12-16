# Zimbabwe & Universal Compliance Matrix (Pre-Launch Draft)

**Project:** MedFlow ZW  
**Target Jurisdiction:** Zimbabwe (Section 16 triggered — healthcare SaaS operating for Zimbabwean facilities and patients)  
**Author:** Douglas Kowo  
**Disclaimer:** This engineering matrix is a development checklist, not legal advice. Qualified Zimbabwean legal counsel must review before live patient onboarding.

| Jurisdiction / Law | Requirement Summary | Current Implementation | Status | Owner / Legal Action Required |
|---|---|---|---|---|
| **Cyber and Data Protection Act [Chapter 12:07]** | Lawful, fair, minimal processing; security safeguards; data subject rights | Consent toggles in Patient Portal; role-locked clinical views; break-glass audit trail; draft `/privacy` page | LEGAL REVIEW | Map official legal basis per data category and confirm retention schedule |
| **POTRAZ S.I. 155 of 2024** | Data Controller Licensing (Tiers 1–4 by data subjects), DPO appointment (Form DP2), 24h regulator / 72h high-risk subject breach reporting (Form DP3) | Security audit log & incident escalation notes in Central Admin; no real PHI collected in preview | BLOCKS LAUNCH (Live PHI) | Assess POTRAZ tier & exemptions; appoint certified DPO; document Form DP3 escalation SOP |
| **POTRAZ CDPG 5 of 2024 & ss 28–29** | Cross-border data transfer controls when hosting/email/AI operates outside Zimbabwe | Minimised data in invite emails; zero third-party AI prompt sharing of PHI | LEGAL REVIEW | Confirm server/DB region & execute DPAs with hosting/email processors |
| **Consumer Protection Act, 2019 [Chapter 14:44] s 52** | Transparent entity details, full USD/ZiG pricing, payment methods, refund/support disclosures for electronic transactions | Dual-currency USD/ZiG display in billing module; draft `/terms` page | OWNER REVIEW | Supply legal entity address, support phone, and institution refund/SLA terms |
| **Health Sector Regulation (MoHCC / MDPCZ / MCAZ)** | Practitioner registration tracking, controlled-substance pharmacy audit, medical record immutability | Licence ID fields (`MDPCZ`, `PCZ`, `MLCSCZ`), signed/addendum EHR lock, batch pharmacy ledger | LEGAL REVIEW | Verify facility agreements and regulatory sign-off per institution |
| **WCAG 2.2 Level AA** | Contrast, keyboard access, labels, `prefers-reduced-motion`, Light/Dark/System themes | Implemented across workspace, forms, and navigation | VERIFIED (Baseline) | Conduct screen-reader & mobile keyboard audit prior to release |

> **Legal Status Note (Masterfile 16.9):** Repealed AIPPA [Chapter 10:27] (repealed by Freedom of Information Act, 2020) and the un-enacted 2013 Electronic Transactions and Electronic Commerce Bill are intentionally NOT relied upon as current statutory authority.
