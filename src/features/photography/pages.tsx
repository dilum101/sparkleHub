import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Camera,
  Check,
  Clapperboard,
  Images,
  Mail,
  MapPin,
  Package,
  PartyPopper,
  Phone,
  Play,
  Users,
  Video,
  type LucideIcon,
} from 'lucide-react';
import { useState, type FormEvent, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SITE_URL, useSeo } from '../../lib/seo';
import {
  BUNDLE,
  PHOTO_CONTACT,
  PHOTO_PACKAGES,
  PHOTO_SERVICES,
  VIDEO_PACKAGES,
  type Package as PackageInfo,
  type PhotoCategory,
} from './data';
import { usePortfolio, videoJsonLd, type MediaItem } from './cloudinary';
import { Lightbox } from './Lightbox';
import { SocialBand, SocialIcons } from './Socials';
import { Aperture, Corners, Viewfinder } from './graphics';

// Same palette as the cleaning site (navy #1b3a6b / #0d1f3c / #0a1628, teal #00b5be),
// pushed into a bolder, more graphic editorial style.

const SITE_NAME = 'PRIMEORA Studios';
const INK = '#0a1628';

const CATEGORY_ICON: Record<PhotoCategory, LucideIcon> = {
  'Portraits & Family': Users,
  'Events & Celebrations': PartyPopper,
  'Property & Real Estate': Building2,
  'Products & Brands': Package,
};

const CATEGORY_BG: Record<PhotoCategory, string> = {
  'Portraits & Family':
    'radial-gradient(90% 70% at 25% 20%, rgba(0,181,190,0.75) 0%, transparent 60%), linear-gradient(160deg, #1b3a6b, #0a1628)',
  'Events & Celebrations':
    'linear-gradient(135deg, #00b5be 0%, #1b3a6b 65%, #0d1f3c 100%)',
  'Property & Real Estate':
    'repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 36px), linear-gradient(200deg, #0d3d4d, #0d1f3c)',
  'Products & Brands':
    'radial-gradient(60% 60% at 70% 70%, #ffffff 0%, transparent 70%), linear-gradient(140deg, #e0f7f8, #00b5be)',
};

/** Hot-linked Unsplash images can be resized by URL — serve phones a smaller file. */
const responsiveSrcSet = (url: string) =>
  url.includes('images.unsplash.com')
    ? [600, 900, 1400].map((w) => `${url.replace(/([?&])w=\d+/, `$1w=${w}`)} ${w}w`).join(', ')
    : undefined;

/* ── Small building blocks ──────────────────────────────── */

const Kicker = ({ children, dark = false }: { children: ReactNode; dark?: boolean }) => (
  <p
    className={`ph-mono text-xs tracking-[0.3em] uppercase flex items-center gap-3 ${
      dark ? 'text-[#00b5be]' : 'text-[#009aa2]'
    }`}
  >
    <span className={`h-px w-10 ${dark ? 'bg-[#00b5be]' : 'bg-[#009aa2]'}`} />
    {children}
  </p>
);

const GlassButton = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link
    to={to}
    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/5 px-7 py-[0.9rem] text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/[0.15] hover:border-white/50 font-heading"
  >
    {children}
  </Link>
);

