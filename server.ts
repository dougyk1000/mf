import 'dotenv/config';
import crypto from 'crypto';
import express, { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const SESSION_SIGNING_KEY = process.env.SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');
const ADMIN_USERNAME = process.env.ADMIN_BOOTSTRAP_USERNAME?.trim() || 'Braai';

interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  priority: string;
  changefreq: string;
  label: string;
  indexable: boolean;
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
    indexable: true,
  },
  {
    path: '/patients',
    title: 'Patient Registration & Health Portal | MedFlow ZW',
    description:
      'Create your MedFlow ZW patient account to view visits, prescriptions, lab results, medical bills, and inter-facility sharing consent across Zimbabwe.',
    priority: '0.9',
    changefreq: 'weekly',
    label: 'Patient Sign-Up & Health Portal',
    indexable: true,
  },
  {
    path: '/hospitals',
    title: 'Hospital & Clinic Onboarding & Staff Access | MedFlow ZW',
    description:
      'Central Administration hospital registration, verified handler governance, and private email login link onboarding for Zimbabwean clinics and pharmacies.',
    priority: '0.9',
    changefreq: 'weekly',
    label: 'Hospitals & Clinical Staff Access',
    indexable: true,
  },
  {
    path: '/interoperability',
    title: 'HL7 FHIR Referrals, Offline Sync & Audit | MedFlow ZW',
    description:
      'Explore HL7 FHIR R4 patient referrals, offline clinic continuity, MCAZ-aligned pharmacy ledgers, and immutable break-glass audit governance on MedFlow ZW.',
    priority: '0.8',
    changefreq: 'weekly',
    label: 'HL7 FHIR & Offline Interoperability',
    indexable: true,
  },
  {
    path: '/about',
    title: 'About MedFlow ZW — Zimbabwe Healthcare Platform',
    description:
      'MedFlow ZW is a Zimbabwean digital health platform uniting public hospitals, private clinics, pharmacies, diagnostic laboratories, and patients.',
    priority: '0.8',
    changefreq: 'monthly',
    label: 'About MedFlow ZW',
    indexable: true,
  },
  {
    path: '/privacy',
    title: 'Privacy Notice (Draft) | MedFlow ZW',
    description:
      'Privacy notice detailing personal and clinical data categories, consent controls, retention, and Zimbabwe Cyber and Data Protection Act safeguards.',
    priority: '0.5',
    changefreq: 'monthly',
    label: 'Privacy Notice',
    indexable: true,
  },
  {
    path: '/terms',
    title: 'Terms of Service (Draft) | MedFlow ZW',
    description:
      'Terms of use, acceptable conduct, multi-facility governance rules, and dual-currency billing terms for MedFlow ZW.',
    priority: '0.5',
    changefreq: 'monthly',
    label: 'Terms of Service',
    indexable: true,
  },
];

const APP_ONLY_ROUTES: Record<string, { title: string; description: string }> = {
  '/login': {
    title: 'Sign In | MedFlow ZW',
    description: 'Sign in to your MedFlow ZW patient portal or facility clinical workspace.',
  },
  '/admin/login': {
    title: 'Central Administration Login | MedFlow ZW',
    description: 'Authorised Central Administration & System Control Centre sign-in.',
  },
  '/admin/dashboard': {
    title: 'Central Administration Control Centre | MedFlow ZW',
    description: 'Authorised Central Administration & System Control Centre.',
  },
};

const COMMON_WEAK_PASSWORDS = new Set([
  'password',
  'password123',
  '123456',
  '12345678',
  '123456789',
  'qwerty',
  'qwerty123',
  'admin',
  'admin123',
  'letmein',
  'welcome',
  'medflow',
  'medflow123',
  'zimbabwe',
  'harare123',
  'changeme',
  'passw0rd',
  'iloveyou',
]);

const UNEXPECTED_PRIVILEGED_FIELDS = new Set([
  'role',
  'isadmin',
  'is_admin',
  'plan',
  'ispro',
  'is_pro',
  'balance',
  'status',
  'ownerid',
  'owner_id',
  'userid',
  'user_id',
  'verified',
  'isverified',
  'is_verified',
  'permissions',
]);

