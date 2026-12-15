/**
 * Website images managed in Cloudinary (the "CMS").
 *
 * Every image slot on the site has a fixed name, e.g. `cleaning-hero`.
 * To change one: upload a file with that name to Cloudinary and give it the
 * tag `site`. The newest upload for a name wins. Slots with no upload yet keep
 * using the built-in image, so the site never shows a blank.
 * Full list of names: docs/cloudinary-site-images.md
 */
import { CLOUD_NAME, listUrl } from './showreel';

export const SITE_SLOTS = [
  'landing-cleaning',
  'cleaning-hero',
  'cleaning-about',
  'cleaning-service-regular',
  'cleaning-service-vacate',
  'cleaning-service-deep',
  'cleaning-service-movein',
  'cleaning-service-spring',
  'cleaning-service-afterparty',
  'cleaning-work-1-before',
  'cleaning-work-1-after',
  'cleaning-work-2-before',
  'cleaning-work-2-after',
  'cleaning-work-3-before',
  'cleaning-work-3-after',
  'cleaning-work-4-before',
  'cleaning-work-4-after',
  'cleaning-work-5-before',
  'cleaning-work-5-after',
  'studios-portraits',
  'studios-events',
  'studios-property',
  'studios-products',
] as const;
export type SiteSlot = (typeof SITE_SLOTS)[number];

interface Asset {
  id: string;
  v: number;
}
type SlotMap = Partial<Record<SiteSlot, Asset>>;

const BASE = `https://res.cloudinary.com/${CLOUD_NAME}/image`;
const CACHE_KEY = 'primeora:site-media:v1';
const WIDTHS = [480, 800, 1200, 1600, 2000];
/** First-visit wait for Cloudinary before falling back to the built-in image. */
const TIMEOUT_MS = 1200;

/**
 * Cloudinary may store "cleaning-hero.jpg" as `cleaning-hero`,
 * `cleaning-hero_x7k2pq` (random suffix) or `folder/cleaning-hero` — all match.
 */
const slotOf = (publicId: string): SiteSlot | undefined => {
  const name = publicId.split('/').pop()!.toLowerCase();
  const slot = (SITE_SLOTS as readonly string[]).includes(name) ? name : name.replace(/_[a-z0-9]{6}$/, '');
  return (SITE_SLOTS as readonly string[]).includes(slot) ? (slot as SiteSlot) : undefined;
};

function readCache(): SlotMap | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as SlotMap) : null;
  } catch {
    return null;
  }
}

async function fetchSlots(): Promise<SlotMap> {
  const res = await fetch(listUrl('image', 'site'));
  const map: SlotMap = {};
  // 404 = nothing tagged `site` yet; 401 = "Resource list" still restricted.
  if (!res.ok) return save(map);
  const data: { resources?: { public_id: string; version: number; created_at: string }[] } = await res.json();
  [...(data.resources ?? [])]
    .sort((a, b) => a.created_at.localeCompare(b.created_at)) // newest written last → wins
    .forEach((r) => {
      const slot = slotOf(r.public_id);
      if (slot) map[slot] = { id: r.public_id, v: r.version };
    });
  return save(map);
}

function save(map: SlotMap): SlotMap {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(map));
  } catch {
    /* private mode — fine */
  }
  return map;
}

/** Last known answer (repeat visits render instantly from it). */
export let siteMedia: SlotMap | null = typeof window === 'undefined' ? null : readCache();

/** The real answer from Cloudinary (starts as soon as the app loads). */
export const siteMediaLive: Promise<SlotMap> =
  typeof window === 'undefined'
    ? Promise.resolve({})
    : fetchSlots()
        .then((m) => (siteMedia = m))
        .catch(() => siteMedia ?? {});

/** Resolves within TIMEOUT_MS either way, so a slow network never blanks the page. */
export const siteMediaReady: Promise<SlotMap> = Promise.race([
  siteMediaLive,
  new Promise<SlotMap>((r) => setTimeout(() => r(siteMedia ?? {}), TIMEOUT_MS)),
]);

/** Optimised Cloudinary URLs for a slot, or null if nothing is uploaded for it. */
export function cloudinarySources(map: SlotMap | null, slot: SiteSlot) {
  const a = map?.[slot];
  if (!a) return null;
  const url = (w: number) => `${BASE}/upload/f_auto,q_auto,c_limit,w_${w}/v${a.v}/${a.id}`;
  return { src: url(1600), srcSet: WIDTHS.map((w) => `${url(w)} ${w}w`).join(', ') };
}
