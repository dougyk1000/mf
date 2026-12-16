import React, { useEffect, useState } from 'react';
import {
  RiCheckboxCircleLine,
  RiExternalLinkLine,
  RiFileCopyLine,
  RiGlobalLine,
  RiSearchLine,
  RiShareLine,
} from '@remixicon/react';

interface SeoRouteInfo {
  path: string;
  title: string;
  description: string;
  priority: string;
  changefreq: string;
  label: string;
  url: string;
}

interface SeoStatusPayload {
  owner: string;
  brand: string;
  baseUrl: string;
  googleConfigured: boolean;
  googleMetaConfigured: boolean;
  googleHtmlFile: string | null;
  bingConfigured: boolean;
  sitemapIndexUrl: string;
  sitemapPagesUrl: string;
  sitemapImagesUrl: string;
  robotsUrl: string;
  manifestUrl: string;
  llmsUrl: string;
  humansUrl: string;
  ogImageUrl: string;
  routes: SeoRouteInfo[];
}

export const SeoConsolePanel: React.FC = () => {
  const [seoStatus, setSeoStatus] = useState<SeoStatusPayload | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/seo/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: SeoStatusPayload | null) => {
        if (active && data) {
          setSeoStatus(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const origin = seoStatus?.baseUrl || (typeof window !== 'undefined' ? window.location.origin : '');

  const copyValue = (key: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 2000);
  };

  const endpoints = [
    {
      key: 'sitemap',
      label: 'XML Sitemap Index',
      path: '/sitemap.xml',
      url: seoStatus?.sitemapIndexUrl || `${origin}/sitemap.xml`,
      note: 'Submit this primary URL in Google Search Console -> Sitemaps',
    },
    {
      key: 'pages',
      label: 'Pages Sitemap (with hreflang)',
      path: '/sitemap-pages.xml',
      url: seoStatus?.sitemapPagesUrl || `${origin}/sitemap-pages.xml`,
      note: 'Indexes /, /patients, /hospitals, /interoperability, /about, /privacy, /terms',
    },
    {
      key: 'images',
      label: 'Image Sitemap',
      path: '/sitemap-images.xml',
      url: seoStatus?.sitemapImagesUrl || `${origin}/sitemap-images.xml`,
      note: 'Indexes social share card, clinic photos, and brand marks',
    },
    {
      key: 'robots',
      label: 'Robots Policy',
      path: '/robots.txt',
      url: seoStatus?.robotsUrl || `${origin}/robots.txt`,
      note: 'Allows public crawling; disallows /api/, /admin/, /login, and private ?invite= links',
    },
    {
      key: 'manifest',
      label: 'Web App Manifest',
      path: '/manifest.webmanifest',
      url: seoStatus?.manifestUrl || `${origin}/manifest.webmanifest`,
      note: 'App installability metadata, icons, and portal shortcuts',
    },
    {
      key: 'llms',
      label: 'Optional AI Orientation (llms.txt)',
      path: '/llms.txt',
      url: seoStatus?.llmsUrl || `${origin}/llms.txt`,
      note: 'Optional orientation file for AI tools (not required for Google Search and not a ranking factor)',
    },
    {
      key: 'humans',
      label: 'Owner Attribution (humans.txt)',
      path: '/humans.txt',
      url: seoStatus?.humansUrl || `${origin}/humans.txt`,
      note: 'Credits Douglas Kowo as Founder & Owner of MedFlow ZW',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Google Search Console Setup */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-teal-700 dark:text-teal-400">
              <RiSearchLine className="w-3.5 h-3.5" aria-hidden="true" />
              Google Search Console &amp; Bing Webmaster Tools
            </div>
            <h2 className="text-lg font-display font-semibold text-slate-900 dark:text-slate-50">
              Search Engine Verification &amp; Indexing Readiness
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
              Add your live property URL below in Google Search Console. Paste your verification token (or{' '}
              <span className="font-mono">google&lt;id&gt;.html</span> filename) into{' '}
              <strong>Settings -&gt; Secrets</strong> as <span className="font-mono">GOOGLE_SITE_VERIFICATION</span> and
              it is automatically served on every page. Unknown URLs return true HTTP <span className="font-mono">404</span>{' '}
              with <span className="font-mono">noindex</span>.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0 text-xs">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-medium ${
                seoStatus?.googleConfigured
                  ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                  : 'border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
              }`}
            >
              <RiCheckboxCircleLine className="w-3.5 h-3.5" aria-hidden="true" />
              {seoStatus?.googleConfigured ? 'Google Verification Active' : 'Add GOOGLE_SITE_VERIFICATION'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 space-y-2">
            <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
              1. Google Search Console Property URL
            </div>
            <div className="flex items-center justify-between gap-2">
              <code className="text-xs font-mono text-teal-700 dark:text-teal-400 truncate">{origin}/</code>
              <button
                type="button"
                onClick={() => copyValue('prop', `${origin}/`)}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 shrink-0 cursor-pointer"
              >
                <RiFileCopyLine className="w-3 h-3" aria-hidden="true" />
                {copiedKey === 'prop' ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 space-y-2">
            <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
              2. Primary Sitemap URL for Submission
            </div>
            <div className="flex items-center justify-between gap-2">
              <code className="text-xs font-mono text-teal-700 dark:text-teal-400 truncate">
                {seoStatus?.sitemapIndexUrl || `${origin}/sitemap.xml`}
              </code>
              <button
                type="button"
                onClick={() => copyValue('smap', seoStatus?.sitemapIndexUrl || `${origin}/sitemap.xml`)}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 shrink-0 cursor-pointer"
              >
                <RiFileCopyLine className="w-3 h-3" aria-hidden="true" />
                {copiedKey === 'smap' ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Share Card & Google Snippet Preview */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-5 space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
            <RiShareLine className="w-4 h-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
            Social Card Preview (X, LinkedIn, WhatsApp, Discord, Facebook)
          </div>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60">
            <div className="aspect-[16/9] bg-[#070D17] overflow-hidden">
              <img
                src="/og-card.jpg"
                alt="MedFlow ZW OpenGraph Social Preview Card"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 space-y-1">
              <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">{origin}</div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                MedFlow ZW — Zimbabwe Healthcare EHR, Clinic &amp; Patient Portal
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                Connect Zimbabwean hospitals, clinics, pharmacies, labs, and patients with unified EHR, dual-currency
                USD/ZiG billing, offline sync, and HL7 FHIR referrals.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] p-5 space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
            <RiGlobalLine className="w-4 h-4 text-teal-600 dark:text-teal-400" aria-hidden="true" />
            Google Search Result &amp; Current Schema.org Markup
          </div>
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 space-y-1.5">
            <div className="text-xs text-slate-600 dark:text-slate-400">MedFlow ZW · {origin}</div>
            <div className="text-base font-medium text-blue-700 dark:text-blue-400">
              MedFlow ZW — Zimbabwe Healthcare EHR, Clinic &amp; Patient Portal
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Connect Zimbabwean hospitals, clinics, pharmacies, labs, and patients with unified EHR, dual-currency
              USD/ZiG billing, offline sync, and HL7 FHIR referrals.
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <div className="font-semibold text-slate-800 dark:text-slate-200">
              Embedded Schema.org JSON-LD Entities
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                'Organization (MedFlow ZW · Douglas Kowo)',
                'WebSite (en-ZW Metadata)',
                'WebApplication (HealthApplication)',
                'BreadcrumbList (Public Routes)',
              ].map((item) => (
                <div
                  key={item}
                  className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 text-slate-700 dark:text-slate-300"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sitemaps & Crawler Endpoints */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1626] overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
            Live Sitemaps, Robots &amp; Manifest Endpoints
          </h3>
        </div>
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {endpoints.map((ep) => (
            <div
              key={ep.key}
              className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            >
              <div>
                <div className="font-semibold text-slate-900 dark:text-slate-100">
                  {ep.label}{' '}
                  <span className="font-mono font-normal text-teal-700 dark:text-teal-400">({ep.path})</span>
                </div>
                <div className="text-slate-500 dark:text-slate-400 mt-0.5">{ep.note}</div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => copyValue(ep.key, ep.url)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <RiFileCopyLine className="w-3 h-3" aria-hidden="true" />
                  {copiedKey === ep.key ? 'Copied' : 'Copy URL'}
                </button>
                <a
                  href={ep.path}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950 font-medium"
                >
                  <RiExternalLinkLine className="w-3 h-3" aria-hidden="true" />
                  Open
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
