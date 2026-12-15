/**
 * Portfolio media from Cloudinary — photos AND videos, no redeploy needed.
 *
 * HOW IT WORKS
 * Upload to Cloudinary and give each file ONE category tag:
 *   portraits · events · property · products
 * Extra tags for videos:
 *   featured — on a video: home page "Featured films" (newest 4);
 *              on a photo: home page "Featured photos" (newest 6)
 *   showreel — the hero loop + "Watch showreel" film (newest one wins)
 * The site reads Cloudinary's public "list by tag" feed for each tag, newest
 * first. Set the asset's Title (shown on film cards) and Description (alt text).
 * Full guide: docs/photography-uploads.md
 *
 * SECURITY: only the cloud name lives here — it is public by design (it's in
 * every image URL). The API key/secret are NEVER needed by the website and must
 * never be committed or put in frontend code.
 */
import { useEffect, useState } from 'react';
import type { PhotoCategory } from './data';

import { CLOUD_NAME, listUrl } from '../../lib/showreel';

export { CLOUD_NAME };
const BASE = `https://res.cloudinary.com/${CLOUD_NAME}`;

/** Cloudinary tag → site category */
export const CATEGORY_TAGS: Record<string, PhotoCategory> = {
  portraits: 'Portraits & Family',
  events: 'Events & Celebrations',
  property: 'Property & Real Estate',
  products: 'Products & Brands',
};

export interface MediaItem {
  id: string;
  kind: 'image' | 'video';
  category: PhotoCategory;
  alt: string;
  /** Short title (Cloudinary "Title"), shown on film cards */
  title?: string;
  /** Still image for the tile (the photo, or the video's poster frame) */
  src?: string;
  srcSet?: string;
  /** Large image for the lightbox */
  full?: string;
  /** Streamable MP4 with sound (videos only) — only loaded on play */
  video?: string;
  /** Short, muted, compressed loop for autoplay backgrounds (videos only) */
  loop?: string;
  loopSmall?: string;
  tall?: boolean;
  createdAt?: string;
  placeholder?: boolean;
}

interface ListResource {
  public_id: string;
  version: number;
  width: number;
  height: number;
  created_at: string;
  context?: { custom?: { alt?: string; caption?: string } };
}

const WIDTHS = [480, 800, 1200, 1600];

// f_auto/q_auto: Cloudinary picks WebP/AVIF and the right quality per device.
const imageUrl = (r: ListResource, w: number) =>
  `${BASE}/image/upload/f_auto,q_auto,c_limit,w_${w}/v${r.version}/${r.public_id}`;
// Poster = a frame from the start of the video, delivered as an image.
const posterUrl = (r: ListResource, w: number) =>
  `${BASE}/video/upload/so_0,f_auto,q_auto,c_limit,w_${w}/v${r.version}/${r.public_id}.jpg`;
const videoUrl = (r: ListResource) =>
  `${BASE}/video/upload/q_auto,vc_auto,c_limit,w_1280/v${r.version}/${r.public_id}.mp4`;
// 12 s, no audio, low bitrate: ~0.5–1.5 MB — cheap enough to autoplay.
const loopUrl = (r: ListResource, w: number) =>
  `${BASE}/video/upload/so_0,du_12,ac_none,q_auto:low,vc_auto,c_limit,w_${w}/v${r.version}/${r.public_id}.mp4`;

function toItem(r: ListResource, kind: MediaItem['kind'], category: PhotoCategory): MediaItem {
  const still = kind === 'image' ? imageUrl : posterUrl;
  const ctx = r.context?.custom ?? {};
  return {
    id: `${kind}:${r.public_id}`,
    kind,
    category,
    title: ctx.caption,
    alt: ctx.alt || ctx.caption || `${category} ${kind === 'video' ? 'film' : 'photo'} by PRIMEORA`,
    src: still(r, 800),
    srcSet: WIDTHS.map((w) => `${still(r, w)} ${w}w`).join(', '),
    full: still(r, 1600),
    video: kind === 'video' ? videoUrl(r) : undefined,
    loop: kind === 'video' ? loopUrl(r, 1280) : undefined,
    loopSmall: kind === 'video' ? loopUrl(r, 720) : undefined,
    tall: r.height > r.width * 1.15,
    createdAt: r.created_at,
  };
}

