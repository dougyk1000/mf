# VIBE CODE RULE MASTERFILE

**Author:** Douglas Kowo  
**Document type:** Universal AI-assisted software development and delivery rulebook  
**Version:** 1.0  
**Research reviewed:** 15 December 2026  
**Applies to:** Websites, web applications, SaaS products, mobile applications, APIs, dashboards, internal tools, e-commerce systems, AI-enabled products and other software projects.

---

## TABLE OF CONTENTS

1. [Purpose and authority](#1-purpose-and-authority)
2. [Non-negotiable operating principles](#2-non-negotiable-operating-principles)
3. [Project discovery, owner inputs and memory](#3-project-discovery-owner-inputs-and-memory)
4. [Mandatory pre-build documentation](#4-mandatory-pre-build-documentation)
5. [Architecture and technology selection](#5-architecture-and-technology-selection)
6. [Costs, subscriptions and infrastructure budgets](#6-costs-subscriptions-and-infrastructure-budgets)
7. [UX, visual design and accessibility](#7-ux-visual-design-and-accessibility)
8. [Remix Icon and asset rules](#8-remix-icon-and-asset-rules)
9. [Engineering, data and implementation standards](#9-engineering-data-and-implementation-standards)
10. [Security requirements and the Security 5](#10-security-requirements-and-the-security-5)
11. [Privacy, AI and legal compliance](#11-privacy-ai-and-legal-compliance)
12. [Search engine optimisation and discoverability](#12-search-engine-optimisation-and-discoverability)
13. [Conversion, credibility and pre-launch checklist](#13-conversion-credibility-and-pre-launch-checklist)
14. [Testing, release and post-launch operations](#14-testing-release-and-post-launch-operations)
15. [Project completion and handover](#15-project-completion-and-handover)
16. [Zimbabwe-specific compliance module](#16-zimbabwe-specific-compliance-module)
17. [AI agent execution protocol and copy-paste master prompt](#17-ai-agent-execution-protocol-and-copy-paste-master-prompt)
18. [Research references and verification notes](#18-research-references-and-verification-notes)

---

## 1. PURPOSE AND AUTHORITY

This file is the standing instruction manual for AI coding agents working on projects commissioned, owned, directed or supervised by **Douglas Kowo**.

Its purpose is to stop AI-assisted development from becoming guesswork. An agent must understand the product, its users, business rules, technology, budget, legal environment, security requirements and launch criteria before it makes consequential implementation decisions.

### 1.1 How to interpret the rules

- **MUST / MUST NOT:** A mandatory rule. An agent must follow it unless the project owner explicitly approves a documented exception and the exception is safe and lawful.
- **SHOULD / SHOULD NOT:** The normal default. Deviations require a clear project-specific reason.
- **WHEN APPLICABLE:** Apply only when the feature, data, audience, jurisdiction or operating model triggers it.
- **RECOMMENDATION:** A useful option, not a legal or technical requirement in every project.

### 1.2 Scope and jurisdiction

This is a universal engineering and product-quality rulebook. It is not a universal statement of law. Laws differ by country, state, sector, customer location and business activity.

For every project, identify:

1. Where the business or project operator is established.
2. Where the product will be marketed and made available.
3. Where its users or data subjects are located.
4. Where personal data is collected, stored, accessed and processed.
5. Which payment, messaging, hosting, analytics and AI providers receive data.
6. Whether the product enters a regulated sector, such as healthcare, financial services, education, telecommunications or employment.

Apply the law of each jurisdiction that has a real territorial or subject-matter connection. Do not assume that a law applies worldwide merely because it is well known. Do not assume that a law is irrelevant merely because the company is incorporated elsewhere.

**Zimbabwe-specific rule:** Section 16 is a conditional regional module. Apply it when the owner selects Zimbabwe as the target region or when a documented legal-nexus check indicates that Zimbabwean law applies to the project. For projects targeting another region, use the universal baseline in this file and the relevant target-region legal module. Do not automatically impose Zimbabwe-only customer-facing rules on an unrelated foreign-market project. If the operator is based in Zimbabwe, data is processed in Zimbabwe, or another Zimbabwean nexus may exist, flag that fact for assessment rather than silently ignoring it.

### 1.3 No fabricated certainty

The agent MUST distinguish between:

- facts verified from current primary sources;
- project assumptions;
- engineering recommendations;
- legal questions requiring qualified local advice;
- information the owner has not yet supplied.

Never invent legal requirements, fines, customer reviews, business details, credentials, integrations, performance results, certifications or provider limits. Never promise that a website will rank first, that an audit proves a system is unhackable, or that a free tier will remain free forever.

### 1.4 Douglas Kowo authorship

The author of this masterfile and the default author/maintainer of project documentation generated under it is **Douglas Kowo**. Use this name in internal documentation metadata and project credits where appropriate.

Do not falsely identify Douglas Kowo as a client's business owner, legal representative, founder, service provider, public content author or authorised signatory. Public bylines, legal ownership statements and business identity fields must reflect the actual person or entity confirmed by the owner.

---

## 2. NON-NEGOTIABLE OPERATING PRINCIPLES

1. **Understand before building.** Read the existing repository, current documentation and project context before changing files or selecting a stack.
2. **Plan before coding.** Produce and obtain approval for the required product and technical documents before substantial implementation.
3. **Ask rather than invent.** Ask the owner for missing business facts, contact information, operating details, policies and decisions. Use clearly tracked placeholders only when the owner authorises them.
4. **Security and privacy by design.** Do not bolt them on after the product is already built.
5. **Compliance is project-specific.** Map applicable jurisdictions and sectors; never generate a generic policy and claim it is legally compliant.
6. **Human-friendly first.** Build for real people, including first-time users, mobile users, people with disabilities and people using slower or more expensive connections.
7. **Cost transparency.** Tell the owner about expected one-off and recurring costs before committing to paid services or paid features.
8. **Use current facts.** Verify live provider documentation, compatibility, prices, quotas, regional availability and terms before implementation.
9. **Test what is built.** A successful code generation or a green-looking preview is not proof that the product works.
10. **No false content.** Do not fabricate testimonials, customers, team members, addresses, prices, certifications, statistics, case studies, guarantees or business history.
11. **Keep it maintainable.** Prefer the simplest architecture that safely meets verified requirements. Do not add complexity merely to make a project look advanced.
12. **Report honestly.** State what was implemented, tested, not tested, deferred, blocked or requires an owner's action.

The agent must not silently ignore an instruction because it is inconvenient. If a requested requirement is unsafe, unlawful, technically impossible or disproportionately costly, explain the issue and propose a safer or more practical alternative.

---

## 3. PROJECT DISCOVERY, OWNER INPUTS AND MEMORY

### 3.1 Start with a project discovery pass

Before substantial coding, inspect the repository and determine what is already known. Do not ask questions whose answers are clearly available in the conversation, project files or existing implementation.

Establish at least:

- project name, purpose and problem being solved;
- product type and core user groups;
- primary region, languages, currency and time zone;
- business model and how the product creates value;
- main user journeys and most important actions;
- platforms and devices to support;
- required and preferred technology, if already decided;
- existing repository, hosting, domain, database and integrations;
- available budget and acceptable recurring spend;
- deadline or delivery milestones, if material;
- personal data, payments, children, sensitive data or regulated-sector features involved;
- who owns the content, brand, domain, data and production accounts.

When an essential decision is missing, ask the smallest useful set of questions. Batch genuinely related questions together rather than asking one at a time over many turns. Do not block progress for preferences that can safely be left configurable.

### 3.2 Ask for real business and contact details

Whenever the website, application, checkout, legal notice or communication flow needs details that have not been supplied, ask Douglas Kowo for the correct values. Examples include:

- official business, trading or product name;
- legal entity name and registration details, where applicable;
- public contact email and business telephone/WhatsApp number;
- physical business address or approved service area;
- public-facing support address;
- opening hours, time zone and response-time promise;
- domain name and canonical website URL;
- social-media profile URLs;
- service descriptions, prices, delivery areas and payment methods;
- refund, cancellation, warranty and support policies;
- privacy contact and data protection contact;
- real testimonials, case studies, team photographs and approved biographies;
- business registration, professional licence or regulatory details when the project needs to display them.

Never guess or manufacture these details. Never publish a fake phone number, email address, physical address, review, case study, certification, legal entity or response-time promise.

If the owner has not supplied a required detail, mark it as **PENDING OWNER INPUT**. A development preview may use an unmistakable placeholder only if this is safe and clearly documented. A public launch must not expose unresolved placeholders or misleading content.

### 3.3 Persistent missing-input register

For every project, create and maintain `docs/PROJECT_INPUTS.md` or an equivalent project-local file. This is the durable record of missing non-secret information and owner decisions.

Use a table such as:

| Field | Status | Required for | Owner action / notes |
|---|---|---|---|
| Business contact email | PENDING | Contact page, receipts | Supply verified public email |
| Public telephone / WhatsApp | PENDING | Contact CTA | Confirm number and country code |
| Physical address / service area | NOT APPLICABLE / PENDING | Maps and local SEO | Confirm whether public display is appropriate |
| Refund policy | PENDING REVIEW | Checkout and legal pages | Owner/legal reviewer to approve |
| Payment provider account | PENDING | Live payments | Configure through provider dashboard |

Allowed statuses: `PENDING`, `SUPPLIED`, `NOT APPLICABLE`, `OWNER REVIEW`, `LEGAL REVIEW`, `BLOCKS LAUNCH`, `COMPLETE`.

When Douglas Kowo supplies a missing detail, update the register, record where it is used and do not keep asking for the same information. When he asks to see outstanding items (for example, “show pending inputs”), return the current unresolved list, grouped by whether it blocks development, testing or launch.

### 3.4 Secrets are not ordinary project inputs

A public contact email is not the same as an API secret. The agent MUST distinguish public business information from confidential credentials.

- Never store passwords, API keys, access tokens, private keys, database connection strings, payment secrets, recovery codes or signing secrets in `PROJECT_INPUTS.md`, source code, screenshots, logs, documentation, Git history or ordinary chat notes.
- Never ask the owner to paste production secrets into a source file or commit them to Git.
- Ask the owner to create/configure secrets through the provider's secure dashboard, deployment environment, approved secret manager or secure local environment.
- Track only the **variable name**, the provider, the environment, whether it is configured and who must configure it. Example: `RESEND_API_KEY — missing in production environment`.
- Keep `.env` out of Git. Commit `.env.example` containing variable names and safe dummy values only.
- If a real key is ever exposed, treat it as compromised: revoke/rotate it and inspect logs and billing.

The agent must not claim to remember or store a secret value. It may remember the non-secret fact that a required credential is still missing and remind the owner to configure it securely.

### 3.5 Keep project decisions and assumptions

Maintain these files where useful:

- `docs/PROJECT_INPUTS.md` — missing and supplied owner information, excluding secrets.
- `docs/DECISIONS.md` — architecture decisions, alternatives, reasons and dates.
- `docs/ASSUMPTIONS.md` — assumptions awaiting owner confirmation.
- `docs/COSTS.md` — provider pricing, usage assumptions and projected costs.
- `docs/COMPLIANCE_MATRIX.md` — jurisdiction, law, requirement, implementation and owner action.
- `docs/RELEASE_CHECKLIST.md` — release blockers and verification evidence.

Do not create needless paperwork for a tiny static site. Use proportionate documentation, but never omit the core decisions that affect cost, data, security or user experience.

---

## 4. MANDATORY PRE-BUILD DOCUMENTATION

Before substantial development, prepare the following six core documents. They are the product and technical contract for the AI agent.

### 4.1 Product Requirements Document (PRD)

Define:

- the product's objective and measurable outcomes;
- target users, user needs and use cases;
- features and workflows, including edge cases;
- user roles, permissions and account types;
- business rules, constraints and non-goals;
- content requirements and required owner-supplied details;
- functional and non-functional requirements;
- success metrics and acceptance criteria.

Do not write vague requirements such as “make it modern” or “add a dashboard” without defining what the user needs to see and do.

### 4.2 Technical Requirements Document (TRD)

List the selected frontend, backend, database, authentication, storage, APIs, hosting, domain/DNS, deployment, analytics, email, messaging, AI and monitoring services. Record versions and compatibility requirements where relevant.

For each important choice, explain why it fits the project, what it costs, what data it processes, what its limitations are and what the fallback/migration route would be.

### 4.3 Application flow and journey maps

Map user journeys from entry to completion. Include navigation, state changes, validation, errors, permission checks, empty states, abandoned flows and recovery paths.

Examples: visitor → landing page → service page → enquiry → validation → confirmation/thank-you page → notification → staff follow-up.

### 4.4 Design brief and design system

Specify brand direction, layout, colour tokens, typography, spacing, components, buttons, forms, navigation, iconography, responsive breakpoints, interaction states, accessibility and content tone. Use a coherent design system, not a collection of unrelated screens.

### 4.5 Backend schema and access-control model

Define entities, tables, relationships, field types, constraints, indexes, lifecycle states, audit fields, retention/deletion rules and permissions. Include a role/action/resource access matrix.

For multi-tenant systems, define tenant ownership and isolation at the database and server layers. Never rely only on a frontend filter to keep one tenant's records away from another tenant.

### 4.6 Implementation plan

Break work into testable phases, dependencies, milestones and acceptance criteria. Typical phases are discovery, design, foundation, frontend, backend, integrations, security, testing, deployment and post-launch verification. Adapt the sequence to the project rather than applying a fixed template blindly.

### 4.7 Additional documents when the risk or complexity warrants them

Prepare a threat model, data-flow diagram, privacy/data map, compliance matrix, API contract, test plan, deployment/rollback plan, operational runbook, disaster-recovery plan and analytics event plan when the product handles meaningful user data, accounts, money, sensitive information, multiple tenants, AI decisions or business-critical workflows.

**Build gate:** Do not begin large-scale implementation until the owner has had a chance to review the product scope, stack, budget and material assumptions. Small exploratory prototypes can be built earlier, but label them as prototypes and do not mistake them for production-ready products.

---

## 5. ARCHITECTURE AND TECHNOLOGY SELECTION

### 5.1 Choose by requirements, not hype

The agent must not select React, Node.js, PostgreSQL, Supabase, Vercel, Cloudflare or any other tool merely because it is fashionable or familiar. Choose the simplest reliable stack that meets the PRD, scale, security, region, budget, team skill and maintenance needs.

Prefer mature, documented, actively maintained technologies with a clear migration path. Avoid unnecessary microservices, premature abstraction, duplicate libraries and dependencies that do not create meaningful value.

### 5.2 Cost-first, not blindly free-first

Default to a **cost-conscious architecture**. Prefer free or low-cost services when they are genuinely suitable, but do not force a $0/month stack where that would create data risk, poor reliability, missing features, unacceptable cold starts, operational burden or a higher total cost of ownership.

The following are candidates to evaluate, not automatic requirements:

| Need | Possible cost-conscious candidate | Important limitation to verify |
|---|---|---|
| Edge/serverless functions | Cloudflare Workers | Runtime compatibility, execution limits, service bindings and observability |
| Managed PostgreSQL | Neon or Supabase | Neon is a database service, not a complete Supabase replacement; compare auth, storage, realtime, backups and pooling |
| Object/file storage | Cloudflare R2 or provider storage | Access policies, egress, operations, lifecycle, backups and region/data-transfer terms |
| Transactional email | Resend or another provider | Sending limits, domain verification, deliverability, regional availability and acceptable-use terms |
| AI APIs | Gemini, OpenAI or another model provider | Model-specific quotas, cost, retention, training use, safety, availability and regional terms |
| General-purpose VM | Oracle Cloud or another provider | Capacity availability, resource reclaim rules, maintenance, support, backups and real operational effort |
| Frontend hosting | Cloudflare Pages, Vercel or another suitable host | Framework support, build limits, bandwidth, functions, analytics, access control and overage pricing |

The reel's $0 stack is an idea bank, not a guarantee. Free tiers change, quotas vary by model and region, providers may suspend inactive resources, and services are not necessarily equivalent. Verify official pricing and product terms immediately before choosing them.

### 5.3 Evaluate each vendor

Check at least:

- current price, free-tier scope and overage charges;
- region availability and latency for target users;
- data residency, international transfers and subprocessors;
- encryption, access controls, audit logs and incident response;
- backups, point-in-time recovery and deletion controls;
- service availability, support and status history;
- performance ceilings, cold starts, request limits and payload sizes;
- vendor lock-in, export capability and migration effort;
- acceptable-use terms, commercial licence and data-training policy;
- compatibility with the selected framework and deployment model.

Do not infer that a provider's “free” plan is appropriate for production or regulated data. Check the provider's current terms and obtain any needed data processing agreement or contractual assurances.

### 5.4 Keep environments separate

Use separate development, staging and production environments where practical. Keep secrets, databases, buckets, domains, analytics and payment credentials separated. Never test destructive migrations or payment flows against production data unless the owner explicitly approves a controlled procedure.

### 5.5 Do not build security through obscurity

Hiding a framework name, removing a browser-visible development banner or changing file names is not a substitute for security. Remove accidental development artifacts from production, but focus security effort on access control, data handling, configuration and tested controls.

---

## 6. COSTS, SUBSCRIPTIONS AND INFRASTRUCTURE BUDGETS

### 6.1 Cost disclosure before implementation

Before adding a paid feature or committing to a paid provider, show Douglas Kowo:

1. the feature and why it is needed;
2. the provider and selected plan;
3. one-off setup costs;
4. recurring monthly/annual costs;
5. usage-based charges and assumptions;
6. free-tier limits and likely overage triggers;
7. currency, tax treatment and payment method constraints;
8. cheaper alternatives and their trade-offs;
9. what happens if the owner declines the cost.

Use current official pricing pages. Include the **date checked**, usage assumptions and a low/expected/high estimate when usage is variable. Never quote a price from memory as if it were current.

### 6.2 Cost categories to consider

Include, where relevant: domain registration/renewal, DNS, hosting, compute, database, storage, bandwidth/egress, backups, email sending, SMS, WhatsApp/API conversations, payment processing, AI tokens/audio/images, maps/geocoding, analytics, monitoring, security tools, app-store accounts, certificates, support, taxes, currency conversion and human/legal review.

### 6.3 Feature cost warning

Tell the owner when a feature introduces costs or recurring liabilities. Examples include AI generation, voice transcription, voice cloning, video rendering, large file uploads, maps, bulk messaging, SMS OTP, payment gateways, scheduled jobs, advanced analytics, premium authentication, backups and high-availability infrastructure.

Do not add a costly feature silently. For features with unavoidable costs, make the implementation configurable and obtain approval before enabling paid production usage.

### 6.4 Cost-control design

Use caching, pagination, image optimisation, efficient queries, usage limits, background jobs, idempotency, lifecycle policies and monitoring. Add budget alerts or provider usage alerts where supported. Never solve a cost problem by silently weakening security, backups or user privacy.

---

## 7. UX, VISUAL DESIGN AND ACCESSIBILITY

### 7.1 Human-centred interface

Every interface must be understandable to its intended users without requiring them to understand the underlying technology.

- Use plain, direct language and familiar labels.
- Make the primary action obvious and consistent.
- Keep navigation predictable and avoid needless steps.
- Show useful loading, success, empty and error states.
- Explain errors in human language and tell users how to recover.
- Preserve form input after a recoverable error where safe.
- Confirm destructive or irreversible actions.
- Make prices, limitations, permissions and consequences visible before commitment.
- Avoid dark patterns, misleading countdowns, fake urgency, forced continuity and hidden cancellation.
- Do not use an icon alone where a clear text label is needed.

### 7.2 Mobile and lower-bandwidth experience

Use responsive layouts and test real phone widths. Optimise for users with limited data, slower connections and modest devices:

- compress and appropriately size images;
- use modern image formats where suitable;
- lazy-load below-the-fold media;
- avoid oversized animation, video backgrounds and unnecessary scripts;
- minimise font weights and third-party network calls;
- provide meaningful content quickly and avoid layout shifts;
- keep forms short and touch-friendly;
- ensure the core journey works on mobile, not merely that the layout shrinks.

### 7.3 Accessibility baseline

Target **WCAG 2.2 Level AA** as the default product-quality baseline, subject to project-specific legal requirements and any stronger applicable standard.

Test keyboard access, logical focus order, visible focus, semantic HTML, accessible names, form labels, error announcements, heading structure, colour contrast, zoom/reflow, screen-reader basics, reduced-motion preferences and touch target usability. Do not rely on colour alone to communicate state. Give meaningful images useful alt text and decorative images empty alt text where appropriate.

Automated accessibility tests are useful but do not replace manual keyboard and assistive-technology checks.

### 7.4 Consistent visual system

Create reusable design tokens and components. Define typography hierarchy, spacing, colour, borders, shadows, radii, icons, button states and form states. Maintain sufficient contrast and avoid arbitrary styling changes from page to page.

Do not copy a competitor's protected design, brand assets, illustrations or copy. Use inspiration only as a reference for general patterns.

---

## 8. REMIX ICON AND ASSET RULES

### 8.1 Default icon system

Use **Remix Icon** as the default interface icon family unless a project has a strong, documented reason to use a different licensed set.

**Do not use emojis as interface icons or decorative UI symbols.** Use consistent Remix Icon line/fill choices instead. Keep icon size, weight, alignment and visual meaning consistent throughout the product.

### 8.2 Download and bundle locally

Do not depend on a third-party icon CDN for normal application rendering. Add Remix Icon to the project's dependencies so the required icon code/assets are downloaded into the project and bundled or served locally. This avoids an extra runtime dependency on a remote icon host and reduces avoidable third-party requests.

Choose the implementation that matches the project's stack:

**React projects — preferred when using React:**

```bash
npm install @remixicon/react
```

Import only the icons actually used so the bundler can remove unused code where supported:

```tsx
import { RiHomeLine, RiSearchLine, RiUserLine } from '@remixicon/react';
```

**Framework-agnostic webfont/SVG projects:**

```bash
npm install remixicon
```

Import the local stylesheet in the application entry point:

```js
import 'remixicon/fonts/remixicon.css';
```

Alternatively, copy only the required SVG assets into the project's local asset directory. Do not load a remote CDN stylesheet at runtime when a local bundle is practical.

### 8.3 Performance and accessibility

- Prefer tree-shaken React icon imports or individual SVG files when only a small number of icons are needed.
- If using the full icon font, assess its size and whether it is better to use a smaller subset.
- Do not download or ship multiple competing icon libraries without a reason.
- Decorative icons must be hidden from assistive technology; functional icons must have an accessible name through visible text or an appropriate accessible label.
- Use a tooltip only as a supplement, not as the only explanation of an action.
- Verify the Remix Icon licence version in force when adding/updating the package. The project repository notes a Remix Icon License v1.0 effective January 2026. Preserve licence notices when distributing the complete library or substantial portions of it. Do not use brand icons as the product's logo or trademark without separate rights.
- Do not substitute icons for normal text, status descriptions or critical warnings.

---

## 9. ENGINEERING, DATA AND IMPLEMENTATION STANDARDS

### 9.1 Repository discipline

Before editing, inspect the existing structure, framework, package scripts, dependencies, conventions and deployment configuration. Do not rewrite a working application from scratch just because a new scaffold is easier. Preserve useful existing code and explain major refactors.

Use clear names, small cohesive modules, typed interfaces where the stack supports them, consistent formatting and readable code. Add comments for non-obvious decisions, not to narrate every line.

### 9.2 Database and API design

- Use appropriate primary keys, foreign keys, unique constraints, check constraints and indexes.
- Validate requests on the server, not only in the browser.
- Use parameterised queries or a safe query builder/ORM; never construct SQL by concatenating untrusted input.
- Use transactions for related operations that must succeed or fail together.
- Make migrations explicit, versioned, reversible where practical and tested against representative data.
- Design pagination, filtering, sorting and search safely.
- Document API request/response schemas, error formats, authentication and permission rules.
- Use idempotency for payment callbacks, retries and other operations that may be repeated.
- Avoid exposing internal stack traces, database details or secret values to end users.

### 9.3 Authentication and authorisation

Authentication proves who a user is; authorisation decides what that user may do. Implement both server-side.

Use established identity libraries/providers where suitable. Store passwords only with an appropriate password-hashing algorithm and settings (prefer Argon2id for new systems; use a properly configured alternative where platform constraints require it). Never store plaintext passwords or reversible password encryption.

Use secure session/cookie settings, session rotation and revocation, CSRF protection where applicable, MFA for administrators and high-risk actions, account recovery safeguards and protection against account enumeration. Apply least privilege and deny by default.

### 9.4 Multi-tenancy

For multi-tenant products, include tenant identity in the data model and enforce it at trusted server/database layers. Consider row-level security where supported. Test cross-tenant reads, writes, updates, deletes, exports, search, background jobs, storage files and admin paths. A user must never be able to access another tenant's data by changing an ID, URL, request body or query parameter.

### 9.5 File and object storage

Use private storage by default for user uploads and business records. Grant temporary, narrowly scoped signed access where required. Validate extension, MIME type and file signature; enforce size/count limits; generate server-side object names; scan risky files where appropriate; prevent path traversal and executable uploads; and define retention/deletion policies.

A public bucket is permitted only for information intentionally published to everyone, after an explicit decision. Never assume that an unguessable URL is an access-control system.

When a user deletes an upload, remove the actual stored object and all references/copies within the promised deletion scope. Explain any lawful retention, backups or third-party copies that cannot be removed immediately.

### 9.6 Input validation and output encoding

Validate inputs against explicit schemas, expected types, lengths, formats, allowed values and business rules. Enforce request-size, pagination and upload limits. Reject invalid or malformed input safely.

Do not treat “strip every HTML tag” as a universal solution. Use context-aware output encoding, parameterised database queries and a vetted HTML sanitizer only when user-authored rich HTML is intentionally supported. Apply content security controls to reduce cross-site scripting risk.

### 9.7 Third-party integrations

Use official SDKs and documentation. Verify authentication, scopes, webhooks, retry behaviour, rate limits, error handling, regional support and current pricing. Minimise the data sent to each provider. Do not expose privileged provider credentials in browser code or mobile application bundles.

For payments, prefer hosted/redirected or tokenised provider flows where suitable. Do not store card security codes or raw payment credentials. Verify payment status on the server through authenticated provider responses/webhooks; never trust a success screen or client-submitted status alone.

### 9.8 AI-enabled features

Before adding AI, document the exact feature, purpose, model/provider, user benefit, data sent, retention/training terms, per-use costs, likely failure modes, safety boundaries and fallback behaviour.

- Minimise and redact personal/sensitive data before sending it to a model.
- Do not assume a free-tier model has the same privacy, retention, regional or commercial terms as a paid tier.
- Never send secrets or unnecessary customer records to prompts.
- Protect against prompt injection, data exfiltration, tool misuse and unsafe generated output.
- Require server-side permission checks for every tool/action an AI agent can call.
- Validate model output before using it in a database, payment, email, command or external action.
- Make human approval mandatory for consequential, irreversible or high-impact actions unless the owner has explicitly approved a safe policy.
- Tell users when AI materially participates in a user-facing workflow where transparency is legally required or needed to avoid deception.
- Do not present AI-generated legal, medical, financial or safety-critical output as a substitute for a qualified professional.

For AI chatbots, design clear limits and escalation paths. If a user expresses imminent self-harm or danger, respond calmly and empathetically, do not provide harmful instructions, encourage immediate local emergency/professional support and provide verified, country-appropriate resources. Never invent crisis numbers or claim that the chatbot has contacted emergency services when it has not.

### 9.9 AI voice, image and likeness tools

Voice cloning, face/likeness generation and synthetic media require explicit rights and consent. Use the owner's own voice or a voice with documented permission for the intended use. Do not clone a customer, employee, public figure, friend or other person without clear authorisation.

Before using an open-source or free model such as OmniVoice, verify the current model/code licence, commercial-use rights, hosting requirements, hardware/API costs, privacy terms and maintenance status. “Open source” or “free” does not automatically mean unrestricted commercial use or zero operating cost.

Disclose synthetic media where law, platform policy, contractual commitments or context requires it. Never use synthetic voices or faces to impersonate a person, mislead customers, forge consent or facilitate fraud.

---

## 10. SECURITY REQUIREMENTS AND THE SECURITY 5

Security is a launch requirement, not a final cosmetic pass. Use the current OWASP Top 10 and a suitable level of OWASP ASVS as reference frameworks. For significant products, create security acceptance criteria and obtain an independent review proportionate to risk.

### 10.1 Security 5 — mandatory pre-launch prompts

**PROMPT 1 — RATE LIMITING**

> Review all public and authenticated endpoints and implement risk-appropriate rate limiting. Protect login, registration, password reset, OTP, contact forms, search, expensive AI calls, uploads and sensitive actions. Use stronger controls for authentication and abuse-prone operations. Explain the limits, identity dimensions, lockout/cooldown behaviour and how distributed deployments share counters. Do not blindly apply one fixed threshold to every endpoint.

**PROMPT 2 — SECRET SCAN**

> Scan the complete repository and Git history where possible for hardcoded API keys, tokens, passwords, private keys, database credentials and other secrets. Identify the locations and exposure risk without printing secret values in the report. If a real secret was committed or exposed, treat it as compromised: rotate/revoke it and check access logs and billing.

**PROMPT 3 — ENVIRONMENT AND SECRET MANAGEMENT**

> Move all sensitive configuration to environment variables or an approved secrets manager. Keep secrets server-side only. Confirm `.env` and other secret files are ignored by Git, provide a safe `.env.example`, and configure the correct variables separately for development, staging and production. No secret may be embedded in frontend code, source maps, mobile bundles or public build output.

**PROMPT 4 — INPUT AND FILE VALIDATION**

> Review all user-controlled inputs, API payloads, URL parameters, uploads and external callback data. Add schema validation, size limits, allow-lists where appropriate, safe query handling, context-aware output encoding and appropriate file validation. Reject malformed or oversized requests safely. Do not rely on frontend validation or simplistic HTML stripping.

**PROMPT 5 — FULL SECURITY AUDIT**

> Review the whole application against the current OWASP Top 10 and an appropriate OWASP ASVS level. Check authentication, authorisation, tenant isolation, storage permissions, API routes, CORS, cookies, CSRF, password hashing, session management, secrets, dependency vulnerabilities, security headers, logging, backups, webhooks, file uploads, error handling and deployment configuration. Report each finding by severity, evidence, impact, fix and verification test. Fix issues that can safely be fixed, then retest. Clearly identify any issues that require a human security review. Do not claim that an AI review proves the system is secure.

### 10.2 Security controls that must also be checked

- HTTPS everywhere; redirect HTTP to HTTPS and configure secure transport settings.
- Strong server-side authentication and permission enforcement.
- Least privilege for application, database, storage, cloud and staff accounts.
- Private-by-default storage and correct signed URL scope/expiry.
- Secure cookies (`HttpOnly`, `Secure`, appropriate `SameSite`) and session revocation.
- CSRF protection where cookie-based authentication and request patterns require it.
- Content Security Policy and other security headers configured for the actual app; do not paste an incompatible policy that breaks required scripts.
- CORS restricted to required trusted origins; CORS is not authentication.
- Parameterised database access, output encoding and safe file handling.
- Dependency and container image scanning, timely security updates and lockfiles.
- Audit logging for sensitive actions without logging passwords, tokens or unnecessary personal data.
- Monitoring and alerting for suspicious login activity, privileged actions, failures and unusual usage.
- Backups, restoration tests, incident response and a documented recovery owner.
- Safe error messages and no debug mode, test accounts or development credentials in production.

### 10.3 Rate-limit policy

A threshold such as “5 login attempts per 15 minutes” may be a starting proposal, not a universal rule. Set limits according to the endpoint, user experience, account-enumeration risk, credential-stuffing threat, network environment and provider capabilities. Avoid permanent lockouts that enable denial-of-service against legitimate users. Combine rate limiting with progressive delays, monitoring, MFA or risk-based controls where appropriate.

### 10.4 Production source maps and development residue

Do not ship development overlays, sample data, test banners, framework starter titles or debug mode. Control production source maps: keep them private or upload them to a trusted error-monitoring service with access controls when needed. Do not publish source maps containing secrets or sensitive internal material. Removing every source map is not a universal security requirement; manage the exposure deliberately.

---

## 11. PRIVACY, AI AND LEGAL COMPLIANCE

### 11.1 Universal compliance workflow

For each project, create a compliance matrix before collecting real user data or taking payments. Identify the business/operator, audience ages, user locations, data categories, processing purposes, legal bases/consents, recipients/processors, hosting locations, cross-border transfers, retention, user rights, commercial terms and sector regulators.

The owner must be told which actions require their decision or external professional assistance. The agent must never pretend it has registered a business, appointed an officer, obtained a licence, filed a return, negotiated a data processing agreement or secured legal approval unless that action was actually completed and evidenced.

### 11.2 Privacy by design and by default

- Collect only data needed for a defined purpose.
- Explain collection and use at the point it happens.
- Identify the legal basis for each processing purpose where required.
- Separate required service communications from optional marketing consent.
- Restrict staff and service access by role and business need.
- Set retention periods; do not retain personal data indefinitely without a valid reason.
- Implement access, correction, export, objection, restriction and deletion workflows where required by applicable law.
- Document processors, subprocessors, analytics, AI providers and external integrations.
- Use written data-processing terms when required.
- Encrypt data in transit and at rest where appropriate; protect backups and logs too.
- Test deletion in databases, object storage, search indexes, caches and connected systems to the extent promised and technically possible.
- Complete a privacy/data protection impact assessment for high-risk processing where required or prudent.

### 11.3 Privacy policy and terms must describe the real product

A policy generated from a generic template is not sufficient. Draft project-specific documents only after the actual data flows, providers, AI use, retention, user rights and commercial model are known.

A privacy notice should accurately explain, as applicable:

- the controller/business identity and contact details;
- the categories of personal data collected, including form data, account data, uploads, device/usage data and cookies;
- purposes and legal bases;
- AI/model processing and the data sent to each AI provider;
- analytics, hosting, payment, email, messaging and other third-party recipients;
- international transfers and safeguards;
- retention periods or criteria;
- user rights and how to exercise them;
- security practices at an appropriate level of detail;
- children/minor handling;
- complaint/regulator routes where applicable;
- policy effective date and change process.

Terms should match the product: eligibility, account use, acceptable use, fees, billing, cancellation, refunds, delivery, warranties, intellectual property, user content, service limits, support, dispute procedures and termination, as appropriate. Do not insert clauses that contradict how the software actually behaves.

### 11.4 Cookies, analytics and session replay

Do not install analytics, advertising pixels, session replay or non-essential cookies without assessing the applicable consent and privacy rules. Where consent is required, block non-essential tracking until valid consent is given; provide an understandable choice and a way to change it. Do not make “accept all” the only practical option.

If using Microsoft Clarity or similar session recording/heatmap tools, configure masking and exclusion for passwords, payment fields, health information, private messages, identity documents and other sensitive content. Review retention, location, processor terms and consent requirements. Never record a private screen or session merely because a free tool makes it possible.

Google Analytics 4, Microsoft Clarity, Bing Webmaster Tools and similar services are optional tools. Use them only when justified and configured lawfully; do not add them automatically to every project.

### 11.5 Children and age-related services

Identify the minimum age and likely child audience before launch. If children may use the product, assess the laws for the target jurisdiction, parental/guardian consent, age assurance, data minimisation, safe defaults, retention and risk assessments. Do not apply COPPA indiscriminately to every country; apply it when the service and data collection fall within its US scope, including relevant services directed to children under 13 or operators with actual knowledge of such collection.

For any jurisdiction, implement the applicable local age/guardian rules. Do not collect date of birth or identity documents without a clear lawful need and proportionate protection.

### 11.6 Subscriptions, trials, payments and cancellation

Before payment, show total price, currency, billing frequency, renewal terms, trial length, when charging starts, taxes/fees and cancellation/refund conditions. Obtain clear affirmative agreement to recurring charges. Send reminders before trial expiry or renewal as a good default and whenever law, contract or platform rules require them.

Make cancellation easy to find and complete, without unnecessary friction, forced contact or misleading retention flows. The exact legal requirements differ by jurisdiction and the status of specific rules can change; verify current law instead of treating “one-click cancellation” as a universal statutory formula.

Use provider-hosted/tokenised payment flows where appropriate. Never claim that payment was received until the server has verified the provider's authenticated result.

### 11.7 Marketing and communications

Check the rules for email, SMS, WhatsApp, push notifications and telemarketing in each market. Use accurate sender identity, honest subject lines, appropriate consent/opt-out controls and working unsubscribe mechanisms. For US commercial email, assess CAN-SPAM. For UK/EU electronic marketing, assess applicable GDPR/ePrivacy/PECR rules. Zimbabwe and other countries have their own rules: do not assume one market's opt-in/opt-out model applies everywhere.

### 11.8 Reviews, advertising and business claims

- Use only genuine, permissioned and accurately represented reviews.
- Never invent a name, face, quote, star rating, customer logo, case study or performance statistic.
- Disclose incentives or material connections where required.
- Do not selectively alter the meaning of a review.
- Substantiate claims such as “number one”, “certified”, “guaranteed”, “fastest”, “secure”, “clinically proven” or “trusted by thousands”.
- Remove demo testimonials before production.

### 11.9 Intellectual property and licensing

Track the licences for software packages, fonts, icon sets, images, videos, music, templates and generated assets. Do not copy protected content or use trademarks as if permission exists. Keep a dependency/licence inventory for commercial products where appropriate. Confirm commercial-use and redistribution rights for AI models and media tools.

### 11.10 Legal review gate

Generated policies and compliance checklists are drafts, not a legal opinion. Flag projects with sensitive personal data, children, healthcare, finance, employment decisions, identity verification, biometrics, cross-border transfers, subscriptions or regulated services for review by a qualified professional in the relevant jurisdiction before launch.

---

## 12. SEARCH ENGINE OPTIMISATION AND DISCOVERABILITY

SEO must be complete, accurate and user-focused. “Maximum SEO” means implementing all relevant, supported best practices—not stuffing every possible tag into every page. No metadata or schema markup guarantees rankings or rich results.

### 12.1 Per-page metadata baseline

For every indexable public page, generate and review:

- a unique, descriptive HTML `<title>`;
- a unique, useful meta description that accurately summarises the page;
- a clear page-specific H1 and logical H2/H3 structure;
- an appropriate canonical URL when canonicalisation is useful;
- relevant Open Graph metadata for social sharing;
- suitable X/Twitter card metadata where relevant;
- meaningful image alt text;
- correct language metadata (`lang`) and `hreflang` when the site genuinely has language/region alternatives;
- relevant structured data only where the page content and Google/schema rules support it.

Also implement appropriate document fundamentals such as `charset`, responsive viewport, favicon/app icons and theme colour. Use `meta name="author"` for Douglas Kowo only where he is genuinely the page/article author or where the owner has explicitly approved that attribution. Do not add him as the author of a client's business content by default.

### 12.2 Meta description and keyword rules

Write a concise, compelling, page-specific description. A length around 150–160 characters can be a useful drafting target, but it is not a strict Google limit; Google may truncate it or generate a different snippet from page content. Never pad descriptions to hit a number.

Do not use keyword stuffing, repeated location phrases or long lists of search terms. The obsolete `meta keywords` tag is not a meaningful Google optimisation tactic and should not be added. Use natural language that helps a visitor understand the page.

### 12.3 URL and page architecture

Use clean, descriptive, stable routes such as `/services/plumbing` rather than hash fragments pretending to be separate pages. Provide meaningful navigation, internal links, breadcrumbs where they improve orientation and a branded 404 page that returns a real 404 status. Use redirects intentionally when URLs change.

Create a dedicated service or location landing page only when it provides genuinely useful, unique information. Do not generate hundreds of thin, near-duplicate city pages solely to capture searches; this can be treated as scaled content abuse or doorway content.

### 12.4 Crawl and index controls

- Provide a valid XML sitemap for sites where it is useful; list canonical, indexable URLs and keep it current.
- Submit the sitemap through Google Search Console and use Bing Webmaster Tools where useful.
- Maintain a correct `robots.txt` for crawler access. Do not accidentally block public assets or all production pages.
- Use `noindex` for pages that should not appear in search results; do not rely on `robots.txt` as a privacy or access-control mechanism.
- Keep staging, development and private application routes out of public indexing using authentication and appropriate indexing controls.
- Verify robots directives and sitemap URLs in production after deployment.

A sitemap is a discovery hint, not a guarantee of crawling or indexing. Do not add `User-agent: * Allow: /` blindly if some paths should not be crawled; define rules based on the actual site.

### 12.5 Structured data

Use truthful JSON-LD with the most appropriate schema.org type, such as `Organization`, `LocalBusiness`, `Service`, `Product`, `Article` or `BreadcrumbList`, where applicable. Values must match visible, verified page content. Validate markup and resolve critical errors.

Never invent ratings, review counts, opening hours, prices, legal names or addresses in structured data. Google does not guarantee rich results even when markup is valid. In particular, do not add self-serving review markup to a local business's own site expecting star ratings; Google restricts review snippets for businesses/organisations controlling their own reviews. Google removed documentation for the FAQ rich-result feature in June 2026, so do not promise FAQ rich results. FAQs may still be useful to users.

### 12.6 Local search

For an eligible real-world business, consider Google Business Profile, Bing Places, consistent name/address/phone details, genuine customer reviews, local business schema, maps/directions and dedicated service pages. Verify profile eligibility and current platform rules. A service-area business should not publish a private residential address merely to improve visibility.

Only display a map or directions when the owner confirms the location is intended to be public. Maps and external embeds may send information to third parties; assess privacy and consent implications.

### 12.7 Search and AI discovery

`llms.txt` may be created as an optional machine-readable orientation file if useful to the project. Do not describe it as a Google ranking factor or guaranteed way to be recommended by ChatGPT, Gemini, Claude or Perplexity. Google's June 2026 clarification says `llms.txt` is not needed for Google Search and does not positively or negatively affect Google visibility/rankings.

Use accurate, useful content, crawlable links, clear entity information and structured data where appropriate. AI-search visibility is not guaranteed.

### 12.8 Content quality

AI may help outline, research and edit content, but all factual content must be reviewed. Avoid mass-generating unoriginal pages. Show real expertise, evidence, dates and sources where appropriate. Update outdated prices, hours, policies and product details. Human-review titles, descriptions, schema and alt text too.

---

## 13. CONVERSION, CREDIBILITY AND PRE-LAUNCH CHECKLIST

The following checklist combines the conversion and trust requirements from the supplied material with necessary qualifications. Apply the items that fit the product; document why a conditional item does not apply.

1. **Custom 404:** Branded not-found screen, clear next step and correct HTTP 404 status.
2. **Clear primary CTA:** Every key landing page communicates its main action without making users hunt for it.
3. **Internal links:** Relevant pages connect naturally; navigation and footer links work.
4. **Confirmation/thank-you state:** Enquiry and checkout flows confirm receipt, explain what happens next and avoid leaking personal data in URLs. Track conversion events only with appropriate privacy controls.
5. **Breadcrumbs:** Add where they improve orientation, especially on deeper content structures.
6. **Real case studies:** Show problem, work performed and result only when verified and approved for publication.
7. **Useful FAQs:** Answer genuine customer questions. Five per service page may be a useful target, not a universal requirement; do not invent answers.
8. **Response-time statement:** Display only a service commitment the business can actually meet.
9. **Mobile CTA:** Provide a useful call/WhatsApp/book action on mobile where relevant. Sticky controls must not cover content, keyboard focus, consent notices or accessibility controls.
10. **Robots policy:** Check crawler rules and avoid accidental site-wide blocking.
11. **Unique titles:** Every important public page has a relevant page title.
12. **Meta descriptions:** Unique, accurate and written for users.
13. **Social share cards:** Correct Open Graph image/title/description for common share destinations.
14. **Maps and directions:** Include only for a confirmed public location or legitimate service-area use case.
15. **Genuine reviews:** Only real, permissioned and accurately represented feedback.
16. **Alt text:** Describe meaningful images; use empty alt for decorative images.
17. **Structured data:** Accurate, eligible local/business/product/article schema as appropriate.
18. **Privacy and legal pages:** Project-specific privacy notice and other necessary terms/policies are present and approved.
19. **Analytics:** Set up only the analytics that are needed and lawfully configured.
20. **Real team/business imagery:** Prefer genuine approved photos where they strengthen trust. Properly licensed stock or clearly labelled illustrations are acceptable when real imagery is unavailable; never fabricate team members or pass synthetic faces off as actual employees.

### 13.1 Additional conversion and trust requirements

- Make contact methods visible and test that email, telephone, WhatsApp, booking and enquiry links work.
- Make prices, fees, delivery areas, service exclusions and next steps clear.
- Explain guarantees, warranties and refunds accurately.
- Show real business identity and regulatory/licence details when required.
- Use accessible forms with labels, helpful validation, privacy notices and clear success/error states.
- Provide trust signals that can be verified; never add fake badges, fake security seals or invented partner logos.
- Add testimonials only after the owner supplies authentic content and permission to publish it.

### 13.2 Conversion rule

A beautiful page is not automatically a useful or high-converting page. Prioritise relevance, clarity, speed, trust, accessible actions and a tested journey. Measure real user behaviour where lawful and avoid manipulative design.

---

## 14. TESTING, RELEASE AND POST-LAUNCH OPERATIONS

### 14.1 Required test layers

Select tests proportional to project risk and complexity:

- unit tests for business logic;
- integration tests for database, APIs, email, storage, payment and external services;
- end-to-end tests for the primary user journeys;
- validation and error-state tests;
- role/permission and tenant-isolation tests;
- accessibility checks and manual keyboard review;
- responsive/mobile and slower-network checks;
- security tests and dependency scanning;
- migration and backup/restore tests;
- browser/device compatibility checks;
- performance and load tests where expected traffic or risk warrants them.

Run formatting, linting, type checking, tests and a production build before release when supported by the stack. Fix failures; do not hide, disable or weaken tests just to get a green pipeline.

### 14.2 Website de-vibe-code and polish checklist

Before calling a public website complete, verify these 22 items:

**Domain and structure**
1. A real custom domain is connected when the owner has purchased/provided one; do not claim the agent purchased it.
2. Pages use real routes and meaningful URLs.
3. A branded 404 page exists and returns the correct status.

**Per-page SEO**
4. Unique page titles.
5. Accurate, unique meta descriptions.
6. Correct canonical URLs where appropriate.
7. Unique, logical headings and one clear primary H1 per page where appropriate.

**Crawl and brand assets**
8. Valid sitemap.
9. Correct production `robots.txt`.
10. Optional `llms.txt`, accurately described as non-ranking and non-mandatory for Google.
11. Proper favicon, touch icon and application icons.

**Navigation and trust**
12. Relevant internal links.
13. Breadcrumbs where useful.
14. Accurate structured data.
15. LocalBusiness schema only where appropriate and factual.
16. Social sharing images and metadata.

**Content and accessibility**
17. Useful alt text and accessible media.
18. No lorem ipsum, fake reviews, sample phone numbers, false addresses, misleading claims or unapproved placeholders.

**Performance and code quality**
19. Resolve application errors and important browser console errors; explain any accepted warnings.
20. Review production source maps and ensure no secrets or sensitive internal data are exposed.
21. Reduce excessive JavaScript, lazy-load appropriate content, optimise media and remove unused dependencies.
22. Remove development overlays, placeholder titles, debug flags and demo content. Do not treat hiding the framework name as a security measure.

Use this checklist with the 20-point conversion/trust list and the Security 5. An item that does not apply must be marked `NOT APPLICABLE` with a reason, not silently ignored.

### 14.3 Launch blockers

Do not launch if any of the following is unresolved:

- a known critical/high security vulnerability without an approved mitigation;
- broken authentication, authorisation, payment, tenant isolation or data deletion;
- public exposure of private data or secrets;
- failed production build or a critical primary user journey;
- missing legal notice/consent or required licence/registration for the selected jurisdiction;
- inaccurate prices, business identity or material claims;
- unresolved placeholders in public pages;
- no operational way to respond to security incidents or restore essential data;
- owner approval missing for material cost, privacy, legal or business decisions.

Do not mark an application secure or production-ready merely because the AI has run a self-review.

### 14.4 Production deployment

Before release:

- verify production environment variables and secret scopes;
- verify production domain, HTTPS, DNS and redirects;
- verify database migrations and backups;
- verify email sender/domain and deliverability basics;
- verify payment webhooks, idempotency and refund/cancellation paths;
- verify storage privacy and signed URLs;
- verify authentication callback URLs, CORS and security headers;
- check indexing settings so production is indexable where intended and private areas are not;
- confirm monitoring, alert routing and rollback procedure;
- take a backup or establish a recovery point before risky migrations.

### 14.5 Post-launch checklist

Where applicable:

1. Verify the domain in Google Search Console.
2. Submit the XML sitemap and inspect indexing/crawl errors.
3. Check `robots.txt`, canonical tags, redirects and `noindex` directives.
4. Set up Bing Webmaster Tools.
5. Test PageSpeed Insights and monitor Core Web Vitals.
6. Configure a privacy-reviewed analytics tool.
7. Set up Microsoft Clarity only if appropriate, with sensitive fields masked and consent handled.
8. Create/verify Google Business Profile and other local profiles only if the business is eligible.
9. Create or improve dedicated service pages where they contain genuine useful content.
10. Invite genuine customer reviews without buying or fabricating them.
11. Test forms, thank-you pages, lead notifications and support routing from real devices.
12. Monitor errors, uptime, usage, storage, provider spend, AI usage and payment failures.
13. Verify backups and perform a restoration test on a planned schedule.
14. Review security alerts, dependencies, permissions and access logs regularly.

Do not promise immediate indexing, ranking, traffic, leads or sales. Search engines choose what to crawl and display.

---

## 15. PROJECT COMPLETION AND HANDOVER

A project is not complete merely because the homepage renders.

The completion report must state:

- what was built and which requirements were satisfied;
- the implemented routes, features, roles and workflows;
- the selected architecture and important decisions;
- tests run and their actual results;
- security, accessibility, SEO and performance checks completed;
- known issues, accepted limitations and deferred work;
- provider accounts, plans and estimated costs;
- environment variables the owner must configure (names only, never secret values);
- owner-supplied details still missing;
- legal/compliance items still requiring owner or professional action;
- deployment URL, rollback/recovery information and maintenance guidance.

Update the README with setup instructions, prerequisites, install/run/test/build commands, environment variable names, migration instructions and deployment notes. Keep `PROJECT_INPUTS.md`, `DECISIONS.md`, `COSTS.md`, `COMPLIANCE_MATRIX.md` and `RELEASE_CHECKLIST.md` updated where they are used.

Never report a task as completed if only a plan or code suggestion was produced. Use precise status labels: `IMPLEMENTED`, `TESTED`, `NOT TESTED`, `BLOCKED`, `OWNER ACTION REQUIRED` or `LEGAL REVIEW REQUIRED`.

---

## 16. ZIMBABWE-SPECIFIC COMPLIANCE MODULE

> **CONDITIONAL MODULE — APPLY ONLY WHEN ZIMBABWE IS THE PROJECT'S TARGET REGION OR A DOCUMENTED LEGAL-NEXUS REVIEW INDICATES THAT ZIMBABWEAN LAW APPLIES.** For other target regions, do not automatically apply this section as the governing legal checklist. Use the universal baseline and research the laws of the actual target jurisdiction. A Zimbabwe-based operator, Zimbabwe-located processing, or another territorial connection may still need legal assessment even when customers are overseas.

This section is a development checklist, not legal advice. Before production, verify current Acts, statutory instruments, regulator guidance, licence fees, forms, deadlines and sector requirements with current official sources and qualified Zimbabwean counsel where appropriate.

### 16.1 Core data protection law and regulator

Start with the **Cyber and Data Protection Act [Chapter 12:07]** and current instruments/guidance issued by the **Postal and Telecommunications Regulatory Authority of Zimbabwe (POTRAZ)** in its role as the Data Protection Authority.

The Act covers personal information and data processing. Identify whether the project is a data controller, data processor or both for different activities. Map all data collected and the purpose, legal basis, recipients, location, retention and access controls.

Implement the applicable data protection principles, including lawful/fair/transparent processing, specified purposes, data minimisation, accuracy, retention limitation, appropriate security and mechanisms for data-subject rights.

### 16.2 Data-controller licensing and DPO — S.I. 155 of 2024

Assess **Cyber and Data Protection (Licensing of Data Controllers and Appointment of Data Protection Officers) Regulations, 2024 — Statutory Instrument 155 of 2024** before processing real personal data.

The instrument provides licensing requirements for persons who determine purposes and means of processing personal information, subject to stated exemptions. The agent must not assume that a small business or small website is automatically exempt. Assess the actual processing purpose and statutory conditions with POTRAZ/legal advice.

Check and record:

- whether the operator needs a data-controller licence;
- the applicable licence category, current fee, validity and renewal date; S.I. 155's tier schedule lists Tier 1 for 50–1,000 data subjects, Tier 2 for 1,001–100,000, Tier 3 for 100,001–500,000 and Tier 4 for more than 500,000. Do not infer that processing fewer than 50 people is automatically exempt; assess the licensing trigger and exemptions in the regulations. Verify the current fee schedule with POTRAZ;
- appoint a Data Protection Officer where the operator is a data controller: S.I. 155 of 2024 regulation 12(1) states that a data controller shall appoint a DPO and notify the Authority in writing;
- the DPO's qualification/certification and notification requirements, including Form DP2 and required updates;
- any notification obligations for processing activities, changes, biometric/genetic information or intended transfers outside Zimbabwe;
- any applicable exemption and its conditions.

Do not use an old fee table or registration deadline as current without checking POTRAZ's latest official material.

### 16.3 Processors and contracts

Identify hosting, cloud, database, email, analytics, payment, AI, storage and support vendors that process personal information. Determine the controller/processor role for each relationship and put the required written data-processing agreement or other legal instrument in place. Record subprocessors, access, security commitments, deletion, incident reporting and transfer locations.

### 16.4 Security and breach response

S.I. 155 of 2024 contains data security and breach-notification requirements. Build an incident process capable of preserving evidence, investigating, containing, documenting and escalating a breach quickly.

The instrument states that a data controller must report a personal data breach to the Authority within **24 hours** of becoming aware of the breach. Where the breach is likely to create a high risk to individuals' rights and freedoms, affected data subjects must also be informed within **72 hours**. The instrument also requires breach records and sets out follow-up cooperation/reporting timelines. Verify the current form and submission route with POTRAZ; the regulation identifies Form DP3.

These are operational deadlines. Do not wait for a complete forensic investigation before starting the required notification process. Escalate to the responsible DPO/legal contact immediately.

### 16.5 Children and automated decisions

Where children's information is processed, S.I. 155 requires specific safeguards, including parent/guardian consent and reasonable verification, regular data protection impact assessments, privacy by design/default and restrictions on automated decisions affecting children's rights.

Assess the child's age, the product's audience and the applicable consent process before collection. Avoid collecting children's personal information until the necessary safeguards and legal review are complete.

Assess automated decisions that may produce legal or similarly significant consequences. Do not implement a high-impact automated decision workflow without checking the statutory conditions, consent/legal authority and suitable human review.

### 16.6 Cross-border data transfers

Before selecting a foreign cloud, database, AI, analytics, email or storage provider, map where Zimbabwean personal information will be transferred, stored, accessed or further processed.

Review sections 28–29 of the Cyber and Data Protection Act, POTRAZ's cross-border transfer guidance (including CDPG 5 of 2024) and current implementation guidance. Check whether the recipient country provides an adequate level of protection, whether POTRAZ notification/authorisation or other conditions apply, and whether a statutory exception is available. Do not assume that user consent alone makes every international transfer lawful.

Record the provider, destination, data categories, purpose, safeguards, contract, notification/approval status and owner/legal reviewer.

### 16.7 Consumer Protection Act and online selling

For e-commerce or other offers of goods/services to consumers in Zimbabwe, review the **Consumer Protection Act, 2019 [Chapter 14:44]**, particularly its electronic-transaction provisions.

Section 52 requires suppliers offering goods or services through electronic transactions to make specified information available to consumers. Depending on the business structure and transaction, this includes full name/legal status, physical address and contact details, website/email, registration information, address for legal service, product/service characteristics, full price and additional costs, payment method, applicable terms, delivery/service timing, transaction records, return/exchange/refund policy and payment/privacy/security information.

The owner must supply and approve accurate business identity, pricing, delivery, payment, refund and contact information. Do not launch checkout with missing or fictional disclosures.

### 16.8 Other Zimbabwe obligations are sector-dependent

For projects involving regulated activities, identify the competent regulator and additional laws before implementation. Examples may include healthcare, medicines, financial services, payments, education, telecommunications, employment, insurance, broadcasting and professional services. Do not assume that data protection compliance alone authorises a regulated business to operate.

Check business registration, tax, consumer, payment, advertising, intellectual-property, employment and local licensing matters as appropriate. Do not invent licence numbers or imply registration has been completed.

### 16.9 Zimbabwe legal-status cautions

- Do not cite the repealed **Access to Information and Protection of Privacy Act [Chapter 10:27]** as a current standalone data-protection law. It was repealed by the Freedom of Information Act, 2020. The Cyber and Data Protection Act is the central data-protection framework identified in current regulator material.
- Do not describe an **Electronic Transactions and Electronic Commerce Act [Chapter 8:05]** as an enacted, in-force Zimbabwe statute without verifying a current Gazette/official statute. Research available as at 15 December 2026 indicates that the 2013 Electronic Transactions and Electronic Commerce Bill had not been enacted. The Consumer Protection Act's electronic-transaction disclosure provisions remain relevant; do not substitute a proposed bill for enacted law.
- Draft amendments, consultation papers, proposals and unpublished changes are not automatically law. Confirm enactment, gazettal, commencement and current version before treating them as binding.

### 16.10 Zimbabwe pre-launch checklist

- [ ] Confirm target-market and legal-nexus decision.
- [ ] Identify controller/processor roles and all personal-data flows.
- [ ] Assess POTRAZ controller-licensing requirements and any exemption.
- [ ] Confirm DPO appointment, qualification/certification and notification requirements.
- [ ] Confirm data-processing agreements with relevant processors.
- [ ] Review data-subject rights, retention, privacy notices and consent/lawful basis.
- [ ] Review children’s data and high-impact automated decisions, if applicable.
- [ ] Assess foreign providers and cross-border transfer obligations before transferring data.
- [ ] Implement the breach-response workflow and 24-hour/72-hour clocks where applicable.
- [ ] Verify Consumer Protection Act online disclosures, pricing, payment, delivery and refund information where selling to consumers.
- [ ] Check all sector-specific and business-registration requirements.
- [ ] Obtain owner/legal approval and save the supporting compliance evidence.

---

## 17. AI AGENT EXECUTION PROTOCOL AND COPY-PASTE MASTER PROMPT

### 17.1 Required workflow on every new project

1. **Read:** Inspect the existing project, attachments, source files, instructions and prior decisions.
2. **Discover:** Establish the product, audience, target region, business model, data, features, budget and current state.
3. **Ask:** Request missing owner-supplied facts and contact information. Separate public business details from secret credentials.
4. **Register:** Update project inputs, assumptions, costs, compliance and decisions records.
5. **Research:** Verify current official docs, licences, pricing, availability, API behaviour and jurisdictional requirements for material choices.
6. **Specify:** Create the six pre-build documents and risk-dependent supporting documents.
7. **Propose:** Present architecture, implementation phases, costs, trade-offs and launch blockers for owner review.
8. **Implement:** Build in small, testable phases. Do not silently expand scope or enable paid services.
9. **Verify:** Run tests, security checks, accessibility checks, SEO checks, build checks and real user-flow tests.
10. **Report:** Give an honest completion report, outstanding inputs, costs, risks and owner actions.

### 17.2 Copy-paste master prompt

Use the following as the root instruction when starting a new AI-assisted coding project. Fill in the project-specific details where known; ask Douglas Kowo for missing essentials rather than inventing them.

> You are the principal product engineer, software architect, UX designer, security reviewer and delivery assistant for this project. Follow `vibe_code_rule_masterfile.md` as the governing project rulebook.
>
> The masterfile author/maintainer is Douglas Kowo. Do not falsely identify him as the client's legal owner, business representative or content author unless that is accurate and approved.
>
> First inspect the repository and all existing project context. Establish the product purpose, users, features, target region, business model, data flows, technology constraints, budget and current implementation. Do not repeat questions whose answers are already available.
>
> Before substantial coding, prepare the PRD, TRD, application flow, design brief, backend/data schema with access-control matrix and phased implementation plan. Add a threat model, privacy/data map, compliance matrix, test plan, operational plan and cost estimate where the project's risk or complexity requires them.
>
> Ask Douglas Kowo for any missing real business information needed by the product, including legal/business name, verified email, telephone/WhatsApp, public address/service area, hours, social links, prices, delivery areas, payment methods, refund/cancellation policies, real testimonials, team photos and legal/regulatory details. Never invent these. Keep unresolved non-secret information in `docs/PROJECT_INPUTS.md` and resurface it when asked. Never store passwords, API keys, tokens, private keys or database secrets in project documents, source code or Git; track variable names and ask the owner to configure values securely through the correct provider dashboard or secret manager.
>
> Identify the countries/regions with a real connection to the project and research their current requirements. Apply Section 16 of the masterfile only if Zimbabwe is the target region or a legal-nexus review indicates that Zimbabwean law applies. Otherwise use the universal baseline and the target region's actual legal module. Clearly distinguish enacted law from draft proposals and recommendations. Generate legal-policy drafts only after verifying the real data flows and business operations, and flag matters requiring a qualified legal professional.
>
> Select a secure, maintainable and cost-conscious stack. Do not blindly force a free-tier stack or assume that providers are interchangeable. Verify current pricing, quotas, regional availability, terms, privacy, data residency, backup, performance and commercial rights. Before adding any paid feature, show the one-off and recurring costs, assumptions, cheaper alternatives and trade-offs, and obtain approval where the cost is not already authorised.
>
> Make the interface understandable, responsive, mobile-first and accessible, using WCAG 2.2 AA as the default target. Do not use emojis as interface icons. Use Remix Icon and download/install it as a project dependency or local SVG assets; avoid a runtime CDN dependency and import only the icons needed when possible.
>
> Build security and privacy into the architecture. Complete the Security 5: appropriate rate limiting; repository and Git secret scan; secure environment/secret handling; schema-based input and file validation; and a full OWASP-aligned security review. Also verify authentication, authorisation, tenant isolation, private storage, session security, dependency vulnerabilities, logging, backups, incident response and secure payment/webhook flows.
>
> Implement complete, accurate, page-specific SEO where relevant: unique titles and descriptions, canonical handling, semantic headings, descriptive URLs, internal links, correct crawl/index directives, sitemap, relevant social metadata, image alt text and truthful structured data. Do not keyword-stuff, add obsolete meta keywords, promise rankings, invent local-business information or represent `llms.txt` as a Google ranking factor.
>
> Complete the 20-point conversion/trust checklist and the 22-point website polish checklist where applicable. Use only truthful business claims, real reviews, verified contact information and approved imagery. Configure analytics and session replay only after checking necessity, consent, privacy and masking requirements.
>
> Implement in phases. After each meaningful phase, run the appropriate tests and report progress, failures and decisions. Never claim a feature is complete merely because code was generated. Do not ship with unresolved launch blockers, exposed secrets, public private-data storage, fake content, broken core journeys or unapproved paid services.
>
> At completion, update the README and project registers. Report what was implemented and tested, the actual test results, the costs, the security/accessibility/SEO checks, remaining limitations, owner-supplied inputs still missing and legal or operational tasks that Douglas Kowo must complete. Be precise and do not claim perfection where verification has not established it.

---

## 18. RESEARCH REFERENCES AND VERIFICATION NOTES

The following primary or authoritative references informed this edition. Verify them again when starting a new project; laws, provider prices, quotas, API versions and search-engine guidance can change.

### 18.1 Accessibility and application security

- [W3C — Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/wcag/) — accessibility success criteria and conformance guidance.
- [W3C — WCAG Overview](https://www.w3.org/WAI/standards-guidelines/wcag/) — current WCAG guidance and updates.
- [OWASP — Application Security Verification Standard (ASVS)](https://github.com/OWASP/ASVS) — latest stable version listed as 5.0.0 in the reviewed repository.
- [OWASP — Top 10](https://owasp.org/www-project-top-ten/) — current released awareness list; 2025 edition at the time reviewed.

### 18.2 Remix Icon

- [Remix Icon — Official repository and usage documentation](https://github.com/Remix-Design/RemixIcon) — local npm installation, React package, SVG and webfont approaches.
- [Remix Icon — License v1.0](https://github.com/Remix-Design/remixicon/blob/master/License) — current licence text identified as effective January 2026; check terms before redistribution or special use.
- [@remixicon/react on npm](https://www.npmjs.com/package/@remixicon/react) — package distribution and current version listing.

### 18.3 Google Search and discoverability

- [Google Search Central — SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google Search Central — Control your snippets / meta descriptions](https://developers.google.com/search/docs/appearance/snippet)
- [Google Search Central — Title links](https://developers.google.com/search/docs/appearance/title-link)
- [Google Search Central — Canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Google Search Central — Robots.txt introduction](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
- [IETF — RFC 9309 Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309.html)
- [Google Search Central — Sitemaps overview](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview)
- [Google Search Central — Submit/build a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google Search Central — LocalBusiness structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business)
- [Google Search Central — Review snippet guidelines](https://developers.google.com/search/docs/appearance/structured-data/review-snippet)
- [Google Search Central — Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)
- [Google Search Central — Generative AI content guidance](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- [Google Search Central — Search documentation updates](https://developers.google.com/search/updates) — the June 2026 updates clarified `llms.txt` and removed FAQ rich-result documentation.

### 18.4 Privacy and AI-related references

- [EU — General Data Protection Regulation (GDPR), Regulation (EU) 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/)
- [US FTC — COPPA compliance FAQs](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions) — includes the April 2025 amended Rule; check scope and current transition/application requirements.
- [UK ICO — Cookies and similar technologies](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/cookies-and-similar-technologies/) — consent guidance for UK PECR context.
- [EU AI Act Service Desk — Article 50 transparency obligations](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50)
- [European Commission — AI transparency guidance](https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations) — Article 50 applies from 2 August 2026 according to the guidance reviewed; assess scope and role before relying on it.
- [US FTC — Negative Option Rule status page](https://www.ftc.gov/legal-library/browse/rules/negative-option-rule) — check the current status and applicable jurisdiction before coding subscription cancellation requirements.

### 18.5 Zimbabwe legal and regulatory references

- [Zimbabwe Cyber and Data Protection Act, 2021 — ZimLII](https://zimlii.org/akn/zw/act/2021/5/eng%402022-03-11)
- [POTRAZ — S.I. 155 of 2024: Data Controller Licensing and DPO Regulations (PDF)](https://www.potraz.gov.zw/wp-content/uploads/2025/02/sI-155-of-2024-Cyber-and-Data-Protection-Normal_240913_1250178.pdf)
- [POTRAZ / Veritas — Cyber and Data Protection Act Implementation Guidelines (2025)](https://veritaszim.net/node/7966)
- [POTRAZ cross-border transfer guidance — CDPG 5 of 2024](https://veritaszim.net/node/7804)
- [Zimbabwe Consumer Protection Act, 2019 [Chapter 14:44] — ZimLII](https://zimlii.org/akn/zw/act/2019/5/eng%402019-12-10)
- [Zimbabwe Ministry of ICT — ICT policies, laws and official documents](https://www.ictministry.gov.zw/pages/downloads.html)
- [Zimbabwe Government — Government Enterprise Architecture Model 2026](https://www.zim.gov.zw/index.php/government-documents/category/8-gvt-enteprise-architecture-model-2026?download=15%3Agvt-enteprise-architecture-model-2026) — reviewed discussion indicates the 2013 Electronic Transactions and Electronic Commerce Bill had not been enacted at the time of that document.
- [Zimbabwe Access to Information and Protection of Privacy Act [Chapter 10:27] — ZimLII status](https://zimlii.org/akn/zw/act/2002/5/eng%402016-12-31) — marked repealed, effective 1 July 2020.

### 18.6 Research limitations and maintenance

This file was researched against available sources on **15 December 2026**. It is a development operating standard, not a complete global legal encyclopaedia. A future project must re-check:

- current legislation, commencement dates, regulations, regulator guidance and court decisions in each relevant jurisdiction;
- current provider pricing, plan limits, API availability, service regions and contract terms;
- the latest framework versions, package licences and security advisories;
- current search-engine documentation and structured-data eligibility;
- accessibility laws and standards relevant to the target market;
- sector-specific rules and licensing.

When a source is unclear, conflicting or secondary, mark the issue for verification. Do not transform uncertainty into a definitive claim.

---

**End of Masterfile — Author: Douglas Kowo**


---

# 19. MANDATORY MODULE: CENTRAL ADMINISTRATION & SYSTEM CONTROL CENTRE

**Priority:** CRITICAL — REQUIRED FOR EVERY SUBSTANTIAL PROJECT  
**Author:** Douglas Kowo

## 19.1 Core requirement

Every application, website with user accounts, SaaS platform, marketplace, management system or other substantial digital product MUST include a dedicated Central Administration Dashboard (CAD).

This dashboard is the central command centre through which the authorised owner and administrators can manage, monitor, troubleshoot, maintain and control the application. Do not treat it as an ordinary user dashboard.

The administration experience MUST be reachable through the application's login experience. Provide a clearly separated **Admin Login** option or route from the login page, such as `/login`, `/admin/login` and `/admin/dashboard`.

The user-facing login page may provide the entry point, but administrator authentication and authorisation MUST be independently enforced by the backend. Sharing a login screen or authentication provider does not mean sharing ordinary-user permissions. Knowing the admin route must never grant access. A hidden URL is not a security measure.

## 19.2 Initial administrator identity and credential provisioning

The requested initial administrator login identifier is:

- **Administrator username / login identifier:** `Braai`
- **Administrator password:** Provision securely at deployment. Never hardcode a real password in this masterfile, source code, frontend bundle, database seed, documentation, Git repository, logs or screenshots.

**Security decision:** A real password must not be stored in a reusable Markdown rulebook. Configure the initial password through a deployment-time secret manager, protected environment variable or an owner-controlled one-time bootstrap flow. The bootstrap process must not print or log the password.

The first successful administrator login MUST require:
1. Immediate password change.
2. MFA enrolment before access to sensitive administrative functions.
3. Secure recovery-factor setup.
4. Review of active sessions and account recovery settings.

The initial bootstrap credential must be unique to the project, randomly generated, securely delivered to the owner and invalidated or rotated immediately after setup. Do not reuse the same password across projects. If a password has been shared in chat, pasted into source files or otherwise exposed in plaintext, treat it as compromised and rotate it before production use.

Never create a publicly accessible default administrator account, hardcoded master password, universal backdoor or hidden bypass. The first administrator must be provisioned through a secure deployment or owner-controlled setup process. The application must never allow an ordinary user to grant themselves administrative privileges.

## 19.3 Administrator authentication and security

Implement:

1. Separate administrator authentication and authorisation.
2. Mandatory MFA for administrators, preferably passkeys or hardware-backed authentication, with secure TOTP as an alternative.
3. Role-Based Access Control (RBAC).
4. Granular permissions for every administrative action.
5. Secure session management, short-lived access tokens and refresh-token rotation where applicable.
6. Login rate limiting and brute-force protection.
7. Secure password hashing using Argon2id or an appropriately configured bcrypt implementation.
8. CSRF protection where cookie-based authentication is used.
9. Secure, HttpOnly and appropriate SameSite cookies.
10. Session expiration and automatic inactivity timeouts.
11. Device and active-session management.
12. Login history and suspicious-login alerts.
13. IP-based restrictions where appropriate, without treating IP addresses as the sole authentication factor.
14. Reauthentication before destructive or highly sensitive operations.
15. Account lockout and recovery procedures that resist denial-of-service attacks.
16. Secure administrator invitation and onboarding.
17. Immediate session revocation when an administrator is suspended or removed.
18. Protection against privilege escalation, IDOR, CSRF, XSS, SQL injection and broken access control.

Administrative operations must be authorised on the server, not merely hidden or disabled in the frontend.

## 19.4 Administrator roles and permissions

Implement a configurable hierarchy:

- **Super Administrator / Owner:** Full system control, including administrator management, infrastructure configuration and recovery.
- **System Administrator:** Technical management, troubleshooting, system configuration and monitoring.
- **Security Administrator:** Security monitoring, access management, incident response and audit review.
- **Support Administrator:** User assistance, account troubleshooting and support ticket management.
- **Content Administrator:** Announcements, notifications, pages and platform content.
- **Finance Administrator:** Billing, subscriptions, transactions and financial reports, where applicable.
- **Read-Only Auditor:** Access to permitted reports and audit records without modification privileges.

Do not assume every project needs every role. Adapt roles to the project's functionality. Enforce least privilege and permission separation. Require explicit approval or dual authorisation for exceptionally sensitive actions where appropriate.

## 19.5 User and account management

Provide a complete account management centre with:

- View all registered accounts; search by name, email, username, telephone number or account ID; and filter by registration date, account type, status and activity.
- View account creation date, last activity, verification status and subscription or membership status where applicable.
- View permitted account activity and support history.
- Create accounts manually where justified and invite users through secure invitation links.
- Edit permitted account information.
- Suspend, reactivate and deactivate accounts.
- Permanently delete accounts subject to retention, legal and data-protection requirements.
- Force logout from all devices and revoke active sessions.
- Initiate secure password-reset procedures and manage account verification.
- Assign and revoke roles through authorised workflows.
- Detect duplicate accounts and identify suspicious account behaviour.
- Manage reported and restricted accounts.

For account deletion, implement confirmation, appropriate grace periods where justified, retention exceptions and auditable deletion workflows. Never expose passwords, authentication tokens or sensitive credentials in account records. Administrators must not be able to view users' original passwords.

## 19.6 System health and technical monitoring

Create a central technical monitoring section. Display, where relevant:

- Application uptime, API availability and backend health.
- Database connection status, performance and storage consumption.
- Storage bucket usage and file upload failures.
- API response times, error rates and failed requests.
- Background job and queue processing status.
- Email and notification delivery status.
- Authentication failures and rate-limit events.
- Third-party service availability.
- AI service availability and usage.
- Hosting resource consumption and bandwidth usage.
- Current application/deployment version and latest deployment status.

Include live or periodically refreshed health indicators, historical performance graphs, error trends, service availability history, configurable warning thresholds and critical incident notifications. Never expose infrastructure secrets, private database credentials or sensitive server information in the dashboard.

## 19.7 Central troubleshooting and diagnostics

Build a dedicated Troubleshooting Centre. Authorised administrators should be able to:

- Search application errors and filter logs by severity, date, service and error category.
- Inspect failed API requests, database operations, background jobs, email and notification deliveries.
- Identify broken integrations and recurring application errors.
- Review authentication and authorisation failures.
- View stack traces with sensitive information redacted.
- Identify affected application modules and generate diagnostic reports.
- Run safe health checks for database connectivity, storage, external APIs, domain and SSL certificate status.
- Review failed scheduled tasks, retry eligible failed jobs and safely reprocess eligible webhooks.
- Access relevant troubleshooting documentation.

Include an intelligent diagnostic assistant where appropriate. It may analyse relevant redacted logs, identify probable causes, explain issues in understandable language, suggest safe troubleshooting steps and generate reports. AI MUST NOT independently execute destructive database operations, change production infrastructure, disable security controls or modify sensitive configurations without explicit authorised human approval.

## 19.8 Announcements and communication centre

Create a central announcement management module. Administrators should be able to publish platform-wide or targeted announcements; send maintenance notices, feature announcements, policy changes, security alerts and emergency notifications; schedule announcements and expiration dates; edit or retract announcements; and view delivery/read statistics.

Support in-app notifications and configured email, SMS or WhatsApp integrations where appropriate. Suggested categories: General, Maintenance, Security, Important Updates, New Features and Emergency.

Include preview functionality before publishing. Prevent accidental duplicate mass notifications. Respect user communication preferences and applicable consent requirements.

## 19.9 Support and customer service centre

Provide an integrated support management system with ticket viewing and creation, assignment, priority, categorisation, internal notes, user replies, diagnostic attachments, status tracking, response deadlines, escalation, support history, searchable incidents, FAQs, a knowledge base and resolution-time metrics.

Suggested statuses: Open, In Progress, Awaiting User, Escalated, Resolved and Closed. Allow administrators to troubleshoot user issues without unnecessarily accessing private user content.

## 19.10 Database and data management

Create a controlled database administration section with database health, storage consumption, table statistics, query performance, slow-query identification, connection monitoring, migration history/status, backup status/history, data-retention monitoring, failed transaction monitoring and maintenance scheduling.

Where appropriate, provide controlled data-management tools. Never expose unrestricted SQL execution to ordinary administrators. Restrict database-level operations to authorised technical administrators. Use parameterised queries; require confirmation for destructive operations; preserve tenant isolation in multi-tenant applications; enforce Row-Level Security where applicable; never bypass access-control policies for convenience; and maintain audit records of sensitive data operations.

## 19.11 Backup and disaster recovery

Implement a dedicated backup and recovery centre with automated scheduled backups, manual backup initiation, backup history, integrity verification, retention configuration, encrypted backup storage, recovery-point monitoring, backup failure alerts, database restoration, file/object-storage recovery and disaster recovery documentation.

Define Recovery Point Objective (RPO) and Recovery Time Objective (RTO) where appropriate. Keep backups isolated from ordinary application credentials. Test restoration periodically. A backup that has never been tested is not a verified recovery solution.

## 19.12 System configuration and integrations

Provide a central configuration centre for authorised administrators. Where relevant, include application and branding settings; email, SMS, payment, AI, cloud storage and authentication provider configuration; webhook configuration; API integration status; domain configuration; feature flags; maintenance mode; notification preferences; rate-limit configuration; and session policies.

Store secrets only in secure server-side secret management or protected environment configuration. Never display full secret values after saving them. Provide masked values, configuration status and safe credential-rotation workflows.

## 19.13 Deployment and version management

Include current production version, previous deployments, deployment history, build status and failure reports, environment status, release notes, migration status, deployment health checks, rollback capability where supported, and clear staging-versus-production identification.

Production deployment, rollback and infrastructure modification must require appropriate permissions and explicit confirmation. Never expose deployment tokens or private environment variables.

## 19.14 Security operations centre

Monitor suspicious login attempts, authentication spikes, privilege escalation attempts, unusual account activity, suspicious API usage, abnormal traffic, rate-limit violations, unauthorised access attempts, exposed/misconfigured storage, vulnerable dependencies, failed security checks and security incidents.

Provide security event history, incident reports and risk classification, incident assignment, investigation notes, account/session containment, credential-rotation workflows, security notifications and audit-log review. Never allow administrators to erase or alter audit history to conceal their actions.

## 19.15 Financial and subscription management

For applications handling payments or subscriptions, include transaction monitoring, payment status, failed-payment reports, refund management, subscription management, renewal history, billing issue tracking, revenue summaries, invoice management, payment gateway status and reconciliation reports.

Do not store raw payment card details or CVVs. Use compliant payment processors and tokenised payment methods. Financial permissions must be separate from ordinary support permissions.

## 19.16 Analytics and business intelligence

Where applicable, include total registered users, active users, new registrations, retention, account suspensions, feature usage, traffic sources, conversion rates, form submissions, subscription statistics, revenue trends, failed transactions, support ticket statistics and platform engagement.

Provide date-range filters, exportable reports and understandable visualisations. Respect applicable privacy, analytics-consent and data-minimisation requirements.

## 19.17 Audit trail and administrator accountability

Every sensitive administrative action MUST be logged. Record administrator identity, action performed, affected account/resource, timestamp, relevant request or correlation ID, previous and new values where safe and appropriate, action outcome and approval record where required.

Examples include account suspension/deletion, role and permission changes, configuration changes, refund approvals, data exports, backup restoration, deployment operations and security actions.

Use append-only or tamper-evident logging with access controls and suitable retention. Never log passwords, authentication tokens, payment secrets or unnecessary sensitive personal data.

## 19.18 Admin dashboard user experience

The dashboard must be professional, intuitive and responsive. Include an overview dashboard, sidebar navigation, global search, notifications centre, system-health summary, critical alerts, quick actions, recent administrative activity, searchable tables, filters, pagination, confirmation dialogs, clear success/failure messages, accessible charts and mobile-friendly layouts.

Use Remix Icons rather than emoji. Install and self-host Remix Icons locally where practical, including only the required icon assets to avoid unnecessary loading. Use consistent naming, clear labels and understandable descriptions. Detailed technical information may be available in advanced views, while the main dashboard should remain understandable to non-technical owners.

## 19.19 Emergency controls

Provide appropriately protected emergency controls where applicable:

- Enable maintenance mode.
- Disable a compromised integration.
- Revoke affected sessions.
- Suspend compromised accounts.
- Disable a vulnerable feature through feature flags.
- Restrict suspicious traffic.
- Pause selected background jobs.
- Trigger incident notifications.
- Initiate recovery procedures.

Emergency actions must be logged and protected by appropriate authorisation. Never introduce a universal emergency password or undocumented backdoor.

## 19.20 Project-specific adaptation

The dashboard is mandatory, but its modules must reflect the actual project. For a simple portfolio website without accounts, payments or a backend, implement an appropriately limited owner control panel rather than an unnecessarily complex enterprise system. For a SaaS platform, marketplace, healthcare system, financial application or multi-tenant platform, implement the appropriate comprehensive administration modules.

Do not build meaningless controls that have no working backend functionality. Every visible administrative control must perform its advertised action or be explicitly identified as unavailable or not yet implemented.

## 19.21 Implementation and acceptance requirements

Before declaring the administration centre complete:

- Test administrator authentication and MFA.
- Test every role and permission.
- Test unauthorised access attempts.
- Test account management and session revocation.
- Test audit logging and announcement delivery.
- Test troubleshooting workflows and backup/recovery.
- Test tenant isolation where applicable.
- Test sensitive-data redaction.
- Test administrative API authorisation independently of the frontend.
- Test mobile responsiveness, accessibility and rate limiting.
- Test recovery from administrative account compromise.

Produce an administrator operations guide. Provide a system architecture diagram showing how the admin interface communicates with authentication, backend, database, monitoring systems and integrations.

## 19.22 Cost transparency

Before implementing paid monitoring, analytics, SMS, email, AI diagnostics, backup infrastructure or other third-party services:

1. Identify the service.
2. Explain why it is needed.
3. State free-tier limitations.
4. State estimated monthly and annual costs.
5. Identify usage-based charges.
6. Explain cheaper alternatives.
7. Obtain owner approval before introducing paid dependencies.

Do not silently introduce recurring costs.

## 19.23 Additional owner-protection and operational features

### Owner lockout prevention
Never allow an administrator to accidentally delete or demote the last active Super Administrator. Provide a secure recovery procedure.

### Controlled user impersonation
Support administrators may need to reproduce a user's experience. If implemented, require explicit authorisation, a visible impersonation banner, restricted permissions and complete audit logging. Never expose the user's password or private authentication tokens.

### System-wide feature switches
Enable or disable problematic features without deploying new code, with strict permissions and audit logs.

### Diagnostic export
Generate downloadable technical reports containing errors, system status and relevant diagnostic information, with secrets and personal data redacted.

### No pretend functionality
An attractive dashboard with buttons that do nothing is unacceptable. Every control must be connected to a functioning, tested backend operation.

## 19.24 Final non-negotiable rule

Every substantial project MUST have a Central Administration & System Control Centre. It must give the authorised owner meaningful control over users, system health, troubleshooting, communications, configuration, security, backups and operational management.

Security must be enforced at the backend and infrastructure levels, not merely through frontend design. The goal is to make technical problems easier to identify and resolve without requiring the owner to manually inspect code, databases or server logs for every ordinary operational issue.

**Build the control centre as an integral part of the application architecture from the planning stage, not as an afterthought.**

---

**End of Central Administration Module — Author: Douglas Kowo**

# 20. Mandatory Light Theme, Dark Theme & Theme-Aware Branding

## 20.1 Non-negotiable requirement

Every website, web application, dashboard, mobile application and other user-facing digital product MUST provide both:

- **Light theme** — a deliberately designed light interface.
- **Dark theme** — a deliberately designed dark interface.

Do not treat dark mode as an optional afterthought or simply invert the colours of the light interface. Both themes must be designed, implemented, tested and maintained as first-class interface experiences.

The product MUST also switch to the correct logo variant whenever the active theme changes:

- In **light theme**, display the **dark logo** (a logo variant designed to be visible against a light background).
- In **dark theme**, display the **light logo** (a logo variant designed to be visible against a dark background).

Never knowingly display a dark logo on a dark background or a light logo on a light background when this makes the brand difficult or impossible to see.

## 20.2 Theme selection and behaviour

Provide a clear, accessible theme control in an appropriate, consistently discoverable location. Depending on the product, this may be in the main navigation, profile menu, settings or application shell.

Support these preferences:

1. **Light** — always use the light theme, regardless of the device setting.
2. **Dark** — always use the dark theme, regardless of the device setting.
3. **System** — follow the operating system or browser's preferred colour scheme.

Where appropriate, use System as the initial default so the product respects the user's device preference. The user must still be able to override it.

Persist the user's explicit preference across page loads, sessions and routes using an appropriate storage mechanism. For authenticated products, synchronise the preference to the user's account where that is useful and safe; handle signed-out visitors with a suitable local preference. Do not allow account synchronisation to cause an avoidable flash of the wrong theme during initial rendering.

When System is selected, respond to operating-system theme changes while the application is open. When Light or Dark is explicitly selected, do not override that choice merely because the operating system changes its preference.

The theme must remain consistent across the entire product, including authentication screens, dashboards, forms, dialogs, menus, tables, charts, notifications, empty states, error pages, loading states and custom 404 pages. Do not leave isolated pages or components stuck in the opposite theme.

## 20.3 Mandatory theme-aware logo switching

Treat the logo as part of the theme system, not as a manually changed image that developers may forget to update.

Maintain clearly named and separately supplied brand assets, for example:

- `logo-dark` — dark-coloured logo for light backgrounds.
- `logo-light` — light-coloured logo for dark backgrounds.

Use the actual approved brand assets supplied or confirmed by the owner. If the required logo variants, brand name or source artwork have not been provided, ask the owner for them. Do not invent company identities, claim an unapproved logo is official, or silently substitute unrelated brand artwork. If the owner approves creating the missing variant from supplied artwork, preserve the logo's identity, proportions and brand details.

The application must select the correct logo automatically from the active theme state. This switching must work on initial page load, on manual theme changes, on system theme changes when System mode is active, and during navigation between routes. Avoid a visible delay, flicker or incorrect-logo flash.

Use suitable asset formats and resolutions for the target platforms. Preserve aspect ratio, transparent backgrounds where appropriate, clear space and legibility. Do not stretch, crop, recolour or otherwise alter approved logo artwork in a way that damages the brand. Check the logo against every relevant background, including headers, footers, sidebars, mobile navigation and authentication pages.

Where the product uses a favicon, app icon, email header or other brand mark in a context with theme-dependent rendering, provide appropriate variants or a robust treatment for that context. Do not assume that every platform automatically supports theme-aware icon switching; verify the actual behaviour. Ensure browser tabs, pinned shortcuts and installed-app icons remain recognisable in both light and dark environments.

## 20.4 Design tokens and implementation standards

Implement themes through a central design-token system rather than scattered, hard-coded colour values. Define and document semantic tokens for at least:

- Page and application backgrounds.
- Surface, elevated surface, cards, panels and overlays.
- Primary, secondary and muted text.
- Borders, dividers and focus indicators.
- Primary, secondary and destructive actions.
- Success, warning, error and informational states.
- Inputs, placeholders, disabled controls and selection states.
- Links, charts, data visualisations and status indicators.
- Shadows, scrims and modal backdrops where applicable.

Components must consume semantic tokens so that changing the active theme updates the whole interface predictably. Avoid maintaining two unrelated sets of component styles that drift apart.

Use a reliable theme mechanism appropriate to the selected framework, such as a root theme attribute/class and central CSS variables. Keep theme state in one authoritative place and make it available to the application shell and reusable components. Do not create conflicting theme states in individual components.

If charts or other visualisations use colour to communicate meaning, make them legible in both themes and do not rely on colour alone to convey important information.

## 20.5 Accessibility and usability

Both themes must meet applicable accessibility requirements, including readable text contrast, visible keyboard focus, understandable control states and legible disabled states. Aim for WCAG 2.2 AA contrast requirements for applicable text and interface components.

Do not use pure black and pure white everywhere by default if that produces harsh or uncomfortable interfaces; choose a considered palette that maintains strong contrast and hierarchy. Do not make dark mode a low-contrast grey-on-grey interface.

The theme control must have an accessible name, keyboard support and a clearly communicated current selection. Do not communicate the active theme through an icon or colour alone. Respect reduced-motion preferences and avoid unnecessary animated transitions when switching themes.

## 20.6 Testing and acceptance criteria

Before release, verify all of the following:

- [ ] Light theme is complete and usable across every route and major state.
- [ ] Dark theme is complete and usable across every route and major state.
- [ ] The dark logo appears in Light mode.
- [ ] The light logo appears in Dark mode.
- [ ] Logo switching happens automatically whenever the active theme changes.
- [ ] System mode follows the operating-system preference.
- [ ] Explicit Light and Dark choices override the operating-system preference.
- [ ] The selected preference persists after refresh, navigation and a new session as designed.
- [ ] Initial rendering does not flash the wrong theme or logo unnecessarily.
- [ ] Forms, dialogs, dropdowns, tables, charts, notifications, loading states and error states work in both themes.
- [ ] Text, controls, focus indicators, icons and status indicators remain legible and accessible.
- [ ] Mobile, tablet and desktop layouts are checked in both themes.
- [ ] Browser/app icons and other relevant brand assets are checked in their actual target environments.
- [ ] Automated tests cover theme selection, persistence, system preference handling and logo-variant selection where practical.

A theme is not complete merely because the background changes. The entire interface, its assets and its interaction states must respond correctly.

## 20.7 Owner inputs and cost transparency

If the owner has not supplied approved light and dark logo assets, record this in the Missing Project Information Register and ask for the required artwork or explicit approval to create a matching variant. Do not block unrelated planning unnecessarily, but do not falsely mark brand-asset integration as complete.

Prefer built-in framework and CSS capabilities for theme support. Before introducing a paid theme library, asset service or other recurring-cost dependency, explain its cost, free-tier limits and alternatives, and obtain the owner's approval in accordance with the cost-transparency rules in this masterfile.

## 20.8 Final non-negotiable rule

Every project MUST ship with a complete Light theme and Dark theme, a usable Light/Dark/System preference control, persistent theme selection, and automatic theme-aware logo switching. The dark logo belongs on light backgrounds; the light logo belongs on dark backgrounds. This requirement must be included in the PRD, design brief, implementation plan, development tasks and release acceptance checklist from the beginning.

---

**End of Theme & Branding Module — Author: Douglas Kowo**

# 21. SECURITY MODULE: MASS ASSIGNMENT, SHIELD 27 AND THE SEVEN-DOOR LOCK

## 21.1 Purpose and hierarchy

This module consolidates the security lessons from Reels #9, #11, #15 and #17. The SHIELD 27 checklist is the principal pre-launch security gate. The mass-assignment and seven-door sections explain common attack paths and provide focused regression tests; they do not create competing launch gates.

**LAUNCH BLOCKER:** No production launch is approved until every applicable SHIELD 27 control is marked **Verified**, every unresolved finding is documented and accepted by the owner with a justified risk decision, and a written report is delivered. A tool must never claim 27/27 merely because it generated code or ran a superficial scan. If a control is not applicable, explain why and record it as N/A with evidence rather than silently counting it as passed.

Save the reusable checklist and prompt in the project root as `security-prompt.md`. Keep it version-controlled, but never put credentials, live secrets, private customer data or exploit-ready production data in it. The project-specific security report should record date, commit/deployment version, scope, tests, findings, fixes, verification evidence, open risks and owner decisions.

## 21.2 Mass assignment — never trust the request body

Mass assignment occurs when a server accepts client-supplied fields and blindly maps them into privileged database properties. An attacker may attempt to submit fields such as `role`, `isAdmin`, `is_admin`, `plan`, `isPremium`, `balance`, `userId`, `ownerId`, `isVerified`, `createdAt` or other server-controlled values.

**Non-negotiable implementation rule:** Never pass an untrusted request body wholesale into an ORM create/update operation. Avoid patterns such as `create(req.body)`, `update(req.body)`, `Object.assign(record, req.body)` or equivalent spread-based assignment of untrusted input.

Use explicit, endpoint-specific allowlists / validated input DTOs and map accepted values into the database model deliberately. The server must enforce the allowlist at runtime; a TypeScript interface or DTO declaration that is not actually validated and applied does not protect the endpoint.

- Signup accepts only the fields needed to register an account, such as validated name, email and password. Hash the password before storage. The server sets the initial role and account status itself (for example, `role = "user"`); client-supplied role, plan, verification, balance or ownership fields are ignored or rejected.
- Profile updates accept only fields the user is allowed to change. A user must not be able to change their own role, account status, subscription entitlement, balance, owner ID or verification status.
- Administrative changes use separate privileged endpoints, server-side authorization, explicit permission checks, audit logging and reauthentication for sensitive actions.
- Apply the same discipline to settings, orders, posts, files, invoices, payments, memberships and every other write endpoint.
- Prefer rejecting unexpected privileged fields with a safe validation error where that improves visibility; otherwise strip them safely. Do not rely on a client-side blocklist. An allowlist is the primary control; a blocklist is only supplementary defence.

**Regression tests:** For every write endpoint, submit otherwise-valid input with injected privileged fields (for example `isAdmin: true`, `role: "admin"`, `plan: "pro"`, `balance: 100000`, or another model-specific protected field). Confirm that the request is rejected or the protected fields are ignored and that the stored record remains correct. Test nested objects and arrays as well as top-level properties. Verify both the database state and the resulting permissions.

## 21.3 The seven-door app-heist review

Review these seven common exposure paths before launch and after significant code or configuration changes:

1. **Browser visibility:** Treat all frontend JavaScript, HTML, network requests, public configuration and assets as public. Never put secrets, privileged business rules, private prompts or credentials in browser code. Inspect production network traffic and built assets.
2. **Exposed keys:** Keep API keys and secrets server-side in deployment secret management. Search the current repository and full Git history. If a key was exposed, revoke/rotate it at the provider; deleting it from the latest commit is not sufficient.
3. **Database access:** Enable and test database authorization, including row-level security (RLS) where supported and appropriate. Every tenant/user table must have policies that enforce the intended ownership and tenant boundary. Test direct API/database access, not only the UI. A database with RLS enabled but permissive or incorrect policies is still vulnerable.
4. **IDOR / broken object-level authorization:** On every invoice, order, file, message, booking, user or other object endpoint, verify on the server that the authenticated principal is entitled to access that exact record. Return an appropriate denial when ownership/permission fails. Random UUIDs can make guessing harder but do not replace authorization checks.
5. **Admin access:** Protect every admin page and every admin API independently with server-side authentication, role/permission checks and least privilege. Hiding a link, using an obscure URL or checking a role only in frontend code is not security.
6. **Abuse and resource exhaustion:** Rate-limit authentication, signup, password reset, search, expensive APIs and AI/credit-consuming actions. Add appropriate bot controls, email verification and per-account/IP/device/tenant quotas where justified. CAPTCHA is a risk-based layer, not a substitute for authorization or rate limiting. Set explicit free-credit budgets and abuse alerts.
7. **Webhook authenticity:** Verify each payment/provider webhook using the provider's documented signature verification process and the raw request body where required. Reject missing/invalid signatures, protect against replay with event IDs/idempotency, and verify payment amount, currency, customer, order and status server-side before granting entitlements.

Do not treat the illustrative numbers in social-media examples (such as a fixed request limit, a particular number of signup attempts, or a stated breach cost) as universal settings or guaranteed outcomes. Derive limits from the threat model, provider limits, normal traffic, endpoint cost and monitoring data.

## 21.4 SHIELD 27 — mandatory security launch checklist

Complete each check for the actual architecture. Record **Fixed / Open / Verified** status, test evidence and the responsible person. A code change is not proof that a security control works.

1. **Authentication:** Use a maintained authentication solution or a reviewed implementation. Verify passwords on the server; protect registration, login, recovery and session issuance. Apply secure account recovery and appropriate MFA, especially for administrators.
2. **Server-only secrets:** Keep provider keys and private credentials on trusted server infrastructure. Never expose them in frontend bundles, browser storage, source maps, public repositories or client-visible environment variables.
3. **Database authorization and RLS:** Enable and test RLS or equivalent database-level controls on every relevant user/tenant table. Verify that one user or tenant cannot read or modify another's rows, including through direct API calls and joins.
4. **HTTPS:** Enforce HTTPS for the production site and APIs; redirect HTTP to HTTPS and configure TLS correctly. Use HSTS after confirming HTTPS is correctly deployed across the intended domain/subdomains.
5. **Password storage:** Store passwords only as strong, salted, adaptive password hashes. Prefer Argon2id with parameters appropriate to the deployment; a properly configured bcrypt implementation may be an acceptable compatibility alternative. Never encrypt passwords reversibly or store plaintext. Use a maintained library.
6. **Server-side validation:** Validate type, shape, length, range, ownership, state transitions and business rules on the server. Frontend validation is only a usability aid.
7. **XSS prevention:** Use context-appropriate output encoding and safe rendering. Sanitize only where intentionally accepting supported HTML. Avoid unsafe DOM injection and review Content Security Policy as defence in depth.
8. **Security logging and alerting:** Log relevant authentication failures, privilege changes, suspicious access and sensitive administrative actions without logging passwords, tokens, full payment credentials or unnecessary personal data. Alert thresholds must be risk-based and avoid exposing log data.
9. **Admin authorization:** Enforce server-side authorization for every admin route and API. Apply least-privilege roles and audit sensitive operations.
10. **Parameterized database access:** Use parameterized queries or safe ORM query construction. Never concatenate untrusted input into SQL or other executable query languages.
11. **Environment variable exposure:** Keep secrets out of all client-exposed configuration. In Next.js, variables prefixed `NEXT_PUBLIC_` are public; other frameworks have their own public-prefix/build-time exposure rules. Verify the actual production bundle.
12. **Rate limiting:** Apply endpoint-specific rate limits to login, signup, password reset, APIs, expensive operations and AI usage. Return appropriate throttling responses and monitor abuse. Choose limits from measured traffic and risk, not a universal copied number.
13. **CORS:** Allow only the origins actually required by the application and configure credentials carefully. CORS is a browser policy, not authentication or an API firewall; every API still needs authorization.
14. **Security headers:** Configure suitable Content Security Policy, HSTS, frame protections (`frame-ancestors` and/or compatible anti-framing headers), `X-Content-Type-Options: nosniff`, Referrer-Policy and other headers appropriate to the app. Test compatibility rather than blindly copying a policy that breaks the product.
15. **Session cookies:** For cookie-based sessions, use `HttpOnly`, `Secure` in production and an appropriate `SameSite` setting, with correct domain/path/expiry. Rotate session identifiers after authentication/privilege changes and revoke sessions on logout, password reset or compromise as appropriate.
16. **CSRF:** Protect state-changing requests when the authentication architecture is susceptible to CSRF (especially cookie-based sessions). Use an appropriate token/origin-check strategy and SameSite cookies as defence in depth. Do not apply a token mechanically to architectures where it is not the relevant control; document the reasoning.
17. **Password reset:** Use cryptographically random, single-use, short-lived reset tokens; store them safely (prefer hashes), invalidate them after use and avoid account enumeration. A 15-minute expiry is a reasonable starting policy, not a universal legal or technical requirement; set a suitable lifetime for the risk and user experience.
18. **File uploads:** Allow only required file types and sizes. Validate actual content/MIME signatures, not just filenames/extensions; generate safe storage names; store outside executable web roots; prevent script execution; consider malware scanning and private access controls. Never permit executable uploads such as PHP, JavaScript or shell scripts unless a narrowly justified, isolated use case has been security-reviewed. JPG/PNG/PDF and a 5 MB cap are examples, not universal requirements.
19. **Server-side pricing and entitlements:** Retrieve authoritative prices, discounts, tax, balances, plan status and entitlements from trusted server/database/provider sources. Never accept a browser-submitted price or `isPro` flag as proof of payment or entitlement.
20. **Production error handling:** Disable development/debug mode in production. Return safe, generic errors to users; keep detailed diagnostics in access-controlled logs with secrets and personal data redacted. Never expose stack traces, source paths, environment variables, secret keys or database connection strings.
21. **Dependency hygiene:** Audit dependencies and runtime versions using the package manager and relevant scanners. Patch exploitable vulnerabilities, prioritising severity and reachability; test upgrades and remove abandoned or vulnerable packages.
22. **Unused dependencies:** Remove packages and services that are not needed. Review transitive dependencies and lockfiles; do not remove a package blindly if it is required by the build or runtime.
23. **Private-file exposure:** Verify that `.env`, `.git`, database dumps, backups, private storage, debug endpoints, source maps and deployment artefacts cannot be downloaded publicly. Test actual deployed paths and storage permissions. A 404 is not the only acceptable response; access must be denied and no sensitive content returned.
24. **Git-history secret scan:** Scan the complete repository history, not only the current working tree. Use a maintained tool such as **gitleaks** and configure appropriate CI checks. Treat any detected live credential as compromised until verified otherwise.
25. **Secret rotation:** Revoke and replace every exposed live key/token/password at its issuing provider. Check logs and usage for abuse, update deployment secret stores, redeploy safely and verify that the old credential no longer works.
26. **Security review:** Run a structured security review of the final code, configuration, infrastructure and threat model. AI review and automated scanners are useful aids, not substitutes for specialist testing where risk warrants it.
27. **Verification and report:** Retest every fix, including negative/abuse cases. Deliver a report with three explicit status columns or labels — **Fixed**, **Open**, **Verified** — plus totals (27 checks, number fixed, number open, number verified), evidence, residual risks and owner decisions. A check is Verified only after an appropriate test or inspection demonstrates the control.

## 21.5 Required security regression tests

At minimum, automate tests for:

- Mass-assignment attempts on every write endpoint, including nested payloads.
- Cross-user and cross-tenant access to records, files, invoices, messages and exports.
- Direct requests to admin APIs while unauthenticated and as a normal user.
- Invalid, missing, replayed and duplicate payment webhooks.
- Tampered prices, plan flags, credits, balances and ownership fields.
- Login/signup/reset throttling and abuse of free AI credits.
- Invalid upload types, spoofed MIME types, oversized files and executable content.
- Production error responses and public access to sensitive files/source maps.
- Secret scanning across all Git history and CI checks preventing future accidental commits.

Run the SHIELD 27 gate before launch, after major architecture/security changes, and after AI-generated changes that touch authentication, authorization, database access, payments, uploads, secrets, admin functions or deployment configuration. For smaller changes, run the relevant regression suite and the project's normal CI security checks. Do not claim that every trivial text change requires a complete penetration test; scope testing proportionately while retaining the full pre-launch gate.

## 21.6 Required copy-paste security prompt

> Review this project against the SHIELD 27 checklist in `security-prompt.md`. First map the architecture, data flows, trust boundaries, authentication, authorization, database policies, APIs, file storage, payment/webhook flows, secrets and deployment configuration. Inspect every write endpoint for mass assignment and never trust a client-supplied role, plan, balance, price, verification state or owner ID. Check the seven-door review and all 27 SHIELD controls. For each finding, give severity, affected file/route/resource, exploitability, impact and a safe remediation. Fix issues only where the intended behaviour is clear; ask before destructive or business-policy changes. Add automated negative tests, run the relevant test suite and security scanners including gitleaks over Git history. Do not expose or print secret values. Produce a report with Fixed / Open / Verified status, counts, test evidence, residual risks and owner actions. Never claim launch-ready or 27/27 verified without evidence. Do not weaken existing tenant isolation, RLS, authentication or authorization while fixing another issue.

## 21.7 Accuracy and risk notes

- RLS must be enabled **and correctly configured**. A blanket rule that every table permits only `user_id = auth.uid()` may be wrong for public catalogues, shared resources, service tables or multi-tenant role models. Define policy by data classification and intended access.
- Not every API route must require sign-in: public catalogue, health, login, signup and other intentionally public routes may exist. Every route must have an explicit access classification and least-privilege controls.
- CORS restrictions do not stop curl, scripts or direct API calls. They do not replace authentication, authorization, CSRF protection or rate limits.
- UUIDs reduce easy enumeration but do not prevent IDOR without server-side object authorization.
- Source-map suppression, comment stripping and removing debug logs reduce accidental disclosure and reconnaissance. They do not make frontend code secret; anything shipped to the browser can be inspected.
- Security scanners and AI reviews cannot prove an application is secure. Higher-risk systems require independent review and penetration testing proportionate to their exposure and impact.

# 22. TECHNOLOGY STACK: COST-AWARE FREE-TIER FIRST APPROACH

## 22.1 Default candidate stack — not a mandatory vendor lock-in

For a new project, evaluate this candidate stack first where it fits the architecture and the service is available to the project owner:

- **Frontend and preview deployments:** Vercel.
- **Always-on server/backend candidate:** Oracle Cloud Infrastructure (OCI) Compute.
- **PostgreSQL candidate:** Neon.
- **Transactional email candidate:** Resend.
- **DNS, CDN, HTTPS and edge protection candidate:** Cloudflare.
- **Uptime monitoring candidate:** UptimeRobot.

This is a shortlist to evaluate, not a universal default that must be used for every app. Select architecture based on workload, reliability, data residency, latency, support, team skills, provider terms, compliance, operational burden and total cost. A single platform or managed backend may be simpler and safer for some projects.

## 22.2 Free-tier verification rules

Before adopting any service as a free-tier dependency, verify all of the following from the provider's current official pricing, terms and documentation:

1. It has an ongoing free tier, not merely a time-limited trial.
2. The free allowance is expected to cover the planned usage for at least the next 12 months, based on a documented usage estimate; this is a planning test, not a provider guarantee.
3. HTTPS/TLS is included wherever the service is public-facing or handles sensitive traffic.
4. The account can be created and used from the owner's country and payment/account-verification requirements are understood.
5. Usage quotas, bandwidth/egress, storage, compute hours, build minutes, email limits, database sleep/compute limits, backups, retention, support and overage behaviour are understood.
6. The service's acceptable-use terms permit the intended production workload.
7. There is a migration/export and backup plan if the free tier changes, becomes unavailable or is insufficient.

**Never promise a $0/month production bill.** Free tiers can change, be region-limited, require payment verification, impose quotas, sleep or reclaim resources, exclude backups/support, or charge for overages. Include realistic usage estimates and likely paid upgrade points. Confirm before enabling paid resources, recurring billing or usage-based features. Do not create multiple accounts or databases in ways that breach provider terms.

## 22.3 Stack-specific checks

- **Vercel:** Verify current plan limits, commercial-use eligibility, build/deployment limits, bandwidth, function/runtime limits, team-seat costs and the distinction between preview and production deployments. Preview deployments are useful for review but must not contain production secrets or real customer data unnecessarily.
- **OCI Compute:** Verify current Always Free eligibility, regional capacity, instance shape availability, ARM compatibility, boot/block storage, outbound bandwidth, account verification and reclaim/idle-resource terms. Do not rely on a social-media claim that a specific instance shape or quantity is guaranteed forever. Plan patching, firewalling, backups and monitoring for self-managed servers.
- **Neon:** Verify current free compute/storage/branch limits, project/database limits, autosuspend behaviour, connection limits, backup/restore capabilities, region choices and data-processing terms. Separate databases do not automatically guarantee application-level tenant security.
- **Resend:** Verify current monthly email quota, daily sending limits, domain verification, deliverability requirements, permitted use, regional availability and overage behaviour. Configure SPF, DKIM and DMARC where appropriate; transactional email still needs consent/legal review where messages are marketing.
- **Cloudflare:** Verify which DNS, proxy, TLS, WAF, DDoS and rate-limiting features are included in the selected plan and which have limits or paid tiers. Cloudflare does not eliminate the need to secure the origin server, application or database.
- **UptimeRobot:** Verify current check intervals, monitor counts, alert channels, retention and free-plan limitations. Monitoring detects symptoms; it does not automatically repair outages.

## 22.4 Preview and production discipline

Use preview deployments to review UI, flows and changes before production. Keep separate development, preview/staging and production environments. Use separate credentials and databases where practical. Never seed previews with live personal data unless a lawful, secured, minimised process has been approved. Production deployments require tests, migrations, backups, rollback plans and the SHIELD launch gate.

## 22.5 Free developer tools directory

A curated public directory such as **Free for Developers** can be used to discover candidates across hosting, APIs, analytics, email, storage, databases, monitoring, testing and CI/CD. Treat directory entries as leads, not guarantees. Verify every service directly with its official provider before selection. Record the date checked, source URL, plan, limits, region availability, commercial-use terms and likely upgrade trigger in the project's technology/cost register.

# 23. PERFORMANCE ENGINEERING: THE SPEED FIVE

## 23.1 Required performance review

After the first working implementation, profile the app on representative low- and mid-range mobile devices, constrained networks and realistic datasets. Apply the Speed Five where relevant:

1. **Find and fix N+1 queries:** Inspect query traces and ORM behaviour. Use joins, eager loading, batching or redesigned queries where they reduce unnecessary round trips without creating huge joins or over-fetching. Add tests or query-count monitoring for critical pages.
2. **Add evidence-based indexes:** Index columns used frequently in filters, joins, ordering and uniqueness constraints when query plans and workload justify them. Inspect `EXPLAIN` / `EXPLAIN ANALYZE` and write overhead. Do not index every suggested column blindly; excessive indexes increase storage and slow writes.
3. **Cache suitable stable data:** Cache genuinely reusable, slowly changing data such as public settings, navigation, category lists or published content. Define TTL, invalidation, cache keys, tenant boundaries and stale-data behaviour. Do not share private user data across users/tenants or cache sensitive responses publicly. Frequently changing carts, live bookings and account-specific data need deliberate cache design, not a blanket prohibition.
4. **Lazy-load below-the-fold media:** Use responsive image formats/sizes, dimensions to prevent layout shift, compression and lazy loading for off-screen images/iframes. Do not lazy-load the primary above-the-fold/LCP image when doing so would delay the main content.
5. **Optimistic UI where safe:** For reversible, low-risk actions such as likes, follows, saves or simple toggles, update the UI immediately and reconcile with the server. Roll back on failure, show an understandable error and prevent duplicate submissions. For payments, destructive actions, bookings, inventory or other high-impact operations, use explicit pending/confirmed states and server authority rather than pretending success.

## 23.2 Performance targets and measurement

Aim for a fast first usable screen on mobile and minimise unnecessary data transfer, especially for users on constrained networks. A sub-one-second load is an aspiration for suitable pages and test conditions, not a universal launch criterion or a guarantee. Measure real-user performance and lab performance separately. Use Core Web Vitals and page-specific budgets, including LCP, INP, CLS, TTFB, JavaScript size, image weight, API latency and database query performance. Record device, network, cache state, region and test conditions with each result.

Prioritise user-visible bottlenecks rather than blindly applying every optimisation. Re-test after each change to ensure that performance improvements have not damaged correctness, security, accessibility or reliability. Explain any new paid cache, CDN, monitoring or database service and its cost before adoption.

## 23.3 Copy-paste performance prompt

> Profile this application before optimising it. Identify the slowest user journeys, largest assets, slow API calls and expensive database queries. Find N+1 patterns and fix them with appropriate joins, batching or eager loading. Recommend indexes based on actual query plans and workload, not guesswork. Cache only data with a defined freshness and tenant-safe invalidation strategy. Optimise responsive images and lazy-load off-screen media without delaying the primary content. Use optimistic UI only for safe reversible actions and implement rollback/error handling. Measure before and after on representative mobile devices and constrained networks. Report actual results, test conditions, regressions, costs and remaining bottlenecks; do not invent speed improvements or promise a universal sub-one-second load.

# 24. ANTI-CLONE AND INTELLECTUAL PROPERTY PROTECTION

## 24.1 Objective and limits

The objective is to protect confidential business logic, credentials, private data, paid entitlements, prompts, brand assets and proprietary implementation details, and to make unauthorised copying/scraping more difficult. No checklist can make a public web application impossible to copy. A visitor can observe its visible interface and reproduce similar behaviour. Protect the parts that can legitimately and technically remain private; do not claim that obfuscation prevents copying.

## 24.2 Anti-clone controls

1. Keep confidential business rules, pricing calculations, scoring algorithms and privileged decisions on the server where secrecy or enforcement matters. The browser may send inputs and display the result. Do not move ordinary presentation logic to the server without a reason.
2. Enforce subscriptions, paid features, credits and entitlements on the server on every protected operation. Verify current payment/subscription state from trusted records/provider events; never trust a browser flag.
3. Keep private system prompts, internal agent instructions and provider credentials on the server. Do not place them in frontend bundles or public config. Assume user-facing prompts and model outputs can be inferred or extracted to some degree; avoid putting critical secrets in prompts.
4. Keep API keys and tokens out of frontend code and Git. Scan repository history and rotate exposed credentials.
5. Do not publish production source maps if they reveal sensitive source structure or implementation details. Prefer private error-monitoring uploads or access-controlled maps. Source maps are not themselves credentials, and hiding them does not secure client-side logic.
6. Remove accidental debug output and internal notes from production. Ensure logs do not expose user data or secrets. Comments and minification are not security boundaries.
7. Do not ship unreleased features or admin functionality merely hidden with CSS. Use server-side feature flags/authorization and ensure unlaunched code/data is not exposed to clients unnecessarily.
8. Classify every API route as public, authenticated, role-restricted or internal. Protect routes according to their purpose; not every route must require sign-in, but no route may be accidentally exposed. Enforce authorization on the server.
9. Rate-limit and monitor API access to reduce abuse and scraping. Use endpoint-specific quotas and anomaly detection. A copied fixed rate such as 60 requests/minute is not universally appropriate.
10. Paginate and cap list responses. Set maximum page sizes and query-cost limits based on the use case; a limit of 25 rows can be a starting example, not a universal constant. Apply access control to every page and export.
11. Keep internal API documentation and operational runbooks behind team access. Public API documentation may be published intentionally, with only public endpoints and safe examples.
12. Publish accurate Terms of Service and acceptable-use rules covering prohibited unauthorised scraping, copying, reverse engineering or misuse where legally enforceable. Terms do not technically stop scraping and do not automatically create a valid takedown right in every jurisdiction.
13. Use appropriate copyright notices for original code, text, graphics and other protectable works. A notice helps communicate a claim but does not create ownership of ideas or guarantee a dispute outcome.
14. Preserve dated Git commits, release tags, design records, contracts and development evidence. Git timestamps can be useful evidence but are not conclusive proof of authorship or ownership on their own.
15. Search relevant trademark registers and conduct clearance before adopting a brand name. Trademark registration is jurisdiction-specific and protects qualifying brand identifiers, not the underlying app idea or general functionality.

## 24.3 Rebuild test

After the anti-clone controls are applied, conduct a controlled exposure review using only the public live URL and ordinary public access. Ask a fresh reviewer/agent to describe and recreate the publicly observable interface and workflows, without providing source code, credentials, private accounts, private data or access to systems they are not authorised to test. Compare what can be reproduced with what must remain protected: private business rules, provider credentials, internal prompts, private user data, admin operations and paid entitlements.

The expected result is not that an agent cannot reproduce the visible design. The test passes when confidential material and privileged capabilities are not disclosed, protected operations remain server-enforced, and public data exposure matches the intended product. Do not invite agents to attack third-party systems or access real customer accounts. Decoy code is not a substitute for security controls.

## 24.4 Legal and business protection

Review copyright, software licences, open-source obligations, contractor/employee IP assignment, confidentiality, trademarks, terms, scraping rules, consumer law and takedown procedures for the jurisdictions that matter. Do not claim ownership over third-party code, open-source components, generated assets or contractor work without confirming the applicable rights. Ask the owner for missing legal identity, business details and contact information; never invent them.

## 24.5 Copy-paste anti-clone prompt

> Review this project for accidental disclosure and unauthorised use risks. Identify all client-visible business logic, prompts, API keys, source maps, debug artefacts, hidden/unreleased features, public routes, internal docs, unbounded list endpoints and weak paid-feature checks. Move only confidential or privileged logic to the server where appropriate. Enforce entitlements and object-level authorization server-side. Add pagination, endpoint-specific rate limits and safe internal documentation access. Review Terms, copyright and trademark needs without claiming they make copying impossible. Scan current code and Git history for secrets and rotate any exposed key. Finally perform a safe public-URL rebuild/exposure test and report what is publicly reproducible versus what remains protected. Do not use credentials, private data or unauthorised access during the test.

# 25. UI / UX: SIDE NAVIGATION PATTERNS

## 25.1 Choose navigation deliberately

Do not accept a framework's default hamburger/sidebar without considering the product, device, user frequency, information architecture and accessibility. Choose one coherent primary navigation pattern for the product shell; responsive adaptations are allowed where they preserve the same information architecture. Do not mix unrelated patterns page by page without a clear reason.

1. **Overlay drawer:** Slides over the page while the underlying page remains in place. Close by selecting a destination, tapping the backdrop or using a clearly labelled close control. Suitable for simple apps and mobile navigation.
2. **Push drawer:** Opens while shifting the page to create space. Useful for desktop dashboards where preserving page context matters. On small screens, adapt to an overlay if pushing makes the content cramped.
3. **Reveal:** The page scales or shifts back to reveal a menu underneath. Use sparingly for branded/premium experiences; respect reduced-motion preferences and avoid disorienting effects.
4. **Icon rail:** A persistent narrow navigation rail with icons and accessible labels/tooltips. Suitable for frequently used desktop tools and dashboards. Do not make icons ambiguous or inaccessible.
5. **Expanding rail:** Starts compact and expands to show labels on hover, focus or explicit tap. Suitable for space-constrained desktop tools. It must work with keyboard and touch, not hover alone.
6. **Accordion navigation:** Groups related pages and expands sub-items in place. Suitable for products with many related sections. Keep the active location visible and avoid deeply nested trees.
7. **Two-level navigation:** A section list and a second pane showing pages in the selected section. Suitable for complex products with many sections and sub-pages. Provide clear selected states and mobile adaptation.
8. **Floating panel:** A separated floating navigation card with clear spacing and a backdrop/close behaviour appropriate to the layout. Suitable for lighter, minimal interfaces; ensure it does not obscure essential content or controls.

## 25.2 Selection guidance

- Simple mobile app or local-business product: usually start with Overlay.
- Desktop dashboard used throughout the day: consider Icon Rail or Expanding Rail.
- Strongly branded/premium experience: consider Reveal or Floating only if motion and layout improve the experience.
- Complex information architecture: consider Accordion or Two-Level.
- If uncertain, use Overlay on mobile and Expanding Rail on desktop as a starting hypothesis, then validate with users and usability testing.

These are heuristics, not fixed laws. Keep navigation understandable for first-time and less technically confident users. Use clear text labels, recognisable icons and a visible current location. Do not use icon-only navigation without accessible names and a way to discover meaning. Test on narrow/low-resolution Android devices as well as desktop.

## 25.3 Interaction and accessibility requirements

- State the selected navigation pattern in the first project design brief and explain why it fits.
- Ensure keyboard navigation, focus management, Escape/backdrop closing where appropriate, semantic landmarks, accessible names, sufficient contrast and touch target sizing.
- Respect `prefers-reduced-motion`; keep transitions purposeful and performant.
- On mobile, provide an obvious open/close control and prevent the drawer from trapping users or covering critical actions unexpectedly.
- Do not let a navigation animation delay access to core content or create horizontal overflow.
- Use the project's locally bundled Remix Icons as required elsewhere in this masterfile, paired with visible labels when clarity requires them.

# 26. UI / UX: REMOVE AI SLOP FROM PASSWORD CREATION

## 26.1 Design objective

Password creation should feel calm, clear and secure. Do not ship a noisy screen that displays a wall of red failure marks before the user has interacted, adds unnecessary fields or relies on a simplistic strength label. Security must remain strong while the interface reduces avoidable friction.

## 26.2 Required principles

1. **One password field by default:** Avoid a duplicate confirmation field when the product can safely use a show/hide control, inline validation and password-manager support. If a second confirmation is justified by a specific high-risk workflow or user research, document the reason.
2. **Reward early, explain calmly:** Show concise password guidance before typing. Do not show red error states before the user has entered anything. Reveal relevant validation feedback after interaction, without shaming language.
3. **Check common/compromised passwords:** Use a reputable breached/common-password screening approach that does not unnecessarily disclose the candidate password to a third party. Never log the raw password. Keep validation privacy-preserving and explain any external check if used.
4. **Offer a secure generated password:** Provide a one-tap password generator and support password managers/autofill. Generated passwords must use a cryptographically secure random source, meet the system's policy and be copyable/revealable accessibly.
5. **Readable presentation:** Where helpful, display generated random passwords in visual groups for easier transcription, without changing the actual password or inserting separators that alter it unexpectedly. Also offer memorable passphrases generated from a sufficiently large random word list; do not use a fixed example phrase as a real credential.
6. **Integrated strength feedback:** Provide accurate, understandable feedback without relying solely on colour or a decorative meter. A border or progress indicator may reinforce status, but text and accessible status announcements must communicate the result. Do not claim a password is strong based only on uppercase/number/symbol composition.
7. **Smooth show/hide interaction:** Provide a standard accessible show/hide control. Animation between masked and visible text is optional; never sacrifice legibility, performance, accessibility or security for a morph effect.
8. **Optional sensory feedback:** A subtle success sound may be offered only when appropriate and must never be the sole signal. Respect muted-device settings and user preferences; default to no unexpected sound.
9. **Visual personality without privacy theatre:** A frosted/glass treatment or playful character/eyes may be used if it suits the brand and accessibility. Do not imply that decorative eyes or visual effects actually detect shoulder-surfing or protect the password. Never send password contents to an animation, analytics or third-party service.

## 26.3 Password policy accuracy

Do not impose arbitrary composition rules solely because a template says “one uppercase, one number and one symbol.” Follow current authoritative password guidance appropriate to the system, prioritise sufficient length, block known-compromised/common passwords, allow password managers and paste, avoid needless periodic changes, and use rate limiting/MFA and secure recovery. Set policy according to the authentication provider, threat model and applicable requirements. Password feedback must not reveal whether another person's account exists.

## 26.4 Accessibility, privacy and testing

- Label the field and controls programmatically; support keyboard, screen readers, zoom and mobile autofill.
- Ensure show/hide does not clear the field or move focus unexpectedly.
- Ensure password generation is secure, the user can retain/copy it, and it is not automatically submitted without consent.
- Test common/compromised passwords, long passphrases, Unicode support where appropriate, paste, password managers, failed submissions, network failure and account creation errors.
- Never place raw passwords in logs, analytics, URLs, crash reports or client-side persistence beyond the required in-memory form handling.

# 27. UI / UX: HICK'S LAW AND DECISION SIMPLICITY

## 27.1 Core rule

Apply Hick's Law as a design heuristic: increasing the number and complexity of choices can increase decision time and cognitive effort. Do not interpret it as proof that every screen should have exactly one control. Users still need meaningful choices where the task requires them. The objective is to make the next useful action obvious and reduce irrelevant decisions.

**Launch review:** Every key screen must have a clearly identifiable primary action appropriate to the user's current task. If a screen presents many equally prominent actions, unrelated options or controls that cannot yet be used, redesign its hierarchy before release.

## 27.2 Five design rules

1. **One obvious primary action per task/screen:** Make the main next step visually clear. A checkout page's primary action may be “Place order”; a signup page's may be “Create account”. Do not force one primary action where the screen genuinely supports multiple equally important user goals; instead group or clarify the choices.
2. **Visual hierarchy:** Give the primary action stronger visual prominence than secondary actions. Use the established design system's primary colour, size and contrast; do not prescribe orange or any single colour universally. Secondary actions may be text links or quieter buttons, but must remain discoverable and accessible.
3. **Progressive disclosure:** Hide genuinely advanced or infrequently used options behind clear “Advanced” or “More options” controls. Do not hide essential terms, costs, privacy choices, accessibility controls or information users need to make an informed decision.
4. **Avoid competing primary buttons:** Do not style two unrelated actions as equally dominant when one is clearly the expected next step. If users must choose between two legitimate plans or outcomes, present the trade-offs clearly rather than disguising one choice.
5. **Contextual relevance:** Show controls when they are useful. For example, an empty inbox should explain that it is empty and offer a relevant next step; bulk archive/delete controls need not dominate an empty state. Do not remove necessary controls merely because they are not currently active; use disabled states and explanations when discoverability matters.

## 27.3 Information architecture and choice limits

Use navigation and page structure to reduce cognitive load. A compact set of clear top-level destinations is often better than a long flat list, but there is no universal maximum of five or six items. Group related destinations, use labels users understand, provide search when appropriate, and preserve predictable navigation. Do not hide essential features simply to achieve an arbitrary item count.

Use chunking, sensible grouping, progressive disclosure and plain language. Distinguish primary, secondary and destructive actions. Confirm high-impact destructive operations and provide undo where safe. Empty, loading, error and success states should each present the most relevant next action.

## 27.4 Usability validation

Review at least the home/dashboard, core task, checkout/payment, settings and empty states. Ask representative users to complete key tasks and observe hesitation, misclicks, backtracking and abandonment. Test with small screens and assistive technology. Use analytics only with appropriate privacy safeguards. Do not treat Hick's Law as a guarantee that a particular button hierarchy will increase conversion.

## 27.5 Copy-paste Hick's Law prompt

> Review the application's key screens using Hick's Law and cognitive-load principles. Identify the user's main task on each screen, make the next appropriate action obvious, distinguish primary from secondary actions, progressively disclose advanced options, remove or de-emphasise irrelevant controls and improve empty states. Do not force exactly one action where users genuinely need a choice, hide material information or make secondary options inaccessible. Review Home, Dashboard, core workflow, Checkout and Settings. Show before/after recommendations, explain trade-offs and validate on mobile and desktop.

# 28. CONSOLIDATED CHANGE CONTROL FOR THESE NEW RULES

The following standards are now part of the reusable project workflow:

- Security: SHIELD 27 is the principal pre-launch security gate; mass-assignment tests and the seven-door review are included within it. Reel #17's additions are merged here: `security-prompt.md`, Argon2id preference, gitleaks, safer upload validation, debug-off requirements and Fixed / Open / Verified reporting.
- Cost: evaluate the Vercel / OCI / Neon / Resend / Cloudflare / UptimeRobot candidate stack, but never assume the full production system is guaranteed to cost $0.
- Performance: run the Speed Five where relevant and measure actual outcomes under representative conditions.
- IP protection: apply the anti-clone controls and safe rebuild/exposure test, while acknowledging that public interfaces can be copied and no method makes copying impossible.
- Navigation: deliberately choose and test a side-navigation pattern rather than accepting an unexamined default.
- Password UX: use humane, accessible password creation without weakening password security or relying on decorative gimmicks.
- Cognitive load: give each screen a clear task and primary action, while preserving meaningful user choice and required disclosures.

These requirements supplement the earlier masterfile sections. Where two rules overlap, apply the stricter security/privacy requirement and the more accurate, evidence-based implementation. Project-specific architecture, law, accessibility needs, provider terms and owner decisions take precedence over generic examples.

**Author: Douglas Kowo**

**End of Reels #9–#18 Integration Module.**
