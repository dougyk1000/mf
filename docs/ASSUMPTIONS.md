# Project Assumptions Register

**Project:** MedFlow ZW  
**Author:** Douglas Kowo

1. **Prototype Data Separation:** Seeded patient records (`Chiedza Mutasa`, `Parirenyatwa`, `Mpilo`, `The Avenues Clinic`) and facility accounts are illustrative demonstration records stored in browser `localStorage` (`medflow_zw_state_v3`), NOT connected to a live national health database.
2. **Real Patient Data Gate:** No real Zimbabwean patient PII/PHI may be entered into the platform until a persistent server-side database with tenant isolation, encryption at rest, backup restoration testing, and POTRAZ/Ministry of Health compliance sign-off is completed.
3. **Target Jurisdiction:** Primary target market is Zimbabwe (Harare, Bulawayo, provincial and rural clinics), triggering Section 16 of the Vibe Code Rule Masterfile alongside universal security/accessibility rules.
4. **Central Admin Identity:** Central Administration (`Braai`) is strictly separated from patient self-registration and uses deployment-configured credentials or first-run server-side password claiming—never a hardcoded password.
