/**
 * PRIMEORA Cleaning — official profiles, kept in one place so the website,
 * footer and Google structured data always agree (consistent "NAP" helps local SEO).
 */

/** Google Business Profile ("PrimeOra, Altona North VIC") — stable Maps link by place CID. */
export const GOOGLE_BUSINESS_URL = 'https://maps.google.com/?cid=6296694556265546024';

/** Same business in Google's Knowledge Graph (tracking parameters removed). */
export const GOOGLE_KNOWLEDGE_URL = 'https://www.google.com/search?kgmid=/g/11zz6f751l';

export const CLEANING_FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61594315407894';

/** schema.org `sameAs` for PRIMEORA Cleaning. */
export const CLEANING_SAME_AS = [GOOGLE_BUSINESS_URL, GOOGLE_KNOWLEDGE_URL, CLEANING_FACEBOOK_URL];

/** Location as listed on the Google Business Profile. */
export const CLEANING_ADDRESS = {
  '@type': 'PostalAddress',
  addressLocality: 'Altona North',
  addressRegion: 'VIC',
  postalCode: '3025',
  addressCountry: 'AU',
} as const;
