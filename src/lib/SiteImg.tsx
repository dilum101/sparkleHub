import { useEffect, useState, type ImgHTMLAttributes } from 'react';
import { cloudinarySources, siteMedia, siteMediaLive, siteMediaReady, type SiteSlot } from './siteMedia';

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> & {
  /** Cloudinary name for this image — see docs/cloudinary-site-images.md */
  slot: SiteSlot;
  /** Built-in image used until something is uploaded for this slot */
  fallback: string;
  fallbackSrcSet?: string;
};

/**
 * An <img> whose picture is managed in Cloudinary (tag `site`, file named after
 * the slot). Falls back to the built-in image if nothing is uploaded, the
 * network is slow, or Cloudinary is unreachable.
 */
export function SiteImg({ slot, fallback, fallbackSrcSet, sizes = '100vw', ...img }: Props) {
  const [map, setMap] = useState(siteMedia);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    const update = (m: typeof siteMedia) => alive && setMap(m);
    siteMediaReady.then(update);
    siteMediaLive.then(update); // picks up a new upload for repeat visitors
    return () => {
      alive = false;
    };
  }, []);

  // First visit, still asking Cloudinary (max ~1.2 s): reserve the space, load nothing yet.
  if (map === null) return <img {...img} alt={img.alt ?? ''} />;

  const cloud = failed ? null : cloudinarySources(map, slot);
  return (
    <img
      {...img}
      alt={img.alt ?? ''}
      src={cloud?.src ?? fallback}
      srcSet={cloud?.srcSet ?? fallbackSrcSet}
      sizes={sizes}
      onError={(e) => {
        if (cloud) setFailed(true);
        img.onError?.(e);
      }}
    />
  );
}