interface AdminCredentialStore {
  saltHex: string;
  hashHex: string;
  mfaCode: string;
  mfaVerified: boolean;
  mustChangePassword: boolean;
  recoveryCodes: string[];
  updatedAt: string;
}

let claimedAdminCredential: AdminCredentialStore | null = null;
const revokedSessionIds = new Set<string>();
const adminLoginFailures: { timestamp: number; ip: string; username: string }[] = [];

// Endpoint-scoped in-memory rate limiter (returns 429 + Retry-After)
interface RateBucket {
  count: number;
  resetAt: number;
}
const rateBuckets = new Map<string, RateBucket>();

function createRateLimiter(bucketName: string, maxRequests: number, windowMs: number) {
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const key = `${bucketName}:${ip}`;
    const now = Date.now();
    const existing = rateBuckets.get(key);

    if (!existing || existing.resetAt <= now) {
      rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
      next();
      return;
    }

    if (existing.count >= maxRequests) {
      const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      res.status(429).json({
        error: `Too many requests. Please wait ${retryAfterSec} seconds before trying again.`,
      });
      return;
    }

    existing.count += 1;
    next();
  };
}

function findUnexpectedPrivilegedFields(obj: Record<string, unknown>, allowedKeys: Set<string>): string[] {
  const flagged: string[] = [];
  for (const key of Object.keys(obj)) {
    const lower = key.toLowerCase();
    if (!allowedKeys.has(key) && UNEXPECTED_PRIVILEGED_FIELDS.has(lower)) {
      flagged.push(key);
    }
  }
  return flagged;
}

function hashPasswordScrypt(password: string, saltHex?: string): { saltHex: string; hashHex: string } {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return { saltHex: salt, hashHex: derived };
}

function verifyPasswordScrypt(password: string, saltHex: string, expectedHashHex: string): boolean {
  const derived = crypto.scryptSync(password, saltHex, 64);
  const expected = Buffer.from(expectedHashHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function signAdminToken(username: string): { token: string; sessionId: string; expiresAt: number } {
  const sessionId = crypto.randomUUID();
  const expiresAt = Date.now() + 4 * 60 * 60 * 1000; // 4-hour admin session
  const payload = Buffer.from(JSON.stringify({ sub: username, role: 'central_admin', jti: sessionId, exp: expiresAt })).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SIGNING_KEY).update(payload).digest('base64url');
  return { token: `${payload}.${sig}`, sessionId, expiresAt };
}

function verifyAdminToken(authHeader: string | undefined): { username: string; sessionId: string; expiresAt: number } | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const raw = authHeader.slice(7).trim();
  const parts = raw.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SIGNING_KEY).update(payload).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as {
      sub?: string;
      role?: string;
      jti?: string;
      exp?: number;
    };
    if (!parsed.sub || parsed.role !== 'central_admin' || !parsed.jti || !parsed.exp) return null;
    if (Date.now() > parsed.exp || revokedSessionIds.has(parsed.jti)) return null;
    return { username: parsed.sub, sessionId: parsed.jti, expiresAt: parsed.exp };
  } catch {
    return null;
  }
}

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
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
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
  const googleMetaContent = rawGoogle.toLowerCase().endsWith('.html')
    ? ''
    : rawGoogle.replace(/^google-site-verification=/i, '');
  const bingToken = process.env.BING_SITE_VERIFICATION?.trim() ?? '';
  return { rawGoogle, googleMetaContent, bingToken };
}