/** Dark hero band used by every photography page */
function DarkHero({ children, compact = false }: { children: ReactNode; compact?: boolean }) {
  return (
    <section className="ph-grain relative overflow-hidden" style={{ background: INK }}>
      <div className="ph-drift absolute -top-40 -left-40 w-[36rem] h-[36rem] rounded-full bg-[#00b5be]/20 blur-3xl pointer-events-none" />
      <div className="ph-drift-rev absolute -bottom-48 right-0 w-[40rem] h-[40rem] rounded-full bg-[#1b3a6b]/70 blur-3xl pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '32px 32px' }}
      />
      <div
        className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${compact ? 'py-20 sm:py-24' : 'py-16 sm:py-20 lg:py-24'}`}
      >
        {children}
      </div>
    </section>
  );
}

/* ── Gallery ─────────────────────────────────────────────── */

function PhotoTile({
  item,
  index,
  spanClass,
  onOpen,
}: {
  item: MediaItem;
  index: number;
  /** Overrides the default tall/normal sizing (used by the full-screen home grid) */
  spanClass?: string;
  onOpen?: () => void;
}) {
  const Icon = CATEGORY_ICON[item.category];
  const light = item.category === 'Products & Brands';
  const clickable = Boolean(onOpen && item.src);
  return (
    <figure
      className={`ph-tile relative overflow-hidden rounded-3xl group ${spanClass ?? (item.tall ? 'row-span-2' : '')} ${
        clickable ? 'cursor-pointer' : ''
      }`}
      style={item.src ? undefined : { background: CATEGORY_BG[item.category] }}
      onClick={clickable ? onOpen : undefined}
    >
      {item.src ? (
        <img
          src={item.src}
          srcSet={item.srcSet}
          sizes="(min-width: 1024px) 34vw, (min-width: 768px) 33vw, 50vw"
          alt={item.alt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <>
          <Icon
            className={`absolute -right-6 -bottom-6 w-40 h-40 transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6 ${
              light ? 'text-[#1b3a6b]/[0.15]' : 'text-white/10'
            }`}
            strokeWidth={1}
          />
          <span className="sr-only">{item.alt}</span>
        </>
      )}
      {item.kind === 'video' && (
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center w-16 h-16 rounded-full bg-white/20 border border-white/40 backdrop-blur-md text-white shadow-[0_0_40px_rgba(0,181,190,0.6)] transition-transform duration-300 group-hover:scale-110">
          <Play className="w-6 h-6 translate-x-0.5" fill="currentColor" />
        </span>
      )}
      {item.src && <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />}
      <Corners />
      {clickable && (
        <button type="button" className="absolute inset-0" aria-label={`Open ${item.kind}: ${item.alt}`} />
      )}
      <figcaption
        className={`ph-mono absolute left-5 bottom-4 right-5 flex items-center justify-between text-[10px] sm:text-[11px] tracking-[0.2em] uppercase pointer-events-none ${
          light && !item.src ? 'text-[#1b3a6b]' : 'text-white'
        }`}
      >
        <span className="flex items-center gap-1.5">
          {item.kind === 'video' && <Video className="w-3.5 h-3.5" />}
          {item.category.split(' ')[0]}
        </span>
        <span className="opacity-60">{String(index + 1).padStart(3, '0')}</span>
      </figcaption>
    </figure>
  );
}

const SkeletonTile = ({ spanClass = '' }: { spanClass?: string }) => (
  <div className={`rounded-3xl bg-white/[0.06] animate-pulse ${spanClass}`} />
);

const PAGE_SIZE = 12;

function Gallery({ items, loading }: { items: MediaItem[]; loading: boolean }) {
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [open, setOpen] = useState<number | null>(null);
  const shown = items.slice(0, limit);
  const viewable = shown.filter((m) => m.src);

  return (
    <>
      <div className="grid grid-flow-row-dense grid-cols-2 md:grid-cols-3 auto-rows-[150px] sm:auto-rows-[230px] gap-3 sm:gap-4">
        {loading
          ? Array.from({ length: 6 }, (_, i) => <SkeletonTile key={i} spanClass={i === 0 ? 'row-span-2' : ''} />)
          : shown.map((m, i) => (
              <PhotoTile key={m.id} item={m} index={i} onOpen={() => setOpen(viewable.indexOf(m))} />
            ))}
      </div>
      {!loading && items.length > limit && (
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => setLimit((l) => l + PAGE_SIZE)}
            className="ph-mono rounded-full border border-white/20 bg-white/5 px-6 py-3 text-xs uppercase tracking-widest text-white hover:bg-white/[0.12] transition-colors"
          >
            Load more · {items.length - limit} left
          </button>
        </div>
      )}
      {open !== null && open >= 0 && (
        <Lightbox items={viewable} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
      )}
    </>
  );
}

/* ── Films ──────────────────────────────────────────────── */

/** Film card: poster + play button; hovering (mouse only) plays a short muted preview. */
function FilmCard({
  film,
  big = false,
  className = '',
  onOpen,
}: {
  film: MediaItem;
  big?: boolean;
  className?: string;
  onOpen: () => void;
}) {
  const [preview, setPreview] = useState(false);
  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={(e) => e.nativeEvent instanceof MouseEvent && film.loopSmall && setPreview(true)}
      onMouseLeave={() => setPreview(false)}
      className={`ph-tile group relative overflow-hidden rounded-3xl text-left aspect-video ${className}`}
      aria-label={`Play film: ${film.title || film.alt}`}
    >
      {film.src && (
        <img
          src={film.src}
          srcSet={film.srcSet}
          sizes={big ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
          alt={film.alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      )}
      {preview && (
        <video
          src={film.loopSmall}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/90 via-[#0a1628]/20 to-transparent" />
      <Corners />
      <span
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center rounded-full bg-white/20 border border-white/40 backdrop-blur-md text-white shadow-[0_0_50px_rgba(129,140,248,0.6)] transition-all duration-300 group-hover:scale-110 group-hover:bg-white/30 ${
          big ? 'w-24 h-24' : 'w-14 h-14'
        } ${preview ? 'opacity-0' : ''}`}
      >
        <Play className={`${big ? 'w-9 h-9' : 'w-5 h-5'} translate-x-0.5`} fill="currentColor" />
      </span>
      <span className="ph-mono absolute top-4 left-5 flex items-center gap-2 text-[10px] tracking-[0.2em] text-white/[0.85]">
        <span className="ph-blink w-1.5 h-1.5 rounded-full bg-[#ff4d6d]" /> 4K · FILM
      </span>
      <span className={`absolute left-5 right-5 bottom-4 ${big ? 'sm:left-8 sm:bottom-7' : ''}`}>
        <span className="ph-mono block text-[10px] tracking-[0.2em] uppercase text-[#5eead4]">{film.category}</span>
        <span
          className={`mt-1 block font-heading font-black uppercase tracking-tight leading-none text-white ${
            big ? 'text-2xl sm:text-4xl' : 'text-lg'
          }`}
        >
          {film.title || film.alt}
        </span>
      </span>
    </button>
  );
}

/* ── Packages ───────────────────────────────────────────── */

const contactLink = (service: string, pkg?: string) =>
  `/photography/contact?service=${encodeURIComponent(service)}${pkg ? `&package=${encodeURIComponent(pkg)}` : ''}`;