async function fetchList(kind: MediaItem['kind'], tag: string): Promise<ListResource[]> {
  // 404 = nothing uploaded with this tag yet; 401 = "Resource list" still restricted.
  const res = await fetch(listUrl(kind, tag));
  if (!res.ok) {
    if (res.status === 401 && import.meta.env.DEV) {
      console.warn(
        'Cloudinary list is restricted — enable it: Settings → Security → untick "Resource list" under Restricted media types.',
      );
    }
    return [];
  }
  const data: { resources?: ListResource[] } = await res.json();
  return data.resources ?? [];
}

const newestFirst = (a: { createdAt?: string }, b: { createdAt?: string }) =>
  (b.createdAt ?? '').localeCompare(a.createdAt ?? '');

/* ── Placeholders (free Cloudinary sample videos in this account) ── */

const sample = (public_id: string, caption: string, alt: string): ListResource => ({
  public_id,
  version: 1,
  width: 1920,
  height: 1080,
  created_at: '',
  context: { custom: { caption, alt } },
});

/** ⚠️ PLACEHOLDER FILMS — Cloudinary's free sample clips. Replaced automatically
 *  as soon as you upload your own videos with a category tag. */
const PLACEHOLDER_FILMS: MediaItem[] = [
  [sample('samples/dance-2', 'Engagement highlight film', 'Couple dancing in a bright hall'), 'Events & Celebrations'],
  [sample('samples/cld-sample-video', 'Brand social reel', 'Stylish portrait in front of a mural'), 'Products & Brands'],
  [sample('samples/elephants', 'Cinematic b-roll', 'Elephants walking across open plains'), 'Portraits & Family'],
  [sample('samples/sea-turtle', 'Underwater b-roll', 'Sea turtle swimming over a reef'), 'Products & Brands'],
].map(([r, cat], i) => ({
  ...toItem(r as ListResource, 'video', cat as PhotoCategory),
  id: `placeholder-film:${i}`,
  placeholder: true,
}));

/** ⚠️ PLACEHOLDER PHOTOS — Cloudinary's free sample images. Replaced
 *  automatically as soon as you upload your own photos with a category tag. */
const PLACEHOLDER_PHOTOS: MediaItem[] = (
  [
    ['samples/two-ladies', 'Two friends laughing outdoors', 'Portraits & Family', true],
    ['samples/chair-and-coffee-table', 'Styled living room corner', 'Property & Real Estate'],
    ['samples/people/jazz', 'Live band at an evening event', 'Events & Celebrations'],
    ['samples/ecommerce/accessories-bag', 'Leather bag product shot', 'Products & Brands'],
    ['samples/man-portrait', 'Natural-light headshot', 'Portraits & Family'],
    ['samples/people/kitchen-bar', 'Kitchen bar interior', 'Property & Real Estate'],
    ['samples/imagecon-group', 'Group photo at a conference', 'Events & Celebrations'],
    ['samples/breakfast', 'Café breakfast flat-lay', 'Products & Brands'],
    ['samples/outdoor-woman', 'Outdoor portrait', 'Portraits & Family'],
  ] as [string, string, PhotoCategory, boolean?][]
).map(([id, alt, category, tall], i) => ({
  ...toItem({ ...sample(id, '', alt), height: tall ? 2400 : 1080 }, 'image', category),
  title: undefined,
  id: `placeholder:${i}`,
  placeholder: true,
}));

/* ── Loading ── */

export interface Portfolio {
  photos: MediaItem[];
  films: MediaItem[];
  /** Photos + films together, newest first */
  all: MediaItem[];
  featured: MediaItem[];
  /** Home page "Featured photos": tagged `featured`, else newest photos */
  featuredPhotos: MediaItem[];
  showreel: MediaItem;
}

let cache: Promise<Portfolio> | null = null;

