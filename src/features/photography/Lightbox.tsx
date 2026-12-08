import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';
import type { MediaItem } from './cloudinary';

/** Full-screen viewer for photos and videos. Arrow keys / Esc supported. */
export function Lightbox({
  items,
  index,
  onChange,
  onClose,
}: {
  items: MediaItem[];
  index: number;
  onChange: (i: number) => void;
  onClose: () => void;
}) {
  const item = items[index];
  const go = (d: number) => onChange((index + d + items.length) % items.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [index, items.length, onChange, onClose]);

  if (!item) return null;

  const navBtn =
    'absolute top-1/2 -translate-y-1/2 z-10 grid place-items-center w-12 h-12 rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 transition-colors';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      className="fixed inset-0 z-[100] bg-[#0a1628]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-10"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 z-10 grid place-items-center w-11 h-11 rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
      >
        <X className="w-5 h-5" />
      </button>

      {items.length > 1 && (
        <>
          <button
            className={`${navBtn} left-3 sm:left-6`}
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            className={`${navBtn} right-3 sm:right-6`}
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      <figure className="flex flex-col items-center gap-4 max-w-full max-h-full" onClick={(e) => e.stopPropagation()}>
        {item.kind === 'video' && item.video ? (
          <video
            key={item.id}
            src={item.video}
            poster={item.full}
            controls
            autoPlay
            playsInline
            preload="metadata"
            className="max-h-[78vh] max-w-full rounded-2xl shadow-2xl bg-black"
          />
        ) : item.full || item.src ? (
          <img
            key={item.id}
            src={item.full ?? item.src}
            alt={item.alt}
            className="max-h-[78vh] max-w-full object-contain rounded-2xl shadow-2xl"
          />
        ) : null}
        <figcaption className="ph-mono text-xs tracking-[0.2em] uppercase text-white/60 text-center">
          {item.category} · {String(index + 1).padStart(3, '0')} / {String(items.length).padStart(3, '0')}
        </figcaption>
      </figure>
    </div>
  );
}