function applySeoToHtml(html: string, req: Request): { html: string; statusCode: number; noIndex: boolean } {
  const baseUrl = resolveBaseUrl(req);
  const cleanPath = req.path === '/' ? '/' : req.path.replace(/\/+$/, '');
  const publicRoute = PUBLIC_SEO_ROUTES.find((r) => r.path === cleanPath);
  const appRoute = APP_ONLY_ROUTES[cleanPath];
  const isPrivateInvite = typeof req.query.invite === 'string' && req.query.invite.trim().length > 0;

  let statusCode = 200;
  let title = publicRoute?.title || appRoute?.title || 'Page Not Found (404) | MedFlow ZW';
  let description =
    publicRoute?.description ||
    appRoute?.description ||
    'The requested page could not be found on MedFlow ZW. Return to the Patient Portal or Hospital Access Gateway.';
  let canonicalUrl = `${baseUrl}${publicRoute ? publicRoute.path : cleanPath}`;
  let noIndex = Boolean(isPrivateInvite || appRoute);

  if (!publicRoute && !appRoute) {
    statusCode = 404;
    noIndex = true;
    canonicalUrl = `${baseUrl}/`;
  }

  const { googleMetaContent, bingToken } = getSearchVerificationTokens();
  const verificationTags: string[] = [];
  if (googleMetaContent) {
    verificationTags.push(`<meta name="google-site-verification" content="${escapeHtml(googleMetaContent)}" />`);
  }
  if (bingToken) {
    verificationTags.push(`<meta name="msvalidate.01" content="${escapeHtml(bingToken)}" />`);
  }

  let updated = html.replace(/https:\/\/medflow\.zw/g, baseUrl);
  updated = updated.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  updated = updated.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/i,
    `<meta name="description" content="${escapeHtml(description)}" />`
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
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  updated = updated.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/>/i,
    `<meta name="twitter:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  updated = updated.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/i,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  updated = updated.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/i,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );

  if (noIndex) {
    updated = updated.replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/i,
      '<meta name="robots" content="noindex, nofollow" />'
    );
    updated = updated.replace(
      /<meta\s+name="googlebot"\s+content="[^"]*"\s*\/>/i,
      '<meta name="googlebot" content="noindex, nofollow" />'
    );
  }

  updated = updated.replace('<!-- __SEARCH_VERIFICATION_META__ -->', verificationTags.join('\n    '));
  return { html: updated, statusCode, noIndex };
}

function generateAdminMfaBundle(): { mfaCode: string; recoveryCodes: string[] } {
  const mfaCode = String(crypto.randomInt(100000, 999999));
  const recoveryCodes = Array.from({ length: 4 }, () =>
    `${crypto.randomBytes(2).toString('hex').toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`
  );
  return { mfaCode, recoveryCodes };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  // Baseline security headers (iframe-compatible for AI Studio preview)
  app.use((req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-DNS-Prefetch-Control', 'off');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader(
      'Content-Security-Policy',
      "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob:; connect-src 'self' ws: wss:; frame-ancestors 'self' https://*.google.com https://aistudio.google.com;"
    );
    if (req.secure || req.get('x-forwarded-proto') === 'https') {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  });

  const apiGeneralLimiter = createRateLimiter('api-general', 120, 60_000);
  const authStrictLimiter = createRateLimiter('admin-auth', 8, 15 * 60_000);
  const emailInviteLimiter = createRateLimiter('invite-email', 20, 15 * 60_000);

  app.use('/api', apiGeneralLimiter, (_req, res, next) => {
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

  // --- Central Administration (Braai) Server Auth & Bootstrap Endpoints ---
  app.get('/api/admin/auth/status', (_req: Request, res: Response) => {
    const envPasswordSet = Boolean(process.env.ADMIN_BOOTSTRAP_PASSWORD?.trim());
    const needsBootstrap = !envPasswordSet && !claimedAdminCredential;
    res.json({
      username: ADMIN_USERNAME,
      configured: envPasswordSet || Boolean(claimedAdminCredential),
      needsBootstrap,
      mode: envPasswordSet ? 'env_secret' : claimedAdminCredential ? 'claimed_runtime' : 'unclaimed',
    });
  });

  app.post('/api/admin/auth/bootstrap', authStrictLimiter, (req: Request, res: Response) => {
    if (!verifySameOrigin(req)) {
      res.status(403).json({ ok: false, error: 'Cross-origin request rejected.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const unexpected = findUnexpectedPrivilegedFields(body, new Set(['username', 'password']));
    if (unexpected.length > 0) {
      res.status(400).json({ ok: false, error: `Unexpected protected fields rejected: ${unexpected.join(', ')}` });
      return;
    }

    if (process.env.ADMIN_BOOTSTRAP_PASSWORD?.trim() || claimedAdminCredential) {
      res.status(409).json({
        ok: false,
        error: 'Central Administrator access has already been provisioned. Sign in with your password instead.',
      });
      return;
    }

    const username = typeof body.username === 'string' ? body.username.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (username.toLowerCase() !== ADMIN_USERNAME.toLowerCase()) {
      res.status(400).json({ ok: false, error: `Initial Central Admin identifier must be "${ADMIN_USERNAME}".` });
      return;
    }

    if (password.length < 12) {
      res.status(400).json({ ok: false, error: 'Choose an administrator password or passphrase of at least 12 characters.' });
      return;
    }

    if (COMMON_WEAK_PASSWORDS.has(password.toLowerCase())) {
      res.status(400).json({ ok: false, error: 'That password appears on common breached-password lists. Choose a stronger passphrase.' });
      return;
    }

    const { saltHex, hashHex } = hashPasswordScrypt(password);
    const { mfaCode, recoveryCodes } = generateAdminMfaBundle();
    claimedAdminCredential = {
      saltHex,
      hashHex,
      mfaCode,
      mfaVerified: false,
      mustChangePassword: false,
      recoveryCodes,
      updatedAt: new Date().toISOString(),
    };

    const session = signAdminToken(ADMIN_USERNAME);
    res.json({
      ok: true,
      username: ADMIN_USERNAME,
      token: session.token,
      expiresAt: session.expiresAt,
      requiresMfaSetup: true,
      mfaVerificationCode: mfaCode,
      recoveryCodes,
      message: `Central Admin (${ADMIN_USERNAME}) claimed with scrypt password hashing.`,
    });
  });

  app.post('/api/admin/auth/login', authStrictLimiter, (req: Request, res: Response) => {
    if (!verifySameOrigin(req)) {
      res.status(403).json({ ok: false, error: 'Cross-origin request rejected.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const unexpected = findUnexpectedPrivilegedFields(body, new Set(['username', 'password', 'mfaCode']));
    if (unexpected.length > 0) {
      res.status(400).json({ ok: false, error: `Unexpected protected fields rejected: ${unexpected.join(', ')}` });
      return;
    }

    const username = typeof body.username === 'string' ? body.username.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    const envPassword = process.env.ADMIN_BOOTSTRAP_PASSWORD?.trim();
    const ip = req.ip || 'unknown';

    if (!envPassword && !claimedAdminCredential) {
      res.status(409).json({
        ok: false,
        needsBootstrap: true,
        error: 'Initial administrator password has not been claimed yet. Complete first-run setup below.',
      });
      return;
    }

    const usernameMatches = username.toLowerCase() === ADMIN_USERNAME.toLowerCase();
    let passwordMatches = false;

    if (envPassword) {
      const a = Buffer.from(password);
      const b = Buffer.from(envPassword);
      passwordMatches = a.length === b.length && crypto.timingSafeEqual(a, b);
      if (passwordMatches && !claimedAdminCredential) {
        const { saltHex, hashHex } = hashPasswordScrypt(password);
        const { mfaCode, recoveryCodes } = generateAdminMfaBundle();
        claimedAdminCredential = {
          saltHex,
          hashHex,
          mfaCode,
          mfaVerified: false,
          mustChangePassword: true,
          recoveryCodes,
          updatedAt: new Date().toISOString(),
        };
      }
    } else if (claimedAdminCredential) {
      passwordMatches = verifyPasswordScrypt(password, claimedAdminCredential.saltHex, claimedAdminCredential.hashHex);
    }

    if (!usernameMatches || !passwordMatches) {
      adminLoginFailures.unshift({
        timestamp: Date.now(),
        ip,
        username: username || '(empty)',
      });
      if (adminLoginFailures.length > 50) adminLoginFailures.pop();
      res.status(401).json({ ok: false, error: 'Invalid Central Administration credentials.' });
      return;
    }

    const session = signAdminToken(ADMIN_USERNAME);
    const needsSecuritySetup = claimedAdminCredential ? !claimedAdminCredential.mfaVerified || claimedAdminCredential.mustChangePassword : false;

    res.json({
      ok: true,
      username: ADMIN_USERNAME,
      token: session.token,
      expiresAt: session.expiresAt,
      requiresMfaSetup: needsSecuritySetup,
      mustChangePassword: claimedAdminCredential?.mustChangePassword ?? false,
      mfaVerificationCode: needsSecuritySetup ? claimedAdminCredential?.mfaCode : undefined,
      recoveryCodes: needsSecuritySetup ? claimedAdminCredential?.recoveryCodes : undefined,
    });
  });

  app.post('/api/admin/auth/complete-setup', authStrictLimiter, (req: Request, res: Response) => {
    if (!verifySameOrigin(req)) {
      res.status(403).json({ ok: false, error: 'Cross-origin request rejected.' });
      return;
    }
    const session = verifyAdminToken(req.get('authorization'));
    if (!session) {
      res.status(401).json({ ok: false, error: 'Admin authentication required.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const unexpected = findUnexpectedPrivilegedFields(body, new Set(['mfaCode', 'newPassword']));
    if (unexpected.length > 0) {
      res.status(400).json({ ok: false, error: `Unexpected fields rejected: ${unexpected.join(', ')}` });
      return;
    }

    const mfaCode = typeof body.mfaCode === 'string' ? body.mfaCode.trim() : '';
    const newPassword = typeof body.newPassword === 'string' ? body.newPassword : '';

    if (!claimedAdminCredential || mfaCode !== claimedAdminCredential.mfaCode) {
      res.status(400).json({ ok: false, error: 'Verification code does not match the issued security code.' });
      return;
    }

    if (newPassword) {
      if (newPassword.length < 12 || COMMON_WEAK_PASSWORDS.has(newPassword.toLowerCase())) {
        res.status(400).json({ ok: false, error: 'New password must be at least 12 characters and not a common password.' });
        return;
      }
      const { saltHex, hashHex } = hashPasswordScrypt(newPassword);
      claimedAdminCredential.saltHex = saltHex;
      claimedAdminCredential.hashHex = hashHex;
    }

    claimedAdminCredential.mfaVerified = true;
    claimedAdminCredential.mustChangePassword = false;
    claimedAdminCredential.updatedAt = new Date().toISOString();

    res.json({ ok: true, message: 'Central Admin MFA and recovery controls verified.' });
  });

  app.post('/api/admin/auth/logout', (req: Request, res: Response) => {
    const session = verifyAdminToken(req.get('authorization'));
    if (session) {
      revokedSessionIds.add(session.sessionId);
    }
    res.json({ ok: true });
  });

  app.get('/api/admin/health', (req: Request, res: Response) => {
    const session = verifyAdminToken(req.get('authorization'));
    if (!session) {
      res.status(401).json({ ok: false, error: 'Server-verified Central Admin session required.' });
      return;
    }
    const mailProvider = getMailProvider();
    const { rawGoogle, bingToken } = getSearchVerificationTokens();
    const mem = process.memoryUsage();
    res.json({
      ok: true,
      adminUser: session.username,
      uptimeSeconds: Math.round(process.uptime()),
      nodeVersion: process.version,
      environment: process.env.NODE_ENV || 'development',
      memoryRssMb: Math.round((mem.rss / 1024 / 1024) * 10) / 10,
      mailTransport: { configured: mailProvider !== 'none', provider: mailProvider },
      searchVerification: { google: Boolean(rawGoogle), bing: Boolean(bingToken) },
      rateLimiterActiveBuckets: rateBuckets.size,
      recentAdminLoginFailures: adminLoginFailures.slice(0, 10).map((f) => ({
        timestamp: new Date(f.timestamp).toISOString(),
        username: f.username,
        ip: f.ip,
      })),
    });
  });

  // --- Search Engine Crawling & Verification Endpoints ---
  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = resolveBaseUrl(req);
    res.type('text/plain').send(
      [
        '# MedFlow ZW Robots Policy',
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        'Disallow: /admin/',
        'Disallow: /login',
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
    const urlsXml = PUBLIC_SEO_ROUTES.filter((r) => r.indexable)
      .map((route) => {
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
      })
      .join('\n');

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
        title: 'MedFlow ZW Social & Architecture Card',
        caption: 'MedFlow ZW — Zimbabwe Healthcare EHR, Clinic Operations & Patient Portal.',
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
        '> Optional AI orientation summary (not required for Google Search and not a ranking factor).',
        '> Zimbabwean multi-tenant healthcare management, Electronic Health Records (EHR), dual-currency USD/ZiG billing, offline clinic sync, and HL7 FHIR R4 interoperability platform.',
        '',
        '- Owner & Founder: Douglas Kowo (douglasnkowo3036@gmail.com)',
        `- Canonical URL: ${baseUrl}/`,
        `- Sitemap Index: ${baseUrl}/sitemap.xml`,
        '',
        '## Public Pages',
        `- [Platform Home](${baseUrl}/): Patient sign-up, sign-in, and private login link activation.`,
        `- [Patient Portal](${baseUrl}/patients): Citizen self-registration for visits, prescriptions, labs, bills, and sharing consent.`,
        `- [Hospitals & Staff Access](${baseUrl}/hospitals): Central Administration facility onboarding and email login links for hospital handlers and staff.`,
        `- [HL7 FHIR & Offline Continuity](${baseUrl}/interoperability): Cross-facility referrals, offline sync, and audit governance.`,
        `- [About MedFlow ZW](${baseUrl}/about): Mission and Zimbabwe healthcare network architecture.`,
        `- [Privacy Notice](${baseUrl}/privacy) and [Terms of Service](${baseUrl}/terms).`,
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

  app.post('/api/invitations/send-email', emailInviteLimiter, async (req: Request, res: Response) => {
    if (!verifySameOrigin(req)) {
      res.status(403).json({ delivered: false, error: 'Cross-origin request rejected.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const allowedInviteKeys = new Set([
      'email',
      'recipientName',
      'organisationName',
      'roleTitle',
      'invitedByName',
      'kind',
      'token',
    ]);
    const unexpected = findUnexpectedPrivilegedFields(body, allowedInviteKeys);
    if (unexpected.length > 0) {
      res.status(400).json({ delivered: false, error: `Unexpected protected fields rejected: ${unexpected.join(', ')}` });
      return;
    }

    const to = typeof body.email === 'string' ? body.email.trim() : '';
    const recipientName = typeof body.recipientName === 'string' ? body.recipientName.trim().slice(0, 120) : '';
    const organisationName = typeof body.organisationName === 'string' ? body.organisationName.trim().slice(0, 140) : '';
    const roleTitle = typeof body.roleTitle === 'string' ? body.roleTitle.trim().slice(0, 100) : '';
    const invitedByName = typeof body.invitedByName === 'string' ? body.invitedByName.trim().slice(0, 120) : '';
    const kind = typeof body.kind === 'string' ? body.kind.trim().slice(0, 80) : 'Hospital Access';
    const token = typeof body.token === 'string' ? body.token.trim().slice(0, 64) : '';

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
        const { html, statusCode, noIndex } = applySeoToHtml(template, req);
        if (noIndex) {
          res.setHeader('X-Robots-Tag', 'noindex, nofollow');
        }
        res.status(statusCode).set({ 'Content-Type': 'text/html' }).end(html);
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
        const { html, statusCode, noIndex } = applySeoToHtml(rawHtml, req);
        if (noIndex) {
          res.setHeader('X-Robots-Tag', 'noindex, nofollow');
        }
        res.status(statusCode).set({ 'Content-Type': 'text/html' }).end(html);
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
