/** SEO constants + types — no React, so the build step (vite.config.ts) can use them too. */
export const SITE_URL = 'https://primeora.com.au';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg?v=20260915`;

export interface SeoOptions {
  /** Full <title> text */
  title: string;
  /** Meta description (~150 chars) */
  description: string;
  /** Path for canonical + og:url, e.g. "/cleaning" */
  path: string;
  /** Absolute image URL for social previews */
  image?: string;
  /** og:site_name — lets each business present as its own brand */
  siteName?: string;
  /** Optional schema.org JSON-LD object for this page */
  jsonLd?: Record<string, unknown>;
}
