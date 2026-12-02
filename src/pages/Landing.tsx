import { ArrowRight, Camera, Mail, Phone, Sparkles } from 'lucide-react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import logoImg from '../assets/logo-sm.png';
import { SITE_URL, useSeo } from '../lib/seo';

// Old cleaning links (e.g. primeora.com.au/#contact) — the hash never reaches
// the server, so forward them to the cleaning page on the client. The landing
// page has no anchors of its own, so any hash belongs to the cleaning site.
// (Don't import cleaning code here — it would load on every page.)

const businesses = [
  {
    to: '/cleaning',
    eyebrow: 'PRIMEORA Cleaning',
    title: 'Home Cleaning',
    blurb:
      'Regular, deep, vacate and move-in cleans across Melbourne. Fully insured, eco-friendly, bond-back guaranteed.',
    cta: 'Visit Cleaning',
    Icon: Sparkles,
    cardClass:
      'bg-gradient-to-br from-[#0d1f3c] via-[#1b3a6b] to-[#0b5a63] text-white',
    accent: 'text-[#00b5be]',
    ctaClass: 'bg-[#00b5be] text-white group-hover:bg-white group-hover:text-[#1b3a6b]',
    titleStyle: undefined,
  },
  {
    to: '/photography',
    eyebrow: 'PRIMEORA Photography',
    title: 'Photography',
    blurb:
      'Portraits, events, property and brand photography — honest, beautifully lit images you will want to keep.',
    cta: 'Visit Photography',
    Icon: Camera,
    cardClass: 'bg-gradient-to-br from-[#0c0c0c] via-[#1a1714] to-[#2a2219] text-white',
    accent: 'text-[#c8a97e]',
    ctaClass: 'bg-[#c8a97e] text-[#0c0c0c] group-hover:bg-white',
    titleStyle: {
      fontFamily: '"Cormorant Garamond", Georgia, "Times New Roman", serif',
      fontWeight: 500,
      letterSpacing: '-0.01em',
    },
  },
] as const;

export default function Landing() {
  const { hash } = useLocation();

  useSeo({
    title: 'PRIMEORA | Cleaning & Photography in Melbourne',
    description:
      'PRIMEORA — The Prime Standard. Professional home cleaning and photography across Melbourne. Choose a service to get started.',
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
        { '@type': 'LocalBusiness', name: 'PRIMEORA Photography', url: `${SITE_URL}/photography` },
      ],
    },
  });

  if (hash) {
    return <Navigate to={`/cleaning${hash}`} replace />;
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="pt-10 pb-6 px-4 text-center">
        <img
          src={logoImg}
          alt="PRIMEORA — The Prime Standard"
          width={400}
          height={267}
          className="mx-auto h-28 sm:h-36 w-auto object-contain"
        />
        <h1 className="sr-only">PRIMEORA — Cleaning and Photography in Melbourne</h1>
        <p className="mt-2 text-gray-500 text-base sm:text-lg">
          Two services, one standard. What can we help you with?
        </p>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 pb-12">
        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          {businesses.map(
            ({ to, eyebrow, title, blurb, cta, Icon, cardClass, accent, ctaClass, titleStyle }) => (
              <Link
                key={to}
                to={to}
                className={`group relative overflow-hidden rounded-3xl p-8 sm:p-10 min-h-[300px] md:min-h-[400px] flex flex-col justify-between shadow-xl transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#00b5be] ${cardClass}`}
              >
                <div
                  className="absolute -top-24 -right-24 w-72 h-72 rounded-full pointer-events-none opacity-30 transition-opacity duration-300 group-hover:opacity-50"
                  style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.25) 0%, transparent 70%)' }}
                />
                <div className="relative">
                  <span className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] ${accent}`}>
                    <Icon className="w-4 h-4" /> {eyebrow}
                  </span>
                  <h2
                    className="mt-5 text-4xl sm:text-5xl font-extrabold leading-tight"
                    style={titleStyle}
                  >
                    {title}
                  </h2>
                  <p className="mt-4 text-white/70 text-base sm:text-lg max-w-md leading-relaxed">
                    {blurb}
                  </p>
                </div>
                <span
                  className={`relative mt-8 self-start inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-colors duration-200 ${ctaClass}`}
                >
                  {cta}
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            ),
          )}
        </div>
      </main>

      <footer className="border-t border-gray-100 py-6 px-4 text-sm text-gray-500">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} PRIMEORA — The Prime Standard.</p>
          <div className="flex items-center gap-5">
            <a href="tel:+61481585990" className="inline-flex items-center gap-1.5 hover:text-[#1b3a6b]">
              <Phone className="w-4 h-4" /> 0481 585 990
            </a>
            <a href="mailto:info@primeora.com.au" className="inline-flex items-center gap-1.5 hover:text-[#1b3a6b]">
              <Mail className="w-4 h-4" /> info@primeora.com.au
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
