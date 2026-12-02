import { useEffect } from 'react';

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

const setMeta = (key: string, content: string, isProperty = false) => {
  const attr = isProperty ? 'property' : 'name';
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

/**
 * Sets per-page SEO tags (title, description, canonical, Open Graph,
 * Twitter, JSON-LD). Each route calls this so Google sees the cleaning
 * and photography sections as two distinct businesses.
 */
export function useSeo({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  siteName = 'PRIMEORA',
  jsonLd,
}: SeoOptions) {
  const jsonLdText = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const url = `${SITE_URL}${path}`;

    document.title = title;
    setMeta('description', description);
    setMeta('og:title', title, true);
    setMeta('og:description', description, true);
    setMeta('og:url', url, true);
    setMeta('og:image', image, true);
    setMeta('og:site_name', siteName, true);
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
    setMeta('twitter:image', image);

    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    document.head.querySelector('script[data-page-ld]')?.remove();
    if (jsonLdText) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-page-ld', '1');
      script.textContent = jsonLdText;
      document.head.appendChild(script);
    }

    return () => {
      document.head.querySelector('script[data-page-ld]')?.remove();
    };
  }, [title, description, path, image, siteName, jsonLdText]);
}
