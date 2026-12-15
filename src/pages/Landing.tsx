import {
  ArrowRight,
  BrushCleaning,
  Camera,
  Clapperboard,
  Layers,
  Leaf,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Video,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import cleaningImg from '../assets/hero.jpg';
import logoLight from '../assets/logo-light.png';
import { SITE_URL, useSeo } from '../lib/seo';
import { canAutoplay, fetchShowreel, type Reel } from '../lib/showreel';

// Old cleaning links (e.g. primeora.com.au/#contact) — the hash never reaches
// the server, so forward them to the cleaning page on the client. The landing
// page has no anchors of its own, so any hash belongs to the cleaning site.
// (Don't import cleaning or photography code here — it would load on every page.)

interface Side {
  to: string;
  label: string;
  audience: string;
  theme: 'light' | 'dark';
  eyebrow: string;
  EyebrowIcon: LucideIcon;
  title: ReactNode;
  blurb: string;
  points: { label: string; Icon: LucideIcon }[];
  cta: string;
  accent: string;
}

const CLEANING: Side = {
  to: '/cleaning',
  label: 'Cleaning Services',
  audience: 'For homes, rentals & move-outs',
  theme: 'light',
  eyebrow: 'PRIMEORA Cleaning',
  EyebrowIcon: BrushCleaning,
  title: (
    <>
      Spotless <span className="text-[#00a3ab]">homes.</span>
    </>
  ),
  blurb: 'Regular, deep, vacate and move-in cleans across Melbourne — done properly, every time.',
  points: [
    { label: 'Fully insured', Icon: ShieldCheck },
    { label: 'Eco-friendly', Icon: Leaf },
    { label: 'Bond-back guarantee', Icon: Sparkles },
  ],
  cta: 'Explore Cleaning',
  accent: '#00b5be',
};

const PHOTO_VIDEO: Side = {
  to: '/photography',
  label: 'Photo & Video',
  audience: 'For events, property, brands & families',
  theme: 'dark',
  eyebrow: 'PRIMEORA Studios',
  EyebrowIcon: Clapperboard,
  title: (
    <>
      Stories in <span className="ph-rainbow-text">motion.</span>
    </>
  ),
  blurb: 'Videography and photography for events, property, brands and families — shot in 4K, made to keep.',
  points: [
    { label: '4K films', Icon: Video },
    { label: 'Photography', Icon: Camera },
    { label: 'Photo + Video bundles', Icon: Layers },
  ],
  cta: 'Explore PRIMEORA Studios',
  accent: '#818cf8',
};

function Panel({ side, media, index }: { side: Side; media: ReactNode; index: string }) {
  const { to, label, audience, theme, eyebrow, EyebrowIcon, title, blurb, points, cta, accent } = side;
  const light = theme === 'light';
  return (
    <Link
      to={to}
      className={`group relative isolate flex flex-col overflow-hidden rounded-[2rem] transform-gpu shadow-[0_40px_100px_-40px_rgba(0,0,0,0.7)] transition-transform duration-500 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-offset-4 focus-visible:ring-offset-[#0a1628] ${
        light ? 'bg-white ring-1 ring-white/60 focus-visible:ring-[#00b5be]' : 'bg-[#0d1f3c] ring-1 ring-white/10 focus-visible:ring-[#818cf8]'
      }`}
    >
      {/* ── media ── */}
      <div className="relative h-56 sm:h-64 lg:h-auto lg:flex-1 lg:min-h-[170px] overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-[1400ms] ease-out group-hover:scale-105 [backface-visibility:hidden] [will-change:transform]">{media}</div>
        <div
          className="absolute inset-x-0 top-0 -bottom-[2px]"
          style={{
            background: light
              ? 'linear-gradient(180deg, rgba(0,181,190,0.10) 0%, rgba(255,255,255,0) 50%, rgba(255,255,255,1) 100%)'
              : 'linear-gradient(180deg, rgba(129,140,248,0.18) 0%, rgba(13,31,60,0.1) 45%, rgba(13,31,60,1) 100%)',
          }}
        />
        {/* big service label */}
        <span
          className="absolute top-5 left-5 sm:top-6 sm:left-6 inline-flex items-center gap-2.5 rounded-2xl pl-2 pr-5 py-2 font-heading font-black uppercase tracking-tight text-lg sm:text-xl text-[#0a1628] shadow-xl"
          style={{ background: accent }}
        >
          <span className="grid place-items-center w-9 h-9 rounded-xl bg-[#0a1628] text-white">
            <EyebrowIcon className="w-5 h-5" />
          </span>
          {label}
        </span>
        <span
          className={`ph-mono absolute top-6 right-6 sm:top-8 sm:right-8 text-xs tracking-[0.3em] ${
            light ? 'text-[#0a1628]/70' : 'text-white/70'
          }`}
        >
          {index}
        </span>
      </div>

      {/* ── content ── */}
      <div className={`relative z-10 -mt-px px-6 sm:px-10 pb-8 sm:pb-10 pt-[9px] ${light ? 'bg-white text-[#0a1628]' : 'bg-[#0d1f3c] text-white'}`}>
        <p
          className="ph-mono text-[11px] font-bold uppercase tracking-[0.22em]"
          style={{ color: light ? '#00939a' : accent }}
        >
          {audience}
        </p>
        <h2 className="mt-3 font-heading font-black uppercase tracking-tighter leading-[0.9] text-4xl sm:text-5xl 2xl:text-6xl">
          {title}
        </h2>
        <p className={`mt-4 max-w-md text-base leading-relaxed ${light ? 'text-[#0a1628]/70' : 'text-white/70'}`}>{blurb}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {points.map(({ label: l, Icon }) => (
            <li
              key={l}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                light ? 'bg-[#00b5be]/10 text-[#0a1628]' : 'bg-white/[0.08] border border-white/[0.12] text-white/90'
              }`}
            >
              <Icon className="w-3.5 h-3.5" style={{ color: light ? '#00939a' : accent }} /> {l}
            </li>
          ))}
        </ul>
        <span
          className="mt-7 inline-flex items-center gap-3 rounded-2xl py-2 pl-6 pr-2 text-sm font-bold transition-all duration-300 group-hover:gap-4"
          style={{
            background: light ? '#0a1628' : accent,
            color: light ? '#ffffff' : '#0a1628',
            boxShadow: `0 20px 50px -18px ${accent}`,
          }}
        >
          {cta}
          <span
            className="grid place-items-center w-9 h-9 rounded-xl"
            style={{ background: light ? accent : '#0a1628', color: light ? '#0a1628' : '#ffffff' }}
          >
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </span>
        <span className="sr-only">{eyebrow}</span>
      </div>
    </Link>
  );
}

export default function Landing() {
  const { hash } = useLocation();
  const [reel, setReel] = useState<Reel | null>(null);

  useEffect(() => {
    let alive = true;
    fetchShowreel().then((r) => alive && setReel(r));
    return () => {
      alive = false;
    };
  }, []);

  useSeo({
    title: 'PRIMEORA | Cleaning, Photography & Videography in Melbourne',
    description:
      'PRIMEORA — The Prime Standard. Professional home cleaning, photography and videography across Melbourne. Choose a service to get started.',
    path: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'PRIMEORA',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logo.png`,
      slogan: 'The Prime Standard',
      email: 'info@primeora.com.au',
      telephone: '+61481585990',
      sameAs: ['https://www.facebook.com/profile.php?id=61594315407894'],
      subOrganization: [
        { '@type': 'LocalBusiness', name: 'PRIMEORA Cleaning Services', url: `${SITE_URL}/cleaning` },
        { '@type': 'LocalBusiness', name: 'PRIMEORA Studios', url: `${SITE_URL}/photography` },
      ],
    },
  });

  if (hash) {
    return <Navigate to={`/cleaning${hash}`} replace />;
  }

  const small = typeof window !== 'undefined' && window.innerWidth < 768;
  const playReel = reel && canAutoplay();

  return (
    <div className="relative min-h-[100svh] flex flex-col overflow-hidden bg-[#0a1628] text-white">

      {/* ambient colour: teal behind cleaning, periwinkle behind video */}
      <div className="absolute -top-40 -left-40 w-[40rem] h-[40rem] rounded-full bg-[#00b5be]/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[40rem] h-[40rem] rounded-full bg-[#818cf8]/20 blur-3xl pointer-events-none" />

      {/* ── Top bar ── */}
      <header className="relative z-10 px-5 sm:px-10 pt-4 flex items-center justify-between gap-4">
        <img
          src={logoLight}
          alt="PRIMEORA — The Prime Standard"
          width={400}
          height={267}
          className="h-16 sm:h-20 w-auto object-contain -my-2 [filter:drop-shadow(0_0_14px_rgba(0,181,190,0.35))]"
        />
        <a
          href="tel:+61481585990"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md hover:bg-white/20 transition-colors"
        >
          <Phone className="w-4 h-4 text-[#5eead4]" />
          <span className="hidden sm:inline">0481 585 990</span>
          <span className="sm:hidden">Call</span>
        </a>
      </header>

      {/* ── Question ── */}
      <div className="relative z-10 px-5 text-center mt-2 sm:mt-0">
        <p className="ph-mono text-[11px] tracking-[0.35em] uppercase text-white/50">Two specialist services · One trusted name</p>
        <h1 className="mt-2 font-heading font-black uppercase tracking-tighter text-3xl sm:text-4xl xl:text-5xl">
          What can we <span className="ph-gradient-text">help you with?</span>
        </h1>
      </div>

      {/* ── Two distinct cards ── */}
      <main className="relative z-10 flex-1 w-full max-w-[1500px] mx-auto px-4 sm:px-8 py-6 sm:py-8 grid gap-5 lg:gap-8 lg:grid-cols-2">
        <Panel
          side={CLEANING}
          index="01"
          media={
            <img
              src={cleaningImg}
              alt=""
              width={1400}
              height={934}
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          }
        />
        <Panel
          side={PHOTO_VIDEO}
          index="02"
          media={
            reel ? (
              playReel ? (
                <video
                  src={small ? reel.loopSmall : reel.loop}
                  poster={reel.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <img src={reel.poster} alt="" className="w-full h-full object-cover" />
              )
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#1b3a6b] to-[#0a1628]" />
            )
          }
        />
      </main>

      {/* ── Trust bar ── */}
      <footer className="relative z-10 border-t border-white/10 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-5 sm:px-10 py-5 flex flex-col lg:flex-row items-center justify-between gap-4 text-sm">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-white/70">
            <li className="inline-flex items-center gap-2"><MapPin className="w-4 h-4 text-[#00b5be]" /> Melbourne &amp; surrounds</li>
            <li className="inline-flex items-center gap-2"><Star className="w-4 h-4 text-[#facc15]" fill="currentColor" /> 5-star rated</li>
            <li className="inline-flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-[#00b5be]" /> Insured cleaning team</li>
            <li className="inline-flex items-center gap-2"><Clapperboard className="w-4 h-4 text-[#818cf8]" /> 4K photo &amp; film</li>
          </ul>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-white/50">
            <a href="mailto:info@primeora.com.au" className="inline-flex items-center gap-1.5 hover:text-white">
              <Mail className="w-4 h-4" /> info@primeora.com.au
            </a>
            <span>© {new Date().getFullYear()} PRIMEORA</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
