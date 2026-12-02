/**
 * PRIMEORA Photography — all editable content lives here.
 *
 * ADDING YOUR PHOTOS
 * 1. Resize each photo to max 1600px on the long edge and export as JPG/WebP
 *    at ~75–80% quality (aim for under 300 KB each). Full-size camera files
 *    will make the site slow.
 * 2. Put them in /public/photography/ (e.g. public/photography/portrait-1.jpg).
 * 3. Set `src: '/photography/portrait-1.jpg'` on the matching item below.
 * Items without a `src` show a styled placeholder tile.
 */

// TODO: replace with photography-specific contact details if they differ.
export const PHOTO_CONTACT = {
  phone: '0481 585 990',
  phoneHref: 'tel:+61481585990',
  email: 'info@primeora.com.au',
  instagram: '', // e.g. 'https://www.instagram.com/primeora.photography'
  area: 'Melbourne, VIC',
};

export const PHOTO_SERVICES = [
  {
    title: 'Portraits & Family',
    blurb: 'Relaxed, natural sessions at home, in the studio or outdoors.',
  },
  {
    title: 'Events & Celebrations',
    blurb: 'Birthdays, engagements, parties and corporate events — covered start to finish.',
  },
  {
    title: 'Property & Real Estate',
    blurb: 'Bright, wide, listing-ready images that help homes sell and lease faster.',
  },
  {
    title: 'Products & Brands',
    blurb: 'Clean, consistent images for your website, menu or online store.',
  },
] as const;

export type PhotoCategory = (typeof PHOTO_SERVICES)[number]['title'];

export interface Photo {
  src?: string;
  alt: string;
  category: PhotoCategory;
  /** Tall images span two rows in the grid */
  tall?: boolean;
}

export const PHOTOS: Photo[] = [
  { alt: 'Family portrait in golden-hour light', category: 'Portraits & Family', tall: true },
  { alt: 'Living room interior', category: 'Property & Real Estate' },
  { alt: 'Birthday celebration candid', category: 'Events & Celebrations' },
  { alt: 'Product flat-lay', category: 'Products & Brands' },
  { alt: 'Headshot portrait', category: 'Portraits & Family' },
  { alt: 'Kitchen interior', category: 'Property & Real Estate', tall: true },
  { alt: 'Engagement party', category: 'Events & Celebrations' },
  { alt: 'Café menu items', category: 'Products & Brands' },
  { alt: 'Children playing outdoors', category: 'Portraits & Family' },
];