function PackageCard({ pkg, service, accent }: { pkg: PackageInfo; service: string; accent: string }) {
  return (
    <div
      className={`relative flex flex-col rounded-[1.75rem] p-7 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 ${
        pkg.popular ? 'bg-white/[0.1]' : 'bg-white/[0.05]'
      }`}
      style={{
        border: `1px solid ${pkg.popular ? accent : 'rgba(255,255,255,0.12)'}`,
        boxShadow: pkg.popular ? `0 30px 80px -30px ${accent}` : undefined,
      }}
    >
      {pkg.popular && (
        <span
          className="ph-mono absolute -top-3 left-7 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#0a1628]"
          style={{ background: accent }}
        >
          Most popular
        </span>
      )}
      <h3 className="font-heading font-black uppercase tracking-tight text-xl text-white">{pkg.name}</h3>
      <p className="mt-2 text-sm text-white/[0.65] leading-relaxed">{pkg.blurb}</p>
      <ul className="mt-5 space-y-2.5 flex-1">
        {pkg.includes.map((x) => (
          <li key={x} className="flex items-start gap-2.5 text-sm text-white/[0.85]">
            <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: accent }} /> {x}
          </li>
        ))}
      </ul>
      <p className="mt-6 font-heading font-black text-2xl text-white">{pkg.price || 'Get a quote'}</p>
      <Link
        to={contactLink(service, pkg.name)}
        className={`mt-4 inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition-colors ${
          pkg.popular ? 'text-[#0a1628]' : 'text-white border border-white/20 hover:bg-white/10'
        }`}
        style={pkg.popular ? { background: accent } : undefined}
      >
        Enquire <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

