/**
 * Tiny, dependency-free showreel lookup used by the landing page, so it doesn't
 * pull in the whole photography bundle. Reads the newest Cloudinary video tagged
 * `showreel`; falls back to a free Cloudinary sample clip until one exists.
 */
export const CLOUD_NAME = 'dxvuwmoa';
const BASE = `https://res.cloudinary.com/${CLOUD_NAME}/video/upload`;

export interface Reel {
  loop: string;
  loopSmall: string;
  poster: string;
}

const reel = (publicId: string, version = 1): Reel => ({
  // 12 s, muted, low bitrate (~0.6–1.3 MB)
  loop: `${BASE}/so_0,du_12,ac_none,q_auto:low,vc_auto,c_limit,w_1280/v${version}/${publicId}.mp4`,
  loopSmall: `${BASE}/so_0,du_12,ac_none,q_auto:low,vc_auto,c_limit,w_720/v${version}/${publicId}.mp4`,
  poster: `${BASE}/so_0,f_auto,q_auto,c_limit,w_1280/v${version}/${publicId}.jpg`,
});

/** ⚠️ Placeholder: Cloudinary's free sample clip in this account. */
export const SAMPLE_REEL = reel('samples/dance-2');

export async function fetchShowreel(): Promise<Reel> {
  try {
    const res = await fetch(`https://res.cloudinary.com/${CLOUD_NAME}/video/list/showreel.json`);
    if (!res.ok) return SAMPLE_REEL;
    const data: { resources?: { public_id: string; version: number; created_at: string }[] } = await res.json();
    const newest = (data.resources ?? []).sort((a, b) => b.created_at.localeCompare(a.created_at))[0];
    return newest ? reel(newest.public_id, newest.version) : SAMPLE_REEL;
  } catch {
    return SAMPLE_REEL;
  }
}

/** Autoplay is skipped for reduced-motion and data-saver visitors (poster only). */
export const canAutoplay = () =>
  typeof window !== 'undefined' &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
  !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
