/**
 * PRIMEORA Studios — editable content.
 *
 * PORTFOLIO PHOTOS & VIDEOS are managed in Cloudinary, not here — upload and
 * tag them there and they appear on the site automatically (no redeploy).
 * See docs/photography-uploads.md and ./cloudinary.ts.
 * Until real work exists, Cloudinary's free sample photos/clips are shown.
 */

// TODO: replace with photography-specific contact details if they differ.
export const PHOTO_CONTACT = {
  phone: '0481 585 990',
  phoneHref: 'tel:+61481585990',
  email: 'info@primeora.com.au',
  instagram: 'https://www.instagram.com/primeorastudios',
  instagramHandle: '@primeorastudios',
  facebook: 'https://www.facebook.com/share/1JNi3RP5bX/',
  area: 'Melbourne, VIC',
};

/**
 * ⚠️ TEMPORARY STOCK IMAGES (free Unsplash licence, hot-linked — nothing is
 * stored in this repo). Replace each `image` with your OWN photo before
 * launch, e.g. image: '/photography/portrait-cover.jpg', so visitors only
 * ever see work you actually shot.
 */
const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=65`;

export const PHOTO_SERVICES = [
  {
    title: 'Portraits & Family',
    slot: 'studios-portraits',
    blurb: 'Relaxed, natural photo sessions and short family films — at home, in the studio or outdoors.',
    tags: ['Families', 'Couples', 'Family films'],
    image: unsplash('photo-1529518152792-d08317b26e22'),
    imageAlt: 'Family standing together among trees',
    accent: '#00b5be', // brand teal
  },
  {
    title: 'Events & Celebrations',
    slot: 'studios-events',
    blurb: 'Birthdays, engagements, parties and corporate events — photos and highlight films, start to finish.',
    tags: ['Birthdays', 'Corporate', 'Highlight films'],
    image: unsplash('photo-1492684223066-81342ee5ff30'),
    imageAlt: 'People celebrating under falling confetti',
    accent: '#38bdf8', // sky
  },
  {
    title: 'Property & Real Estate',
    slot: 'studios-property',
    blurb: 'Bright, listing-ready photos and walkthrough videos that help homes sell and lease faster.',
    tags: ['Sales', 'Rentals', 'Walkthroughs'],
    image: unsplash('photo-1616137422495-1e9e46e2aa77'),
    imageAlt: 'Bright modern living room with sofa',
    accent: '#2dd4bf', // aqua
  },
  {
    title: 'Products & Brands',
    slot: 'studios-products',
    blurb: 'Clean product photos and scroll-stopping reels for your website, menu or socials.',
    tags: ['E-commerce', 'Menus', 'Reels'],
    image: unsplash('photo-1611930022073-b7a4ba5fcccd'),
    imageAlt: 'Skincare bottle and jars styled on a grey background',
    accent: '#818cf8', // periwinkle
  },
] as const;

export type PhotoCategory = (typeof PHOTO_SERVICES)[number]['title'];

/* ── Packages ─────────────────────────────────────────────────
 * ⚠️ PLACEHOLDER PACKAGES — edit names, inclusions and turnaround to match
 * what you actually offer before launch. Leave `price` empty to show
 * "Get a quote", or set e.g. price: 'From $890'.
 */
export interface Package {
  name: string;
  blurb: string;
  includes: string[];
  price: string;
  popular?: boolean;
}

export const VIDEO_PACKAGES: Package[] = [
  {
    name: 'Event Highlight Film',
    blurb: 'Your celebration, cut into a cinematic film you’ll rewatch for years.',
    includes: ['Up to 4 hours coverage', '3–5 min highlight film, 4K', 'Colour grade + licensed music', '60-sec vertical reel'],
    price: '',
    popular: true,
  },
  {
    name: 'Property Walkthrough',
    blurb: 'Smooth, bright walkthrough videos that make listings stand out.',
    includes: ['60–90 sec gimbal walkthrough', '4K landscape + vertical cut', 'Licensed music', 'Fast turnaround'],
    price: '',
  },
  {
    name: 'Brand & Social Reels',
    blurb: 'Scroll-stopping short-form content for your brand or business.',
    includes: ['Half-day shoot', '6–10 edited reels', 'Hooks, captions & music', 'Monthly packs available'],
    price: '',
  },
  {
    name: 'Family Film',
    blurb: 'A relaxed session turned into a keepsake film of this chapter.',
    includes: ['Up to 2 hours filming', '3–4 min keepsake film', 'Licensed music', 'Online delivery + download'],
    price: '',
  },
];

export const PHOTO_PACKAGES: Package[] = [
  {
    name: 'Portrait Session',
    blurb: 'Families, couples and headshots — natural and relaxed.',
    includes: ['Up to 1 hour', '1 location', '30+ edited images', 'Online gallery'],
    price: '',
    popular: true,
  },
  {
    name: 'Event Coverage',
    blurb: 'Candid and posed coverage from start to finish.',
    includes: ['Hourly coverage', 'Candids + group shots', 'Edited high-res images', 'Online gallery'],
    price: '',
  },
  {
    name: 'Property Photo Set',
    blurb: 'Bright, wide, listing-ready interiors and exteriors.',
    includes: ['Interiors + exteriors', 'HDR editing', 'Web + print sizes', 'Fast turnaround'],
    price: '',
  },
  {
    name: 'Product Set',
    blurb: 'Clean, consistent images for your store, menu or socials.',
    includes: ['Studio or on-location', 'White or styled backgrounds', 'Web-ready sizes', 'Per-product pricing'],
    price: '',
  },
];

export const BUNDLE = {
  name: 'Photo + Video Bundle',
  blurb:
    'One booking, one crew, both stills and film — the easiest way to capture everything. Ask about bundle pricing.',
  includes: ['Photos and film from the same shoot', 'One consistent look across both', 'Single quote and invoice'],
};
