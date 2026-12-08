/**
 * Decorative, photography-themed graphics drawn in code (no image downloads).
 * All colours come from the shared PRIMEORA palette: navy + teal.
 */

/* ── Aperture: hexagon iris with blade edges extended to the lens ring ── */
const R = 100; // lens ring
const r = 34; // iris opening
const hex = Array.from({ length: 6 }, (_, k) => {
  const a = (Math.PI / 3) * k - Math.PI / 2;
  return [r * Math.cos(a), r * Math.sin(a)] as const;
});
const blades = hex.map((v, k) => {
  const w = hex[(k + 1) % 6];
  const dx = w[0] - v[0];
  const dy = w[1] - v[1];
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  // extend the edge beyond w until it meets the ring: |w + t·u| = R
  const b = w[0] * ux + w[1] * uy;
  const c = w[0] * w[0] + w[1] * w[1] - R * R;
  const t = -b + Math.sqrt(b * b - c);
  return `M${v[0].toFixed(2)},${v[1].toFixed(2)} L${(w[0] + ux * t).toFixed(2)},${(w[1] + uy * t).toFixed(2)}`;
});

export function Aperture({
  className = '',
  stroke = 'currentColor',
}: {
  className?: string;
  stroke?: string;
}) {
  return (
    <svg viewBox="-110 -110 220 220" className={className} aria-hidden="true">
      <circle r={R} fill="none" stroke={stroke} strokeWidth="1.5" />
      <circle r={R + 7} fill="none" stroke={stroke} strokeWidth="0.75" strokeDasharray="2 5" />
      {blades.map((d, i) => (
        <path key={i} d={d} stroke={stroke} strokeWidth="1.5" fill="none" />
      ))}
      <polygon
        points={hex.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ')}
        fill="none"
        stroke={stroke}
        strokeWidth="1.5"
      />
    </svg>
  );
}

/* ── Four viewfinder corner brackets ── */
export const Corners = ({ className = '' }: { className?: string }) => (
  <div className={`ph-corners ${className}`} aria-hidden="true">
    <span />
    <span />
    <span />
    <span />
  </div>
);

/* ── Camera viewfinder mock: the hero's centrepiece ── */
/** Autoplay is skipped for reduced-motion and data-saver visitors (poster only). */
const canAutoplay = () =>
  typeof window !== 'undefined' &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
  !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

export interface ViewfinderMedia {
  loop?: string;
  loopSmall?: string;
  poster?: string;
}

export function Viewfinder({ className = '', media }: { className?: string; media?: ViewfinderMedia }) {
  const play = media?.loop && canAutoplay();
  const loopSrc = typeof window !== 'undefined' && window.innerWidth < 768 ? media?.loopSmall : media?.loop;
  return (
    <div
      className={`relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-white/[0.15] shadow-[0_40px_120px_-20px_rgba(0,181,190,0.35)] ${className}`}
      style={{
        background:
          'radial-gradient(120% 80% at 20% 10%, #0d3d4d 0%, transparent 60%), linear-gradient(160deg, #1b3a6b 0%, #0d1f3c 55%, #0a1628 100%)',
      }}
      aria-hidden="true"
    >
      {/* "scene": soft light orbs */}
      <div className="ph-drift absolute -top-10 -left-10 w-3/4 h-3/4 rounded-full bg-[#00b5be]/[0.35] blur-3xl" />
      <div className="ph-drift-rev absolute bottom-0 right-0 w-2/3 h-2/3 rounded-full bg-[#1b3a6b] blur-3xl" />
      <div className="ph-drift absolute top-1/3 left-1/4 w-1/3 h-1/3 rounded-full bg-white/20 blur-2xl" />

      {/* live footage (showreel loop) */}
      {media?.poster && (
        <>
          {play ? (
            <video
              src={loopSrc}
              poster={media.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <img src={media.poster} alt="" className="absolute inset-0 w-full h-full object-cover" />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/50 via-[#0a1628]/10 to-[#0a1628]/60" />
        </>
      )}

      {/* rule-of-thirds grid */}
      <div className="absolute inset-0">
        {[33.33, 66.66].map((p) => (
          <div key={`v${p}`} className="absolute top-0 bottom-0 w-px bg-white/10" style={{ left: `${p}%` }} />
        ))}
        {[33.33, 66.66].map((p) => (
          <div key={`h${p}`} className="absolute left-0 right-0 h-px bg-white/10" style={{ top: `${p}%` }} />
        ))}
      </div>

      {/* aperture ghost */}
      <Aperture className="ph-spin-slow absolute left-1/2 top-1/2 w-[85%] -translate-x-1/2 -translate-y-1/2 text-white/10" />

      {/* scan line */}
      <div className="ph-scan absolute left-0 right-0 h-16 bg-gradient-to-b from-transparent via-[#00b5be]/[0.15] to-transparent" />

      {/* focus square */}
      <div className="ph-focus absolute left-1/2 top-1/2 w-24 h-24 sm:w-28 sm:h-28">
        <div className="absolute inset-0 border-2 border-[#00b5be] rounded-md" />
        <div className="absolute left-1/2 top-1/2 w-3 h-px -translate-x-1/2 bg-[#00b5be]" />
        <div className="absolute left-1/2 top-1/2 h-3 w-px -translate-y-1/2 bg-[#00b5be]" />
      </div>

      <Corners />

      {/* top HUD */}
      <div className="ph-mono absolute top-6 left-7 right-7 flex items-center justify-between text-[11px] tracking-widest text-white/80">
        <span className="flex items-center gap-2">
          <span className="ph-blink w-2 h-2 rounded-full bg-[#00b5be]" /> REC
        </span>
        <span>RAW · 4K</span>
        <span className="flex items-center gap-1">
          <span className="inline-block w-5 h-2.5 rounded-sm border border-white/70 p-[1px]">
            <span className="block h-full w-4/5 bg-[#00b5be] rounded-[1px]" />
          </span>
        </span>
      </div>

      {/* exposure scale */}
      <div className="ph-mono absolute bottom-16 left-1/2 -translate-x-1/2 flex items-end gap-2 text-[9px] text-white/50">
        {['-2', '·', '-1', '·', '0', '·', '+1', '·', '+2'].map((t, i) => (
          <span key={i} className={`flex flex-col items-center gap-1 ${i === 4 ? 'text-[#00b5be]' : ''}`}>
            <span className={`w-px ${i % 2 ? 'h-1.5' : 'h-2.5'} ${i === 4 ? 'bg-[#00b5be]' : 'bg-white/40'}`} />
            {t}
          </span>
        ))}
      </div>

      {/* bottom HUD */}
      <div className="ph-mono absolute bottom-6 left-7 right-7 flex items-center justify-between text-[11px] sm:text-xs tracking-wider text-white">
        <span>ƒ/1.8</span>
        <span>1/250</span>
        <span>ISO 100</span>
        <span className="text-[#00b5be]">35mm</span>
      </div>
    </div>
  );
}
