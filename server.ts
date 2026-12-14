import 'dotenv/config';
import express, { Request, Response } from 'express';
import fs from 'fs';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  priority: string;
  changefreq: string;
  label: string;
}

const PUBLIC_SEO_ROUTES: RouteSeoMeta[] = [
  {
    path: '/',
    title: 'MedFlow ZW — Zimbabwe Healthcare EHR, Clinic & Patient Portal',
    description:
      'Connect Zimbabwean hospitals, clinics, pharmacies, labs, and patients with unified EHR, dual-currency USD/ZiG billing, offline sync, and HL7 FHIR referrals.',
    priority: '1.0',
    changefreq: 'daily',
    label: 'MedFlow ZW Platform Home',
  },
  {
    path: '/patients',
    title: 'Patient Registration & Health Portal | MedFlow ZW',
    description:
      'Create your MedFlow ZW patient account to view visits, prescriptions, lab results, medical bills, and inter-facility sharing consent across Zimbabwe.',
    priority: '0.9',
    changefreq: 'weekly',
    label: 'Patient Sign-Up & Health Portal',
  },
  {
    path: '/hospitals',
    title: 'Hospital & Clinic Onboarding & Staff Access | MedFlow ZW',
    description:
      'Super Admin hospital registration, verified handler governance, and private email login link onboarding for Zimbabwean clinics, pharmacies, and laboratories.',
    priority: '0.9',
    changefreq: 'weekly',
    label: 'Hospitals & Clinical Staff Access',
  },
  {
    path: '/interoperability',
    title: 'HL7 FHIR Referrals, Offline Sync & Audit | MedFlow ZW',
    description:
      'Explore HL7 FHIR R4 patient referrals, offline clinic continuity, MCAZ-aligned pharmacy ledgers, and immutable break-glass audit governance on MedFlow ZW.',
    priority: '0.8',
    changefreq: 'weekly',
    label: 'HL7 FHIR & Offline Interoperability',
  },
  {
    path: '/about',
    title: 'About MedFlow ZW — Healthcare Infrastructure by Douglas Kowo',
    description:
      'MedFlow ZW is a Zimbabwean digital health platform founded by Douglas Kowo to unify public hospitals, private clinics, pharmacies, laboratories, and patients.',
    priority: '0.8',
    changefreq: 'monthly',
    label: 'About MedFlow ZW & Douglas Kowo',
  },
];

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeXml(input: string): string {
  return escapeHtml(input);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function resolveBaseUrl(req: Request): string {
  const configured = process.env.APP_URL?.trim();
  if (configured && configured !== 'MY_APP_URL') {
    try {
      const parsed = new URL(configured);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return configured.replace(/\/+$/, '');
      }
    } catch {
      // fall through to request host
    }
  }
  const forwardedHost = req.get('x-forwarded-host');
  const host = forwardedHost || req.get('host') || `localhost:${PORT}`;
  const proto = req.get('x-forwarded-proto') || req.protocol || 'http';
  return `${proto}://${host}`;
}

function verifySameOrigin(req: Request): boolean {
  if (req.get('x-requested-with') !== 'MedFlowZW') {
    return false;
  }
  const origin = req.get('origin');
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host;
    const expectedHosts = [req.get('x-forwarded-host'), req.get('host')].filter(Boolean);
    if (process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL') {
      try {
        expectedHosts.push(new URL(process.env.APP_URL).host);
      } catch {
        // ignore invalid APP_URL
      }
    }
    return expectedHosts.includes(originHost);
  } catch {
    return false;
  }
}

function getMailProvider(): 'resend' | 'smtp' | 'none' {
  if (process.env.RESEND_API_KEY?.trim()) return 'resend';
  if (
    process.env.SMTP_HOST?.trim() &&
    process.env.SMTP_USER?.trim() &&
    process.env.SMTP_PASS?.trim()
  ) {
    return 'smtp';
  }
  return 'none';
}

