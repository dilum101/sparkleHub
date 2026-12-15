/**
 * Every page's SEO (title, description, canonical path, social preview, Google
 * structured data) in ONE place. Used by:
 *   - the pages themselves, via useSeo() — keeps tags right while browsing;
 *   - the build (vite.config.ts → prerenderSeo) — writes a ready-made HTML file
 *     per page, so Google and Facebook/WhatsApp/LinkedIn previews see the right
 *     tags without running any JavaScript.
 * No React or browser code in here (the build runs it in Node).
 */
import { PHOTO_CONTACT, PHOTO_SERVICES } from '../features/photography/data';
import { CLEANING_ADDRESS, CLEANING_SAME_AS, GOOGLE_BUSINESS_URL } from './business';
import { DEFAULT_OG_IMAGE, SITE_URL, type SeoOptions } from './seoConfig';
import { SUBURBS, type SuburbData } from './suburbs';

const STUDIOS = 'PRIMEORA Studios';

/* ── Landing (/) ─────────────────────────────────────────── */

export const LANDING_SEO: SeoOptions = {
  title: 'PRIMEORA | Cleaning, Photography & Videography in Melbourne',
  description:
    'PRIMEORA — The Prime Standard. Professional home cleaning, photography and videography across Melbourne. Choose a service to get started.',
  path: '/',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'PRIMEORA',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo.png`,
    slogan: 'The Prime Standard',
    email: 'info@primeora.com.au',
    telephone: '+61481585990',
    sameAs: CLEANING_SAME_AS,
    subOrganization: [
      { '@type': 'LocalBusiness', name: 'PRIMEORA Cleaning Services', url: `${SITE_URL}/cleaning` },
      { '@type': 'LocalBusiness', name: STUDIOS, url: `${SITE_URL}/photography` },
    ],
  },
};

/* ── Cleaning (/cleaning) ────────────────────────────────── */

const cleaningJsonLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/cleaning`,
  name: 'PRIMEORA Cleaning Services',
  description:
    'Professional residential cleaning services across Melbourne — The Prime Standard. Includes house cleaning, vacate/end-of-lease cleaning, deep cleaning, move-in cleaning and spring cleaning.',
  url: `${SITE_URL}/cleaning`,
  telephone: '+61481585990',
  email: 'info@primeora.com.au',
  image: DEFAULT_OG_IMAGE,
  priceRange: '$$',
  currenciesAccepted: 'AUD',
  paymentAccepted: 'Cash, Credit Card, Bank Transfer',
  areaServed: {
    '@type': 'City',
    name: 'Melbourne',
    sameAs: 'https://en.wikipedia.org/wiki/Melbourne',
  },
  serviceArea: {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: -37.8136,
      longitude: 144.9631,
    },
    geoRadius: '50000',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Cleaning Services',
    itemListElement: [
      'Regular House Cleaning',
      'Vacate / End of Lease Cleaning',
      'Deep Cleaning',
      'Move-In Cleaning',
      'Spring Cleaning',
      'After Party / Event Cleaning',
    ].map((name) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name },
    })),
  },
  address: CLEANING_ADDRESS,
  hasMap: GOOGLE_BUSINESS_URL,
  sameAs: CLEANING_SAME_AS,
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '07:00',
      closes: '19:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday', 'Sunday'],
      opens: '08:00',
      closes: '17:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5',
    reviewCount: '12',
    bestRating: '5',
  },
};

export const CLEANING_SEO: SeoOptions = {
  title: 'PRIMEORA Cleaning | The Prime Standard in Home Cleaning Melbourne',
  description:
    'PRIMEORA sets the prime standard in professional house cleaning across Melbourne — vacate/end-of-lease, deep cleaning, move-in and spring cleaning. Fully insured, eco-friendly, bond-back guaranteed. Call 0481 585 990.',
  path: '/cleaning',
  siteName: 'PRIMEORA Cleaning',
  jsonLd: cleaningJsonLd,
};

/* ── Suburb pages (/cleaning/<suburb>-melbourne) ─────────── */

export const suburbPath = (s: SuburbData) => `/cleaning/${s.slug}-melbourne`;

