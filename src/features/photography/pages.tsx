import { ArrowRight, Camera, Mail, MapPin, Phone } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { SITE_URL, useSeo } from '../../lib/seo';
import { SERIF } from './Layout';
import {
  PHOTOS,
  PHOTO_CONTACT,
  PHOTO_SERVICES,
  type Photo,
  type PhotoCategory,
} from './data';

const SITE_NAME = 'PRIMEORA Photography';

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="text-xs uppercase tracking-[0.3em] text-[#c8a97e]">{children}</p>
);

const Heading = ({
  as: Tag = 'h2',
  className = '',
  children,
}: {
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  children: React.ReactNode;
}) => (
  <Tag
    className={`text-white leading-[1.05] ${className}`}
    style={{ fontFamily: SERIF, fontWeight: 500, letterSpacing: '-0.01em' }}
  >
    {children}
  </Tag>
);

/* ── Gallery ─────────────────────────────────────────────── */

function PhotoTile({ photo }: { photo: Photo }) {
  return (
    <figure
      className={`relative overflow-hidden rounded-xl bg-[#1a1714] group ${photo.tall ? 'row-span-2' : ''}`}
    >
      {photo.src ? (
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#211d18] to-[#121110] text-white/25">
          <Camera className="w-7 h-7" />
          <span className="text-[11px] uppercase tracking-[0.2em]">Photo coming soon</span>
        </div>
      )}
      <figcaption className="absolute inset-x-0 bottom-0 p-3 text-xs text-white/80 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
        {photo.category}
      </figcaption>
    </figure>
  );
}