function getSearchVerificationTokens() {
  const rawGoogle = process.env.GOOGLE_SITE_VERIFICATION?.trim() ?? '';
  const googleToken = rawGoogle
    .replace(/^google-site-verification=/i, '')
    .replace(/\.html$/i, '')
    .replace(/^google/i, (m) => (rawGoogle.toLowerCase().endsWith('.html') ? m : m));

  const googleMetaContent = rawGoogle.toLowerCase().endsWith('.html')
    ? ''
    : rawGoogle.replace(/^google-site-verification=/i, '');

  const bingToken = process.env.BING_SITE_VERIFICATION?.trim() ?? '';
  return { rawGoogle, googleToken, googleMetaContent, bingToken };
}

function applySeoToHtml(html: string, req: Request): string {
  const baseUrl = resolveBaseUrl(req);
  const cleanPath = req.path === '/' ? '/' : req.path.replace(/\/+$/, '');
  const matchedRoute = PUBLIC_SEO_ROUTES.find((r) => r.path === cleanPath) ?? PUBLIC_SEO_ROUTES[0];
  const canonicalUrl = `${baseUrl}${matchedRoute.path}`;
  const isPrivateInvite = typeof req.query.invite === 'string' && req.query.invite.trim().length > 0;

  const { googleMetaContent, bingToken } = getSearchVerificationTokens();
  const verificationTags: string[] = [];
  if (googleMetaContent) {
    verificationTags.push(`<meta name="google-site-verification" content="${escapeHtml(googleMetaContent)}" />`);
  }
  if (bingToken) {
    verificationTags.push(`<meta name="msvalidate.01" content="${escapeHtml(bingToken)}" />`);
  }

  let updated = html.replace(/https:\/\/medflow\.zw/g, baseUrl);

  updated = updated.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(matchedRoute.title)}</title>`
  );
  updated = updated.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/i,
    `<meta name="description" content="${escapeHtml(matchedRoute.description)}" />`
  );
  updated = updated.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:title" content="${escapeHtml(matchedRoute.title)}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:description" content="${escapeHtml(matchedRoute.description)}" />`
  );
  updated = updated.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/>/i,
    `<meta name="twitter:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  updated = updated.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/i,
    `<meta name="twitter:title" content="${escapeHtml(matchedRoute.title)}" />`
  );
  updated = updated.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/i,
    `<meta name="twitter:description" content="${escapeHtml(matchedRoute.description)}" />`
  );

  if (isPrivateInvite) {
    updated = updated.replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/i,
      '<meta name="robots" content="noindex, nofollow" />'
    );
    updated = updated.replace(
      /<meta\s+name="googlebot"\s+content="[^"]*"\s*\/>/i,
      '<meta name="googlebot" content="noindex, nofollow" />'
    );
  }

  updated = updated.replace(
    '<!-- __SEARCH_VERIFICATION_META__ -->',
    verificationTags.join('\n    ')
  );

  return updated;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  // Prevent search indexing of API routes
  app.use('/api', (_req, res, next) => {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    next();
  });

  app.get('/api/email/status', (_req: Request, res: Response) => {
    const provider = getMailProvider();
    res.json({
      configured: provider !== 'none',
      provider,
    });
  });

  app.get('/api/seo/status', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req);
    const { googleMetaContent, rawGoogle, bingToken } = getSearchVerificationTokens();
    res.json({
      owner: 'Douglas Kowo',
      brand: 'MedFlow ZW',
      baseUrl,
      googleConfigured: Boolean(rawGoogle),
      googleMetaConfigured: Boolean(googleMetaContent),
      googleHtmlFile: rawGoogle.toLowerCase().endsWith('.html') ? `/${rawGoogle.replace(/^\/+/, '')}` : null,
      bingConfigured: Boolean(bingToken),
      sitemapIndexUrl: `${baseUrl}/sitemap.xml`,
      sitemapPagesUrl: `${baseUrl}/sitemap-pages.xml`,
      sitemapImagesUrl: `${baseUrl}/sitemap-images.xml`,
      robotsUrl: `${baseUrl}/robots.txt`,
      manifestUrl: `${baseUrl}/manifest.webmanifest`,
      llmsUrl: `${baseUrl}/llms.txt`,
      humansUrl: `${baseUrl}/humans.txt`,
      ogImageUrl: `${baseUrl}/og-card.jpg`,
      routes: PUBLIC_SEO_ROUTES.map((r) => ({
        ...r,
        url: `${baseUrl}${r.path}`,
      })),
    });
  });

  // Search Engine Crawling & Verification Endpoints
  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req);
    res.type('text/plain').send(
      [
        '# MedFlow ZW Robots Policy — Owner: Douglas Kowo',
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        'Disallow: /*?invite=*',
        '',
        `Sitemap: ${baseUrl}/sitemap.xml`,
        `Sitemap: ${baseUrl}/sitemap-pages.xml`,
        `Sitemap: ${baseUrl}/sitemap-images.xml`,
      ].join('\n')
    );
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req);
    const today = new Date().toISOString().slice(0, 10);
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${escapeXml(`${baseUrl}/sitemap-pages.xml`)}</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${escapeXml(`${baseUrl}/sitemap-images.xml`)}</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
</sitemapindex>`;
    res.type('application/xml').send(xml);
  });

  app.get('/sitemap-pages.xml', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req);
    const today = new Date().toISOString().slice(0, 10);
    const urlsXml = PUBLIC_SEO_ROUTES.map((route) => {
      const fullUrl = escapeXml(`${baseUrl}${route.path}`);
      return `  <url>
    <loc>${fullUrl}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
    <xhtml:link rel="alternate" hreflang="en-ZW" href="${fullUrl}" />
    <xhtml:link rel="alternate" hreflang="en" href="${fullUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${fullUrl}" />
  </url>`;
    }).join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${urlsXml}