export function suburbSeo(s: SuburbData): SeoOptions {
  const suburb = s.name;
  const description = `${s.blurb} Professional, insured and eco-friendly cleaning in ${suburb}. Bond back guarantee. Call PRIMEORA today.`;
  const path = suburbPath(s);
  return {
    title: `House Cleaning ${suburb} Melbourne | PRIMEORA`,
    description,
    path,
    siteName: 'PRIMEORA Cleaning',
    // One real business (the /cleaning LocalBusiness, matching the Google
    // Business Profile) offering a service in this suburb — not 33 duplicate businesses.
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `House Cleaning in ${suburb}`,
      serviceType: 'House cleaning',
      description,
      url: `${SITE_URL}${path}`,
      areaServed: { '@type': 'Place', name: `${suburb}, Melbourne, VIC, Australia` },
      provider: {
        '@type': 'LocalBusiness',
        '@id': `${SITE_URL}/cleaning`,
        name: 'PRIMEORA Cleaning Services',
        url: `${SITE_URL}/cleaning`,
        telephone: '+61481585990',
        image: DEFAULT_OG_IMAGE,
        priceRange: '$$',
        address: CLEANING_ADDRESS,
        sameAs: CLEANING_SAME_AS,
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `Cleaning Services in ${suburb}`,
        itemListElement: ['House Cleaning', 'Vacate Cleaning', 'End of Lease Cleaning', 'Deep Cleaning'].map((name) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: `${name} ${suburb}` },
        })),
      },
    },
  };
}

/* ── PRIMEORA Studios (/photography…) ────────────────────── */

export const STUDIOS_HOME_SEO: SeoOptions = {
  title: 'PRIMEORA Studios | Photographer & Videographer Melbourne',
  description:
    'PRIMEORA Studios — photography and videography across Melbourne: portraits, family sessions, events, real estate and products. Photos, highlight films and social reels. Book today.',
  path: '/photography',
  siteName: STUDIOS,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    additionalType: 'https://schema.org/ProfessionalService',
    '@id': `${SITE_URL}/photography`,
    name: STUDIOS,
    url: `${SITE_URL}/photography`,
    telephone: '+61481585990',
    email: PHOTO_CONTACT.email,
    image: DEFAULT_OG_IMAGE,
    areaServed: { '@type': 'City', name: 'Melbourne' },
    sameAs: [PHOTO_CONTACT.instagram, PHOTO_CONTACT.facebook],
    parentOrganization: { '@type': 'Organization', name: 'PRIMEORA', url: `${SITE_URL}/` },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Photography & Videography Services',
      itemListElement: PHOTO_SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title },
      })),
    },
  },
};

export const STUDIOS_FILMS_SEO: SeoOptions = {
  title: 'Films | PRIMEORA Studios Melbourne',
  description:
    'Watch highlight films, property walkthroughs and brand reels by PRIMEORA Studios — videography across Melbourne.',
  path: '/photography/films',
  siteName: STUDIOS,
};

export const STUDIOS_PHOTOS_SEO: SeoOptions = {
  title: 'Photos | PRIMEORA Studios Melbourne',
  description:
    'Browse portraits, family, events, real estate and product photography by PRIMEORA Studios in Melbourne.',
  path: '/photography/portfolio',
  siteName: STUDIOS,
};

export const STUDIOS_CONTACT_SEO: SeoOptions = {
  title: 'Book a Session | PRIMEORA Studios Melbourne',
  description:
    'Book photography, videography or both — portraits, family, events, property or products — with PRIMEORA Studios in Melbourne.',
  path: '/photography/contact',
  siteName: STUDIOS,
};

/* ── Every indexable page (build: pre-rendered HTML + sitemap) ── */

export interface PrerenderRoute {
  seo: SeoOptions;
  /** sitemap.xml hints */
  changefreq: 'weekly' | 'monthly';
  priority: number;
}

export const PRERENDER_ROUTES: PrerenderRoute[] = [
  { seo: LANDING_SEO, changefreq: 'monthly', priority: 0.7 },
  { seo: CLEANING_SEO, changefreq: 'weekly', priority: 1.0 },
  { seo: STUDIOS_HOME_SEO, changefreq: 'weekly', priority: 1.0 },
  { seo: STUDIOS_FILMS_SEO, changefreq: 'weekly', priority: 0.9 },
  { seo: STUDIOS_PHOTOS_SEO, changefreq: 'weekly', priority: 0.8 },
  { seo: STUDIOS_CONTACT_SEO, changefreq: 'monthly', priority: 0.6 },
  ...SUBURBS.map((s) => ({ seo: suburbSeo(s), changefreq: 'monthly' as const, priority: 0.8 })),
];