function Gallery({ photos }: { photos: Photo[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[160px] sm:auto-rows-[220px] gap-3 sm:gap-4">
      {photos.map((p, i) => (
        <PhotoTile key={`${p.alt}-${i}`} photo={p} />
      ))}
    </div>
  );
}

/* ── /photography ────────────────────────────────────────── */

export function PhotographyHome() {
  useSeo({
    title: 'PRIMEORA Photography | Portrait, Event & Property Photographer Melbourne',
    description:
      'PRIMEORA Photography — portraits, family sessions, events, real-estate and product photography across Melbourne. Book a session today.',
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
      parentOrganization: { '@type': 'Organization', name: 'PRIMEORA', url: `${SITE_URL}/` },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Photography Services',
        itemListElement: PHOTO_SERVICES.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.title },
        })),
      },
    },
  });

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 80% 20%, rgba(200,169,126,0.18) 0%, transparent 55%), radial-gradient(ellipse at 10% 90%, rgba(200,169,126,0.08) 0%, transparent 50%)',
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-24 sm:pt-28 sm:pb-32">
          <Eyebrow>Melbourne Photographer</Eyebrow>
          <Heading as="h1" className="mt-5 text-5xl sm:text-7xl max-w-3xl">
            Moments worth keeping, captured beautifully.
          </Heading>
          <p className="mt-6 text-lg text-white/60 max-w-xl leading-relaxed">
            Portraits, events, property and brand photography — relaxed sessions,
            natural light, and images delivered ready to print and share.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <Link
              to="/photography/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c8a97e] text-[#0c0c0c] px-7 py-3.5 text-sm font-semibold hover:bg-white transition-colors"
            >
              Book a Session <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/photography/portfolio"
              className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white hover:border-white/60 transition-colors"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <Eyebrow>What we shoot</Eyebrow>
        <Heading className="mt-3 text-4xl sm:text-5xl">Services</Heading>
        <div className="mt-10 grid sm:grid-cols-2 gap-px bg-white/10 rounded-2xl overflow-hidden">
          {PHOTO_SERVICES.map((s, i) => (
            <div key={s.title} className="bg-[#0c0c0c] p-7 sm:p-9">
              <span className="text-[#c8a97e] text-sm" style={{ fontFamily: SERIF }}>
                0{i + 1}
              </span>
              <Heading as="h3" className="mt-2 text-2xl sm:text-3xl">{s.title}</Heading>
              <p className="mt-3 text-white/55 leading-relaxed">{s.blurb}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio preview */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <Eyebrow>Recent work</Eyebrow>
            <Heading className="mt-3 text-4xl sm:text-5xl">Portfolio</Heading>
          </div>
          <Link to="/photography/portfolio" className="text-sm text-[#c8a97e] hover:text-white whitespace-nowrap">
            See all →
          </Link>
        </div>
        <Gallery photos={PHOTOS.slice(0, 6)} />
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="rounded-3xl border border-[#c8a97e]/25 bg-gradient-to-br from-[#1a1714] to-[#0c0c0c] p-10 sm:p-14 text-center">
          <Heading className="text-4xl sm:text-5xl">Let’s create something lovely.</Heading>
          <p className="mt-4 text-white/60 max-w-lg mx-auto">
            Tell us what you have in mind and we’ll come back with ideas, availability and a quote.
          </p>
          <Link
            to="/photography/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#c8a97e] text-[#0c0c0c] px-7 py-3.5 text-sm font-semibold hover:bg-white transition-colors"
          >
            Book a Session <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

/* ── /photography/portfolio ──────────────────────────────── */

export function PhotographyPortfolio() {
  useSeo({
    title: 'Portfolio | PRIMEORA Photography Melbourne',
    description:
      'Browse portraits, family, event, real-estate and product photography by PRIMEORA Photography in Melbourne.',
    path: '/photography/portfolio',
    siteName: SITE_NAME,
  });

  const [filter, setFilter] = useState<PhotoCategory | 'All'>('All');
  const shown = filter === 'All' ? PHOTOS : PHOTOS.filter((p) => p.category === filter);
  const filters: (PhotoCategory | 'All')[] = ['All', ...PHOTO_SERVICES.map((s) => s.title)];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-8">
      <Eyebrow>Portfolio</Eyebrow>
      <Heading as="h1" className="mt-3 text-5xl sm:text-6xl">Selected work</Heading>
      <div className="mt-8 mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-full px-4 py-2 text-sm transition-colors ${
              filter === f
                ? 'bg-[#c8a97e] text-[#0c0c0c]'
                : 'border border-white/15 text-white/70 hover:text-white hover:border-white/40'
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <Gallery photos={shown} />
    </section>
  );
}

/* ── /photography/contact ────────────────────────────────── */

export function PhotographyContact() {
  useSeo({
    title: 'Book a Session | PRIMEORA Photography Melbourne',
    description:
      'Book a portrait, family, event, property or product photography session with PRIMEORA Photography in Melbourne.',
    path: '/photography/contact',
    siteName: SITE_NAME,
  });

  const [sent, setSent] = useState(false);

  // No backend needed: opens the visitor's email app with the enquiry filled in.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? '').trim();
    const subject = `Photography enquiry — ${get('type')}`;
    const body = [
      `Name: ${get('name')}`,
      `Email: ${get('email')}`,
      `Phone: ${get('phone')}`,
      `Session type: ${get('type')}`,
      `Preferred date: ${get('date') || 'Flexible'}`,
      '',
      get('message'),
    ].join('\n');
    window.location.href = `mailto:${PHOTO_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field =
    'w-full rounded-xl bg-white/[0.04] border border-white/15 px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-[#c8a97e]';

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-8 grid lg:grid-cols-5 gap-12">
      <div className="lg:col-span-2">
        <Eyebrow>Get in touch</Eyebrow>
        <Heading as="h1" className="mt-3 text-5xl sm:text-6xl">Book a session</Heading>
        <p className="mt-5 text-white/60 leading-relaxed">
          Share a few details and we’ll reply with availability and a tailored quote,
          usually within one business day.
        </p>
        <div className="mt-8 space-y-4 text-white/75">
          <a href={PHOTO_CONTACT.phoneHref} className="flex items-center gap-3 hover:text-white">
            <Phone className="w-4 h-4 text-[#c8a97e]" /> {PHOTO_CONTACT.phone}
          </a>
          <a href={`mailto:${PHOTO_CONTACT.email}`} className="flex items-center gap-3 hover:text-white">
            <Mail className="w-4 h-4 text-[#c8a97e]" /> {PHOTO_CONTACT.email}
          </a>
          <p className="flex items-center gap-3">
            <MapPin className="w-4 h-4 text-[#c8a97e]" /> {PHOTO_CONTACT.area}
          </p>
        </div>
      </div>

      <form onSubmit={onSubmit} className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
        <label className="sm:col-span-1">
          <span className="sr-only">Your name</span>
          <input name="name" required placeholder="Your name" className={field} autoComplete="name" />
        </label>
        <label>
          <span className="sr-only">Email</span>
          <input name="email" type="email" required placeholder="Email" className={field} autoComplete="email" />
        </label>
        <label>
          <span className="sr-only">Phone</span>
          <input name="phone" type="tel" placeholder="Phone (optional)" className={field} autoComplete="tel" />
        </label>
        <label>
          <span className="sr-only">Preferred date</span>
          <input name="date" type="date" className={`${field} [color-scheme:dark]`} />
        </label>
        <label className="sm:col-span-2">
          <span className="sr-only">Session type</span>
          <select name="type" required defaultValue="" className={field}>
            <option value="" disabled>Session type</option>
            {PHOTO_SERVICES.map((s) => (
              <option key={s.title} value={s.title} className="bg-[#0c0c0c]">{s.title}</option>
            ))}
            <option value="Something else" className="bg-[#0c0c0c]">Something else</option>
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className="sr-only">Message</span>
          <textarea name="message" rows={5} placeholder="Tell us about your shoot…" className={field} />
        </label>
        <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center gap-4">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c8a97e] text-[#0c0c0c] px-8 py-3.5 text-sm font-semibold hover:bg-white transition-colors"
          >
            Send enquiry <ArrowRight className="w-4 h-4" />
          </button>
          {sent && (
            <p className="text-sm text-white/60">
              Your email app should open with the enquiry ready to send. If it didn’t, email us at{' '}
              <a href={`mailto:${PHOTO_CONTACT.email}`} className="text-[#c8a97e] underline">{PHOTO_CONTACT.email}</a>.
            </p>
          )}
        </div>
      </form>
    </section>
  );
}