</urlset>`;
    res.type('application/xml').send(xml);
  });

  app.get('/sitemap-images.xml', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req);
    const images = [
      {
        loc: `${baseUrl}/og-card.jpg`,
        title: 'MedFlow ZW Platform Social & Architecture Banner',
        caption: 'MedFlow ZW — Zimbabwe Healthcare EHR, Clinic Operations & Patient Portal founded by Douglas Kowo.',
      },
      {
        loc: `${baseUrl}/src/assets/images/hero_zimbabwe_clinic_1797226540608.jpg`,
        title: 'Modern Zimbabwe Healthcare Reception Atrium',
        caption: 'Patient check-in and triage coordination on MedFlow ZW.',
      },
      {
        loc: `${baseUrl}/src/assets/images/patient_care_consultation_1797226540824.jpg`,
        title: 'Clinical Consultation & Electronic Health Records',
        caption: 'Structured SOAP clinical documentation and patient-centred care in Zimbabwe.',
      },
      {
        loc: `${baseUrl}/src/assets/images/pharmacy_lab_diagnostics_1797226541406.jpg`,
        title: 'Pharmacy Inventory & Diagnostic Laboratory Verification',
        caption: 'MCAZ-aligned batch dispensing and critical lab result alerts.',
      },
      {
        loc: `${baseUrl}/assets/aistudio/1797224824006_a51c3898.jpg`,
        title: 'MedFlow ZW Brand Mark',
        caption: 'Official MedFlow ZW connected healthcare mark.',
      },
    ];

    const imageEntries = images
      .map(
        (img) => `    <image:image>
      <image:loc>${escapeXml(img.loc)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
      <image:caption>${escapeXml(img.caption)}</image:caption>
    </image:image>`
      )
      .join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
>
  <url>
    <loc>${escapeXml(`${baseUrl}/`)}</loc>
${imageEntries}
  </url>
</urlset>`;
    res.type('application/xml').send(xml);
  });

  app.get('/llms.txt', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req);
    res.type('text/plain').send(
      [
        '# MedFlow ZW',
        '> Zimbabwean multi-tenant healthcare management, Electronic Health Records (EHR), dual-currency USD/ZiG billing, offline clinic sync, and HL7 FHIR R4 interoperability platform.',
        '',
        '- Owner & Founder: Douglas Kowo (douglasnkowo3036@gmail.com)',
        `- Canonical URL: ${baseUrl}/`,
        `- Sitemap Index: ${baseUrl}/sitemap.xml`,
        '',
        '## Key Public Entry Points',
        `- [Platform Home](${baseUrl}/): Patient sign-up, sign-in, and private login link activation.`,
        `- [Patient Portal](${baseUrl}/patients): Citizen self-registration for visits, prescriptions, labs, bills, and sharing consent.`,
        `- [Hospitals & Staff Access](${baseUrl}/hospitals): Super Admin facility onboarding and email login links for hospital handlers and staff.`,
        `- [HL7 FHIR & Offline Continuity](${baseUrl}/interoperability): Cross-facility referrals, offline sync, and audit governance.`,
        `- [About Douglas Kowo & MedFlow ZW](${baseUrl}/about): Mission and Zimbabwe healthcare network architecture.`,
      ].join('\n')
    );
  });

  // Dynamic Google Search Console HTML file verification support
  app.get(/^\/(google[a-zA-Z0-9_-]+\.html)$/, (req: Request, res: Response, next) => {
    const requestedFile = req.params[0];
    const configured = process.env.GOOGLE_SITE_VERIFICATION?.trim() ?? '';
    if (configured && configured.replace(/^\/+/, '') === requestedFile) {
      res.type('text/html').send(`google-site-verification: ${requestedFile}`);
      return;
    }
    next();
  });

  app.post('/api/invitations/send-email', async (req: Request, res: Response) => {
    if (!verifySameOrigin(req)) {
      res.status(403).json({ delivered: false, error: 'Cross-origin request rejected.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const to = typeof body.email === 'string' ? body.email.trim() : '';
    const recipientName = typeof body.recipientName === 'string' ? body.recipientName.trim() : '';
    const organisationName = typeof body.organisationName === 'string' ? body.organisationName.trim() : '';
    const roleTitle = typeof body.roleTitle === 'string' ? body.roleTitle.trim() : '';
    const invitedByName = typeof body.invitedByName === 'string' ? body.invitedByName.trim() : '';
    const kind = typeof body.kind === 'string' ? body.kind.trim() : 'Hospital Access';
    const token = typeof body.token === 'string' ? body.token.trim() : '';

    if (!isValidEmail(to) || !recipientName || !organisationName || !roleTitle || !token) {
      res.status(400).json({ delivered: false, error: 'Valid recipient email and invitation details are required.' });
      return;
    }

    const baseUrl = resolveBaseUrl(req);
    const loginUrl = `${baseUrl}/?invite=${encodeURIComponent(token)}`;
    const subject = `MedFlow ZW Login Link — ${roleTitle} at ${organisationName}`;

    const textBody = [
      `Hello ${recipientName},`,
      '',
      `${invitedByName || 'A MedFlow ZW Administrator'} has granted you ${kind} access to ${organisationName} as ${roleTitle}.`,
      '',
      `Open your personal login link to set your password and enter your workspace:`,
      loginUrl,
      '',
      `Invite Token: ${token}`,
      '',
      'This login link is private to your email address. Do not forward it to others.',
      'MedFlow ZW Healthcare Network',
    ].join('\n');

    const htmlBody = `
      <div style="font-family: 'Plus Jakarta Sans', Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; color: #0f172a; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px;">
        <h2 style="margin: 0 0 8px 0; font-size: 20px; color: #0f766e;">MedFlow ZW — Account Login Link</h2>
        <p style="margin: 0 0 16px 0; font-size: 14px; color: #475569;">
          Hello <strong>${escapeHtml(recipientName)}</strong>,
        </p>
        <p style="margin: 0 0 16px 0; font-size: 14px; line-height: 1.6; color: #334155;">
          <strong>${escapeHtml(invitedByName || 'MedFlow ZW Administration')}</strong> has registered your
          <strong>${escapeHtml(kind)}</strong> account at <strong>${escapeHtml(organisationName)}</strong>
          with the role <strong>${escapeHtml(roleTitle)}</strong>.
        </p>
        <div style="margin: 24px 0;">
          <a href="${escapeHtml(loginUrl)}" style="display: inline-block; padding: 12px 20px; background: #0f766e; color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 14px;">
            Set Password &amp; Enter ${escapeHtml(organisationName)}
          </a>
        </div>
        <p style="margin: 0 0 8px 0; font-size: 12px; color: #64748b;">
          If the button does not work, open this link or enter the invite token <code>${escapeHtml(token)}</code> on the Login Link tab:
        </p>
        <p style="margin: 0 0 16px 0; font-size: 12px; word-break: break-all; color: #0f766e;">
          ${escapeHtml(loginUrl)}
        </p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
        <p style="margin: 0; font-size: 11px; color: #94a3b8;">
          This login link is private to ${escapeHtml(to)}.
        </p>
      </div>
    `;

    const provider = getMailProvider();
    const fromAddress = process.env.EMAIL_FROM?.trim() || process.env.SMTP_USER?.trim() || 'noreply@medflow.zw';

    try {
      if (provider === 'resend') {
        const resendRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY?.trim()}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromAddress,
            to: [to],
            subject,
            html: htmlBody,
            text: textBody,
          }),
        });
        if (!resendRes.ok) {
          const errText = await resendRes.text();
          res.status(502).json({
            delivered: false,
            provider: 'resend',
            error: `Resend rejected delivery (${resendRes.status}): ${errText.slice(0, 140)}`,
            loginUrl,
            subject,
            textBody,
          });
          return;
        }
        res.json({
          delivered: true,
          provider: 'resend',
          loginUrl,
          message: `Login link email delivered to ${to}.`,
        });
        return;
      }

      if (provider === 'smtp') {
        const port = Number(process.env.SMTP_PORT) || 587;
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST?.trim(),
          port,
          secure: port === 465,
          auth: {
            user: process.env.SMTP_USER?.trim(),
            pass: process.env.SMTP_PASS?.trim(),
          },
        });
        await transporter.sendMail({
          from: fromAddress,
          to,
          subject,
          text: textBody,
          html: htmlBody,
        });
        res.json({
          delivered: true,
          provider: 'smtp',
          loginUrl,
          message: `Login link email delivered to ${to} via SMTP.`,
        });
        return;
      }

      res.json({
        delivered: false,
        provider: 'not_configured',
        loginUrl,
        subject,
        textBody,
        message: `Email server secrets (RESEND_API_KEY or SMTP) are not configured yet. Use "Send via Email App" or copy the private login link for ${to}.`,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Mail transport failed';
      res.status(502).json({
        delivered: false,
        provider,
        error: msg,
        loginUrl,
        subject,
        textBody,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req: Request, res: Response, next) => {
      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(req.originalUrl, template);
        const finalHtml = applySeoToHtml(template, req);
        if (typeof req.query.invite === 'string' && req.query.invite.trim()) {
          res.setHeader('X-Robots-Tag', 'noindex, nofollow');
        }
        res.status(200).set({ 'Content-Type': 'text/html' }).end(finalHtml);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        const rawHtml = fs.readFileSync(indexFile, 'utf-8');
        const finalHtml = applySeoToHtml(rawHtml, req);
        if (typeof req.query.invite === 'string' && req.query.invite.trim()) {
          res.setHeader('X-Robots-Tag', 'noindex, nofollow');
        }
        res.status(200).set({ 'Content-Type': 'text/html' }).end(finalHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MedFlow ZW server listening on port ${PORT}`);
  });
}

startServer();