function Packages() {
  const [tab, setTab] = useState<'video' | 'photo'>('video');
  const isVideo = tab === 'video';
  const accent = isVideo ? '#818cf8' : '#00b5be';
  const tabs = [
    { id: 'video' as const, label: 'Videography', Icon: Clapperboard },
    { id: 'photo' as const, label: 'Photography', Icon: Camera },
  ];
  return (
    <section
      className="ph-grain relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #0a1628 0%, #0d1f3c 50%, #0d3d4d 100%)' }}
    >
      <div className="ph-drift absolute -top-40 -right-20 w-[36rem] h-[36rem] rounded-full bg-[#818cf8]/20 blur-3xl pointer-events-none" />
      <div className="ph-drift-rev absolute -bottom-40 -left-32 w-[34rem] h-[34rem] rounded-full bg-[#00b5be]/20 blur-3xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <Kicker dark>Packages</Kicker>
            <h2 className="mt-3 font-heading font-black uppercase tracking-tighter leading-[0.95] text-4xl sm:text-5xl xl:text-6xl text-white">
              Pick your <span className="ph-gradient-text">package.</span>
            </h2>
          </div>
          <div role="tablist" className="inline-flex self-start rounded-full border border-white/[0.15] bg-white/[0.06] p-1">
            {tabs.map(({ id, label, Icon }) => (
              <button
                key={id}
                role="tab"
                aria-selected={tab === id}
                onClick={() => setTab(id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
                  tab === id
                    ? 'text-white bg-gradient-to-r from-[#818cf8] to-[#00b5be] shadow-[0_8px_30px_-8px_rgba(129,140,248,0.8)]'
                    : 'text-white/[0.65] hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" /> {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {(isVideo ? VIDEO_PACKAGES : PHOTO_PACKAGES).map((p) => (
            <PackageCard key={p.name} pkg={p} service={isVideo ? 'Videography' : 'Photography'} accent={accent} />
          ))}
        </div>

        {/* Bundle — the upsell */}
        <div className="ph-ring mt-8 rounded-[2rem] p-[2px]">
          <div className="rounded-[calc(2rem-2px)] bg-[#0a1628]/90 px-7 py-8 sm:px-10 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10">
            <div className="flex items-center gap-2 shrink-0">
              <span className="grid place-items-center w-12 h-12 rounded-2xl bg-[#00b5be] text-[#0a1628]"><Camera className="w-5 h-5" /></span>
              <span className="text-2xl font-black text-white/60">+</span>
              <span className="grid place-items-center w-12 h-12 rounded-2xl bg-[#818cf8] text-[#0a1628]"><Clapperboard className="w-5 h-5" /></span>
            </div>
            <div className="flex-1">
              <h3 className="font-heading font-black uppercase tracking-tight text-2xl text-white">{BUNDLE.name}</h3>
              <p className="mt-2 text-white/70 leading-relaxed max-w-2xl">{BUNDLE.blurb}</p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
                {BUNDLE.includes.map((x) => (
                  <li key={x} className="flex items-center gap-2 text-sm text-white/[0.85]">
                    <Check className="w-4 h-4 text-[#5eead4]" /> {x}
                  </li>
                ))}
              </ul>
            </div>
            <Link to={contactLink('Photo + Video')} className="btn-primary btn-glow justify-center rounded-2xl shrink-0">
              Ask about the bundle <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── /photography ────────────────────────────────────────── */

export function PhotographyHome() {
  const recent = usePortfolio();
  const recentItems = recent.featuredPhotos;
  const recentViewable = recentItems.filter((m) => m.src);
  const [recentOpen, setRecentOpen] = useState<number | null>(null);
  const [reelOpen, setReelOpen] = useState(false);
  const [filmOpen, setFilmOpen] = useState<number | null>(null);
  useSeo({
    title: 'PRIMEORA Studios | Photographer & Videographer Melbourne',
    description:
      'PRIMEORA Studios — photography and videography across Melbourne: portraits, family sessions, events, real estate and products. Photos, highlight films and social reels. Book today.',
    path: '/photography',
    siteName: SITE_NAME,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      additionalType: 'https://schema.org/ProfessionalService',
      name: SITE_NAME,
      url: `${SITE_URL}/photography`,
      telephone: '+61481585990',
      email: PHOTO_CONTACT.email,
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
  });

  const marqueeWords = ['Photography', 'Videography', 'Portraits', 'Events', 'Property', 'Brands', 'Films', 'Reels'];

  return (
    <>
      {/* ── HERO ── */}
      <DarkHero>
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <Kicker dark>PRIMEORA Studios / Photo + Video — Melbourne</Kicker>
            <h1 className="mt-8 font-heading font-black uppercase leading-[0.92] tracking-tighter text-[3.4rem] sm:text-7xl xl:text-[6.5rem]">
              <span className="block text-white">We frame</span>
              <span className="block ph-gradient-text">the prime</span>
              <span className="block ph-outline">moments.</span>
            </h1>
            <p className="mt-8 text-lg text-white/[0.65] max-w-xl leading-relaxed">
              Photography and videography for portraits, events, property and brands
              across Melbourne — bold, beautifully lit images and films made to the prime standard.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-3 w-full sm:w-auto">
              <Link to="/photography/contact" className="btn-primary btn-glow justify-center rounded-2xl">
                Book a Session <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => setReelOpen(true)}
                className="group inline-flex items-center justify-center gap-3 rounded-2xl border border-white/25 bg-white/5 py-2 pl-2 pr-6 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/[0.15] hover:border-white/50 font-heading"
              >
                <span className="grid place-items-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#818cf8] to-[#00b5be] shadow-[0_0_24px_rgba(129,140,248,0.6)] transition-transform group-hover:scale-110">
                  <Play className="w-4 h-4 translate-x-px" fill="currentColor" />
                </span>
                Watch showreel
              </button>
            </div>
            <div className="mt-12 flex flex-wrap gap-2">
              {[
                { label: 'Photography', Icon: Camera, accent: '#00b5be' },
                { label: 'Videography', Icon: Clapperboard, accent: '#818cf8' },
              ].map(({ label, Icon, accent }) => (
                <span
                  key={label}
                  className="ph-mono inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white"
                  style={{ background: `${accent}33`, border: `1px solid ${accent}99`, boxShadow: `0 0 24px -6px ${accent}` }}
                >
                  <Icon className="w-3.5 h-3.5" style={{ color: accent }} /> {label}
                </span>
              ))}
              {PHOTO_SERVICES.map((s) => {
                const Icon = CATEGORY_ICON[s.title];
                return (
                  <span
                    key={s.title}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white/75"
                  >
                    <Icon className="w-3.5 h-3.5 text-[#00b5be]" /> {s.title}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rotate-[1.5deg]">
              <Viewfinder
                media={
                  recent.loading
                    ? undefined
                    : { loop: recent.showreel.loop, loopSmall: recent.showreel.loopSmall, poster: recent.showreel.full }
                }
              />
              <div className="absolute -left-4 sm:-left-8 bottom-24 rounded-2xl border border-white/[0.15] bg-[#0d1f3c]/80 backdrop-blur-xl px-5 py-4 shadow-2xl -rotate-[3deg]">
                <p className="ph-mono text-[10px] tracking-[0.25em] text-[#00b5be]">NOW BOOKING</p>
                <p className="mt-1 font-heading font-bold text-white">Melbourne & surrounds</p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="pointer-events-none select-none absolute left-0 right-0 -bottom-8 sm:-bottom-14 text-center font-heading font-black uppercase tracking-tighter text-[18vw] leading-none ph-outline opacity-20"
          aria-hidden="true"
        >
          Primeora
        </div>
      </DarkHero>

      {/* ── MARQUEE ── straight band; each set carries its own trailing gap so the loop is seamless */}
      <div className="relative overflow-hidden bg-[#00b5be] border-y-2 border-[#0a1628] shadow-[0_20px_60px_rgba(0,181,190,0.3)]">
        <div className="ph-marquee flex w-max items-center py-5 sm:py-6">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex shrink-0 items-center gap-6 sm:gap-10 pr-6 sm:pr-10"
              aria-hidden={dup === 1}
            >
              {marqueeWords.map((w, i) => (
                <div key={`${dup}-${w}`} className="flex items-center gap-6 sm:gap-10">
                  <span
                    className={`block font-heading font-black uppercase leading-none tracking-tight text-3xl sm:text-5xl ${
                      i % 2 ? 'text-transparent [-webkit-text-stroke:1.5px_#0a1628]' : 'text-[#0a1628]'
                    }`}
                  >
                    {w}
                  </span>
                  <Aperture className="block shrink-0 w-6 h-6 sm:w-9 sm:h-9 text-[#0a1628]" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── FEATURED FILMS — video leads ── */}
      <section className="ph-grain relative overflow-hidden" style={{ background: INK }}>
        <div className="ph-drift absolute -top-32 left-1/4 w-[36rem] h-[36rem] rounded-full bg-[#818cf8]/20 blur-3xl pointer-events-none" />
        <div className="ph-drift-rev absolute -bottom-40 -right-20 w-[34rem] h-[34rem] rounded-full bg-[#00b5be]/20 blur-3xl pointer-events-none" />
        <div className="relative max-w-[1600px] mx-auto px-4 sm:px-6 py-16 sm:py-24 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <Kicker dark>Featured films</Kicker>
              <h2 className="mt-3 font-heading font-black uppercase tracking-tighter leading-[0.95] text-4xl sm:text-5xl xl:text-6xl text-white">
                Stories in <span className="ph-rainbow-text">motion.</span>
              </h2>
              <p className="mt-4 max-w-xl text-white/[0.65] leading-relaxed">
                Cinematic highlight films, walkthroughs and reels — shot in 4K, colour-graded and cut to music.
              </p>
            </div>
            <GlassButton to="/photography/films">
              <Clapperboard className="w-4 h-4" /> All films <ArrowUpRight className="w-4 h-4" />
            </GlassButton>
          </div>

          <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-3 lg:h-[min(72vh,760px)]">
            {recent.loading
              ? Array.from({ length: 4 }, (_, i) => (
                  <SkeletonTile key={i} spanClass={i === 0 ? 'sm:col-span-2 lg:row-span-3 aspect-video lg:aspect-auto' : 'aspect-video lg:aspect-auto'} />
                ))
              : recent.featured.map((f, i) => (
                  <FilmCard
                    key={f.id}
                    film={f}
                    big={i === 0}
                    className={i === 0 ? 'sm:col-span-2 lg:row-span-3 lg:aspect-auto' : 'lg:aspect-auto'}
                    onOpen={() => setFilmOpen(i)}
                  />
                ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PHOTOS — right after films; fills one screen on laptop+ ── */}
      <section
        className="ph-grain relative overflow-hidden lg:h-[calc(100svh-4.5rem)] lg:min-h-[620px] lg:max-h-[1100px]"
        style={{ background: 'linear-gradient(180deg, #0d1f3c 0%, #0a1628 100%)' }}
      >
        <div className="ph-drift absolute -top-20 right-0 w-[34rem] h-[34rem] rounded-full bg-[#00b5be]/20 blur-3xl pointer-events-none" />
        <div className="ph-drift-rev absolute -bottom-32 -left-20 w-[32rem] h-[32rem] rounded-full bg-[#818cf8]/20 blur-3xl pointer-events-none" />
        <div className="relative h-full max-w-[1600px] mx-auto px-4 sm:px-6 py-12 lg:py-7 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 shrink-0">
            <div>
              <Kicker dark>Featured photos</Kicker>
              <h2 className="mt-3 font-heading font-black uppercase tracking-tighter leading-[0.95] text-4xl sm:text-5xl lg:text-[2.6rem] xl:text-5xl 2xl:text-6xl text-white">
                Frames that <span className="ph-gradient-text">last.</span>
              </h2>
            </div>
            <GlassButton to="/photography/portfolio">
              <Camera className="w-4 h-4" /> All photos <ArrowUpRight className="w-4 h-4" />
            </GlassButton>
          </div>

          {/* Layout (4×2 on laptop):  [ tall ][  wide  ][ s ]
                                      [ tall ][ s ][ s ][ s ]   */}
          <div className="grid grid-flow-row-dense grid-cols-2 lg:grid-cols-4 auto-rows-[170px] sm:auto-rows-[230px] lg:auto-rows-auto lg:grid-rows-2 gap-3 sm:gap-4 lg:flex-1 lg:min-h-0">
            {recent.loading
              ? Array.from({ length: 6 }, (_, i) => (
                  <SkeletonTile key={i} spanClass={i === 0 ? 'row-span-2' : i === 1 ? 'col-span-2' : ''} />
                ))
              : recentItems.map((m, i) => (
                  <PhotoTile
                    key={m.id}
                    item={m}
                    index={i}
                    spanClass={i === 0 ? 'row-span-2' : i === 1 ? 'col-span-2' : ''}
                    onOpen={() => setRecentOpen(recentViewable.indexOf(m))}
                  />
                ))}
          </div>
        </div>
      </section>

      {/* ── MORE ON SOCIALS — the website shows selected work; the rest lives here ── */}
      <section className="relative" style={{ background: '#0a1628' }}>
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 pt-2 pb-12 sm:pb-16">
          <SocialBand />
        </div>
      </section>

      {/* ── SERVICES BENTO — photo cards, fills one screen on desktop ── */}
      <section
        className="ph-grain relative overflow-hidden lg:h-[calc(100svh-4.5rem)] lg:min-h-[620px] lg:max-h-[1100px]"
        style={{ background: 'linear-gradient(160deg, #0d1f3c 0%, #1b3a6b 55%, #0d3d4d 100%)' }}
      >
        {/* colourful glows */}
        <div className="ph-drift absolute -top-32 -left-32 w-[34rem] h-[34rem] rounded-full bg-[#00b5be]/30 blur-3xl pointer-events-none" />
        <div className="ph-drift-rev absolute top-1/4 -right-40 w-[36rem] h-[36rem] rounded-full bg-[#38bdf8]/25 blur-3xl pointer-events-none" />
        <div className="ph-drift absolute -bottom-40 left-1/3 w-[30rem] h-[30rem] rounded-full bg-[#818cf8]/25 blur-3xl pointer-events-none" />

        <div className="relative h-full max-w-[1600px] mx-auto px-4 sm:px-6 py-12 lg:py-7 flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 shrink-0">
            <div>
              <Kicker dark>What we shoot &amp; film</Kicker>
              <h2 className="mt-3 font-heading font-black uppercase tracking-tighter leading-[0.95] text-4xl sm:text-5xl lg:text-[2.6rem] xl:text-5xl 2xl:text-6xl text-white">
                Four ways to <span className="ph-rainbow-text">tell your story.</span>
              </h2>
            </div>
            <div className="max-w-sm lg:max-w-xs xl:max-w-sm">
              <p className="text-white/70 leading-relaxed text-sm sm:text-base">
                Photos, video or both — every shoot is planned around you: the location,
                the light and the story you want to tell.
              </p>
              <div className="mt-3 flex gap-2" aria-hidden="true">
                {PHOTO_SERVICES.map((s) => (
                  <span key={s.title} className="h-1.5 flex-1 rounded-full" style={{ background: s.accent }} />
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-3 sm:gap-4 lg:flex-1 lg:min-h-0">
            {PHOTO_SERVICES.map((s, i) => {
              const Icon = CATEGORY_ICON[s.title];
              // Laptop+: one screen — portraits = left half, events = top-right,
              // property + products = bottom-right quarters. Tablet: 2 columns. Phone: stacked.
              // Tags drop out on short laptop screens so nothing gets cut off.
              const span = [
                'md:col-span-2 lg:row-span-2 min-h-[440px] lg:min-h-0',
                'md:col-span-2 min-h-[340px] lg:min-h-0',
                'min-h-[340px] lg:min-h-0',
                'min-h-[340px] lg:min-h-0',
              ][i];
              const big = i === 0;
              const compact = i >= 2;
              return (
                <Link
                  key={s.title}
                  to="/photography/contact"
                  className={`ph-photo-card ph-tile group relative overflow-hidden rounded-[1.75rem] ${span}`}
                  style={{ '--accent': s.accent } as React.CSSProperties}
                >
                  <img
                    src={s.image}
                    srcSet={responsiveSrcSet(s.image)}
                    sizes={big || i === 1 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw'}
                    alt={s.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover saturate-[1.25] contrast-[1.05] transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                  {/* colour tint + legibility gradient */}
                  <div
                    className="absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-40"
                    style={{ background: `linear-gradient(135deg, ${s.accent}cc 0%, ${s.accent}33 35%, transparent 60%)` }}
                  />
                  <div className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0a1628]/95 via-[#0a1628]/[0.55] to-transparent ${i === 0 ? 'h-3/4' : 'h-full'}`} />
                  <Corners />

                  <div className={`relative h-full flex flex-col justify-between ${compact ? 'p-6' : 'p-7 sm:p-9'}`}>
                    <div className="flex items-start justify-between">
                      <span
                        className="inline-flex w-12 h-12 items-center justify-center rounded-2xl text-[#0a1628] shadow-lg"
                        style={{ background: s.accent }}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="flex gap-1.5">
                        {[
                          { label: 'Film', Icon: Clapperboard },
                          { label: 'Photo', Icon: Camera },
                        ].map(({ label, Icon: BadgeIcon }) => (
                          <span
                            key={label}
                            className="ph-mono inline-flex items-center gap-1.5 rounded-full bg-black/[0.35] backdrop-blur px-3 py-1 text-[10px] uppercase tracking-widest text-white"
                          >
                            <BadgeIcon className="w-3 h-3" style={{ color: s.accent }} /> {label}
                          </span>
                        ))}
                      </span>
                    </div>

                    <div>
                      <h3
                        className={`font-heading font-black uppercase tracking-tight leading-none text-white ${
                          big ? 'text-4xl sm:text-6xl' : compact ? 'text-2xl sm:text-3xl lg:text-xl xl:text-2xl 2xl:text-3xl' : 'text-2xl sm:text-3xl'
                        }`}
                      >
                        {s.title}
                      </h3>
                      <p className={`mt-3 text-white/80 leading-relaxed ${big ? 'max-w-md text-base sm:text-lg' : 'max-w-md text-sm'} ${compact ? 'lg:line-clamp-2' : ''}`}>
                        {s.blurb}
                      </p>
                      <div className={`mt-4 flex-wrap gap-2 ${compact ? 'flex lg:hidden 2xl:[@media(min-height:900px)]:flex' : i === 1 ? 'flex lg:[@media(max-height:899px)]:hidden' : 'flex'}`}>
                        {s.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-md border"
                            style={{ borderColor: `${s.accent}99`, background: `${s.accent}33` }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold" style={{ color: s.accent }}>
                        Enquire
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── PACKAGES — video first, photo alongside, bundle highlighted ── */}
      <Packages />

      {reelOpen && (
        <Lightbox items={[recent.showreel]} index={0} onChange={() => {}} onClose={() => setReelOpen(false)} />
      )}
      {filmOpen !== null && (
        <Lightbox items={recent.featured} index={filmOpen} onChange={setFilmOpen} onClose={() => setFilmOpen(null)} />
      )}
      {recentOpen !== null && recentOpen >= 0 && (
        <Lightbox
          items={recentViewable}
          index={recentOpen}
          onChange={setRecentOpen}
          onClose={() => setRecentOpen(null)}
        />
      )}

      {/* ── CTA ── */}
      <section
        className="ph-grain relative overflow-hidden min-h-[calc(100svh-4.5rem)] flex items-center justify-center px-6 sm:px-10 py-24"
        style={{ background: 'linear-gradient(135deg, #0d1f3c 0%, #1b3a6b 55%, #0b5a63 100%)' }}
      >
        <div className="absolute -top-40 -left-40 w-[36rem] h-[36rem] rounded-full bg-[#00b5be]/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -right-40 w-[36rem] h-[36rem] rounded-full bg-[#818cf8]/[0.15] blur-3xl pointer-events-none" />
        <Aperture className="ph-spin-slow absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(110vw,58rem)] h-[min(110vw,58rem)] text-[#00b5be]/20 pointer-events-none" />
        <Corners className="hidden sm:block" />
        <div className="relative w-full">
          <div className="relative max-w-2xl mx-auto flex flex-col items-center text-center">
            <Kicker dark>Let’s shoot</Kicker>
            <h2 className="mt-6 font-heading font-black uppercase tracking-tighter leading-[0.92] text-5xl sm:text-7xl text-white">
              Ready when <br />
              <span className="ph-gradient-text">you are.</span>
            </h2>
            <p className="mt-6 text-white/[0.65] text-lg max-w-lg mx-auto">
              Tell us what you have in mind — we’ll reply with ideas, availability and a clear quote.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-3 w-full sm:w-auto">
              <Link to="/photography/contact" className="btn-primary btn-glow justify-center rounded-2xl">
                Book a Session <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={PHOTO_CONTACT.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/5 px-7 py-[0.9rem] text-sm font-bold text-white backdrop-blur-md hover:bg-white/[0.15] transition-colors font-heading"
              >
                <Phone className="w-4 h-4" /> {PHOTO_CONTACT.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ── /photography/films & /photography/portfolio (photos) ─ */

function WorkPage({ kind }: { kind: 'films' | 'photos' }) {
  const films = kind === 'films';
  const portfolio = usePortfolio();
  const items = films ? portfolio.films : portfolio.photos;
  const { loading } = portfolio;
  useSeo({
    title: films ? 'Films | PRIMEORA Studios Melbourne' : 'Photos | PRIMEORA Studios Melbourne',
    description: films
      ? 'Watch highlight films, property walkthroughs and brand reels by PRIMEORA Studios — videography across Melbourne.'
      : 'Browse portraits, family, events, real estate and product photography by PRIMEORA Studios in Melbourne.',
    path: films ? '/photography/films' : '/photography/portfolio',
    siteName: SITE_NAME,
    jsonLd:
      films && !loading && videoJsonLd(items).length
        ? { '@context': 'https://schema.org', '@graph': videoJsonLd(items) }
        : undefined,
  });

  const [filter, setFilter] = useState<PhotoCategory | 'All'>('All');
  const shown = filter === 'All' ? items : items.filter((m) => m.category === filter);
  const filters: (PhotoCategory | 'All')[] = ['All', ...PHOTO_SERVICES.map((s) => s.title)];

  return (
    <DarkHero compact>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <Kicker dark>
          {films ? 'Films' : 'Photos'} — {loading ? '···' : String(items.length).padStart(3, '0')}{' '}
          {films ? 'reels' : 'frames'}
        </Kicker>
        <div className="inline-flex self-start rounded-full border border-white/[0.15] bg-white/[0.06] p-1">
          {[
            { to: '/photography/films', label: 'Films', Icon: Clapperboard, on: films },
            { to: '/photography/portfolio', label: 'Photos', Icon: Camera, on: !films },
          ].map(({ to, label, Icon, on }) => (
            <Link
              key={to}
              to={to}
              aria-current={on ? 'page' : undefined}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-bold transition-all ${
                on
                  ? 'text-white bg-gradient-to-r from-[#818cf8] to-[#00b5be] shadow-[0_8px_30px_-8px_rgba(129,140,248,0.8)]'
                  : 'text-white/[0.65] hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" /> {label}
            </Link>
          ))}
        </div>
      </div>
      <h1 className="mt-6 font-heading font-black uppercase tracking-tighter leading-[0.92] text-6xl sm:text-8xl text-white">
        {films ? (
          <>
            Stories in <span className="ph-rainbow-text">motion</span>
          </>
        ) : (
          <>
            Selected <span className="ph-outline">frames</span>
          </>
        )}
      </h1>

      <div className="mt-12 mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`ph-mono rounded-full px-4 py-2 text-xs uppercase tracking-widest transition-all duration-200 ${
              filter === f
                ? 'bg-[#00b5be] text-[#0a1628] font-bold shadow-[0_8px_30px_rgba(0,181,190,0.4)]'
                : 'border border-white/[0.15] text-white/70 hover:text-white hover:border-white/40'
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      {films ? <FilmGrid key={filter} films={shown} loading={loading} /> : <Gallery key={filter} items={shown} loading={loading} />}
      <div className="mt-16">
        <SocialBand kind={films ? 'films' : 'photos'} />
      </div>
    </DarkHero>
  );
}

function FilmGrid({ films, loading }: { films: MediaItem[]; loading: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const [limit, setLimit] = useState(9);
  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <SkeletonTile key={i} spanClass="aspect-video" />
        ))}
      </div>
    );
  }
  if (!films.length) {
    return <p className="text-white/60">No films in this category yet — check back soon.</p>;
  }
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {films.slice(0, limit).map((f, i) => (
          <FilmCard key={f.id} film={f} big={i === 0} className={i === 0 ? 'sm:col-span-2 lg:row-span-2 lg:aspect-auto' : ''} onOpen={() => setOpen(i)} />
        ))}
      </div>
      {films.length > limit && (
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => setLimit((l) => l + 9)}
            className="ph-mono rounded-full border border-white/20 bg-white/5 px-6 py-3 text-xs uppercase tracking-widest text-white hover:bg-white/[0.12] transition-colors"
          >
            Load more · {films.length - limit} left
          </button>
        </div>
      )}
      {open !== null && <Lightbox items={films} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}

export const PhotographyFilms = () => <WorkPage kind="films" />;
export const PhotographyPortfolio = () => <WorkPage kind="photos" />;

/* ── /photography/contact ────────────────────────────────── */

export function PhotographyContact() {
  useSeo({
    title: 'Book a Session | PRIMEORA Studios Melbourne',
    description:
      'Book photography, videography or both — portraits, family, events, property or products — with PRIMEORA Studios in Melbourne.',
    path: '/photography/contact',
    siteName: SITE_NAME,
  });

  const [sent, setSent] = useState(false);
  // Package "Enquire" buttons link here with ?service=…&package=…
  const [params] = useSearchParams();
  const presetService = ['Videography', 'Photography', 'Photo + Video'].includes(params.get('service') ?? '')
    ? params.get('service')
    : 'Videography';
  const presetPackage = params.get('package') ?? '';

  // No backend needed: opens the visitor's email app with the enquiry filled in.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? '').trim();
    const subject = `${get('service')} enquiry — ${get('type')}`;
    const body = [
      `Name: ${get('name')}`,
      `Email: ${get('email')}`,
      `Phone: ${get('phone')}`,
      `Service: ${get('service')}`,
      `Session type: ${get('type')}`,
      `Preferred date: ${get('date') || 'Flexible'}`,
      '',
      get('message'),
    ].join('\n');
    window.location.href = `mailto:${PHOTO_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field =
    'w-full rounded-xl bg-white/[0.06] border border-white/[0.15] px-4 py-3 text-white placeholder:text-white/[0.35] focus:outline-none focus:border-[#00b5be] focus:ring-2 focus:ring-[#00b5be]/30 transition [color-scheme:dark]';
  const label = 'ph-mono block text-[10px] uppercase tracking-[0.2em] text-white/[0.55] mb-2';

  return (
    <DarkHero compact>
      <div className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <Kicker dark>Get in touch</Kicker>
          <h1 className="mt-6 font-heading font-black uppercase tracking-tighter leading-[0.92] text-6xl sm:text-7xl text-white">
            Book a <br />
            <span className="ph-gradient-text">session.</span>
          </h1>
          <p className="mt-6 text-white/[0.65] leading-relaxed max-w-md">
            Photos, video or both — share a few details and we’ll reply with availability and a tailored quote,
            usually within one business day.
          </p>
          <div className="mt-10 space-y-3">
            {[
              { Icon: Phone, label: 'Phone', value: PHOTO_CONTACT.phone, href: PHOTO_CONTACT.phoneHref },
              { Icon: Mail, label: 'Email', value: PHOTO_CONTACT.email, href: `mailto:${PHOTO_CONTACT.email}` },
              { Icon: MapPin, label: 'Area', value: PHOTO_CONTACT.area, href: undefined },
            ].map(({ Icon, label: l, value, href }) => {
              const inner = (
                <>
                  <span className="w-11 h-11 rounded-xl bg-[#00b5be]/[0.15] border border-[#00b5be]/30 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#00b5be]" />
                  </span>
                  <span>
                    <span className="ph-mono block text-[10px] uppercase tracking-[0.2em] text-white/[0.45]">{l}</span>
                    <span className="font-semibold text-white">{value}</span>
                  </span>
                </>
              );
              return href ? (
                <a key={l} href={href} className="flex items-center gap-4 rounded-2xl p-2 -m-2 hover:bg-white/5 transition-colors">
                  {inner}
                </a>
              ) : (
                <div key={l} className="flex items-center gap-4">{inner}</div>
              );
            })}
          </div>
          <div className="mt-8">
            <p className="ph-mono text-[10px] uppercase tracking-[0.2em] text-white/[0.45] mb-3">See more of our work</p>
            <SocialIcons />
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="lg:col-span-7 relative grid sm:grid-cols-2 gap-5 rounded-[2rem] border border-white/[0.15] bg-white/[0.04] backdrop-blur-xl p-7 sm:p-10 shadow-[0_40px_120px_-30px_rgba(0,181,190,0.35)]"
        >
          <Corners />
          <div className="sm:col-span-2 flex items-center justify-between">
            <h2 className="font-heading font-extrabold text-xl text-white">Session enquiry</h2>
            <span className="ph-mono text-[10px] tracking-[0.2em] text-[#00b5be] flex items-center gap-2">
              <span className="ph-blink w-2 h-2 rounded-full bg-[#00b5be]" /> READY
            </span>
          </div>
          <label>
            <span className={label}>Name *</span>
            <input name="name" required placeholder="Jane Smith" className={field} autoComplete="name" />
          </label>
          <label>
            <span className={label}>Email *</span>
            <input name="email" type="email" required placeholder="jane@email.com" className={field} autoComplete="email" />
          </label>
          <label>
            <span className={label}>Phone</span>
            <input name="phone" type="tel" placeholder="04XX XXX XXX" className={field} autoComplete="tel" />
          </label>
          <label>
            <span className={label}>Preferred date</span>
            <input name="date" type="date" className={field} />
          </label>
          <fieldset className="sm:col-span-2">
            <legend className={label}>What do you need? *</legend>
            <div className="grid grid-cols-3 gap-2">
              {[
                { v: 'Videography', Icon: Clapperboard },
                { v: 'Photography', Icon: Camera },
                { v: 'Photo + Video', Icon: Images },
              ].map(({ v, Icon }) => (
                <label key={v} className="cursor-pointer">
                  <input type="radio" name="service" value={v} required defaultChecked={v === presetService} className="peer sr-only" />
                  <span className="flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 rounded-xl border border-white/[0.15] bg-white/[0.04] px-2 py-3 text-xs sm:text-sm font-semibold text-white/70 transition peer-checked:border-[#00b5be] peer-checked:bg-[#00b5be]/[0.18] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#00b5be]/50">
                    <Icon className="w-4 h-4" /> {v}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className="sm:col-span-2">
            <span className={label}>Session type *</span>
            <select name="type" required defaultValue="" className={field}>
              <option value="" disabled className="bg-[#0d1f3c]">Select…</option>
              {PHOTO_SERVICES.map((s) => (
                <option key={s.title} value={s.title} className="bg-[#0d1f3c]">{s.title}</option>
              ))}
              <option value="Something else" className="bg-[#0d1f3c]">Something else</option>
            </select>
          </label>
          <label className="sm:col-span-2">
            <span className={label}>About your shoot</span>
            <textarea
              name="message"
              rows={5}
              defaultValue={presetPackage ? `I’m interested in the ${presetPackage} package.\n\n` : ''}
              placeholder="Location, number of people, the look you’re after…"
              className={field}
            />
          </label>
          <div className="sm:col-span-2">
            <button type="submit" className="btn-primary btn-glow w-full justify-center rounded-2xl">
              Send enquiry <ArrowRight className="w-4 h-4" />
            </button>
            {sent && (
              <p className="mt-3 text-sm text-white/60 text-center">
                Your email app should open with the enquiry ready to send. If it didn’t, email us at{' '}
                <a href={`mailto:${PHOTO_CONTACT.email}`} className="text-[#00b5be] underline">{PHOTO_CONTACT.email}</a>.
              </p>
            )}
          </div>
        </form>
      </div>
    </DarkHero>
  );
}