async function load(): Promise<Portfolio> {
  const tags = Object.keys(CATEGORY_TAGS);
  const [images, videos, featuredRaw, showreelRaw, featuredPhotosRaw] = await Promise.all([
    Promise.all(tags.map((t) => fetchList('image', t).then((rs) => rs.map((r) => toItem(r, 'image', CATEGORY_TAGS[t]))))),
    Promise.all(tags.map((t) => fetchList('video', t).then((rs) => rs.map((r) => toItem(r, 'video', CATEGORY_TAGS[t]))))),
    fetchList('video', 'featured'),
    fetchList('video', 'showreel'),
    fetchList('image', 'featured'),
  ]);

  const dedupe = (list: MediaItem[]) => {
    const seen = new Set<string>();
    return list.filter((m) => !seen.has(m.id) && seen.add(m.id)).sort(newestFirst);
  };
  const livePhotos = dedupe(images.flat());
  const liveFilms = dedupe(videos.flat());

  const photos = livePhotos.length ? livePhotos : PLACEHOLDER_PHOTOS;
  const films = liveFilms.length ? liveFilms : PLACEHOLDER_FILMS;

  // Featured: tagged "featured" (keeping their category), else newest films.
  const byId = new Map(liveFilms.map((f) => [f.id, f]));
  const tagged = featuredRaw
    .map((r) => byId.get(`video:${r.public_id}`) ?? toItem(r, 'video', 'Events & Celebrations'))
    .sort(newestFirst);
  const featured = (tagged.length ? tagged : films).slice(0, 4);

  const photoById = new Map(livePhotos.map((p) => [p.id, p]));
  const taggedPhotos = featuredPhotosRaw
    .map((r) => photoById.get(`image:${r.public_id}`) ?? toItem(r, 'image', 'Portraits & Family'))
    .sort(newestFirst);
  // Always 6 tiles so the home grid stays full: featured first, then your other
  // newest photos, then sample placeholders until you've uploaded enough.
  const seenPhoto = new Set<string>();
  const featuredPhotos = [...taggedPhotos, ...livePhotos, ...PLACEHOLDER_PHOTOS]
    .filter((p) => !seenPhoto.has(p.id) && seenPhoto.add(p.id))
    .slice(0, 6);

  const reelRaw = [...showreelRaw].sort((a, b) => b.created_at.localeCompare(a.created_at))[0];
  const showreel = reelRaw
    ? toItem(reelRaw, 'video', 'Events & Celebrations')
    : (featured[0] ?? PLACEHOLDER_FILMS[0]);

  const all =
    livePhotos.length || liveFilms.length
      ? dedupe([...livePhotos, ...liveFilms])
      : // placeholders: interleave so the home grid shows both kinds
        PLACEHOLDER_PHOTOS.flatMap((p, i) => (PLACEHOLDER_FILMS[i] ? [PLACEHOLDER_FILMS[i], p] : [p]));

  return { photos, films, all, featured, featuredPhotos, showreel };
}

function loadPortfolio(): Promise<Portfolio> {
  cache ??= load().catch(() => ({
    photos: PLACEHOLDER_PHOTOS,
    films: PLACEHOLDER_FILMS,
    all: PLACEHOLDER_PHOTOS,
    featured: PLACEHOLDER_FILMS,
    featuredPhotos: PLACEHOLDER_PHOTOS.slice(0, 6),
    showreel: PLACEHOLDER_FILMS[0],
  }));
  return cache;
}

export function usePortfolio(): Portfolio & { loading: boolean } {
  const [state, setState] = useState<(Portfolio & { loading: boolean }) | null>(null);
  useEffect(() => {
    let alive = true;
    loadPortfolio().then((p) => alive && setState({ ...p, loading: false }));
    return () => {
      alive = false;
    };
  }, []);
  return (
    state ?? {
      photos: [],
      films: [],
      all: [],
      featured: [],
      featuredPhotos: [],
      showreel: PLACEHOLDER_FILMS[0],
      loading: true,
    }
  );
}

/** For search engines: VideoObject structured data for real (non-placeholder) films. */
export const videoJsonLd = (films: MediaItem[]) =>
  films
    .filter((f) => !f.placeholder && f.video)
    .slice(0, 12)
    .map((f) => ({
      '@type': 'VideoObject',
      name: f.title || f.alt,
      description: f.alt,
      thumbnailUrl: f.full,
      contentUrl: f.video,
      uploadDate: f.createdAt,
    }));
