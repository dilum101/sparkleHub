import { Suspense, lazy, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../features/hero';
import { NavBar } from '../features/navbar';
import { DEFAULT_OG_IMAGE, SITE_URL, useSeo } from '../lib/seo';

// Everything below the fold — lazy loaded, only downloaded when needed
const Trust = lazy(() =>
  import('../features/trust').then((m) => ({ default: m.Trust })),
);
const Services = lazy(() =>
  import('../features/services').then((m) => ({ default: m.Services })),
);
const Portfolio = lazy(() =>
  import('../features/portfolio').then((m) => ({ default: m.Portfolio })),
);
const Pricing = lazy(() =>
  import('../features/pricing').then((m) => ({ default: m.Pricing })),
);
const AboutUs = lazy(() =>
  import('../features/aboutus').then((m) => ({ default: m.AboutUs })),
);
const Process = lazy(() =>
  import('../features/process').then((m) => ({ default: m.Process })),
);
const Stats = lazy(() =>
  import('../features/stats').then((m) => ({ default: m.Stats })),
);
const Testimonials = lazy(() =>
  import('../features/testimonials').then((m) => ({ default: m.Testimonials })),
);
const FAQ = lazy(() =>
  import('../features/faq').then((m) => ({ default: m.FAQ })),
);
const Contact = lazy(() =>
  import('../features/contact').then((m) => ({ default: m.Contact })),
);
const Footer = lazy(() =>
  import('../features/footer').then((m) => ({ default: m.Footer })),
);
const CTAStrip = lazy(() =>
  import('../features/cta').then((m) => ({ default: m.CTAStrip })),
);

const Skeleton = ({ dark }: { dark?: boolean }) => (
  <div
    className={`w-full py-24 animate-pulse ${dark ? 'bg-gray-800' : 'bg-white'}`}
  >
    <div className="max-w-7xl mx-auto px-4 space-y-4">
      <div
        className={`h-5 rounded w-1/4 mx-auto ${dark ? 'bg-gray-700' : 'bg-gray-100'}`}
      />
      <div
        className={`h-9 rounded w-1/2 mx-auto ${dark ? 'bg-gray-700' : 'bg-gray-100'}`}
      />
      <div
        className={`h-4 rounded w-1/3 mx-auto ${dark ? 'bg-gray-700' : 'bg-gray-100'}`}
      />
    </div>
  </div>
);

const CTASkeleton = () => <div className="h-24 bg-[#1b3a6b] animate-pulse" />;

const cleaningJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/cleaning`,
  name: 'PRIMEORA Cleaning Services',
  description:
    'Professional residential cleaning services across Melbourne — The Prime Standard. Includes house cleaning, vacate/end-of-lease cleaning, deep cleaning, move-in cleaning and spring cleaning.',
  url: `${SITE_URL}/cleaning`,
  telephone: '+61481585990',
  email: 'info@primeora.com.au',
  image: DEFAULT_OG_IMAGE,
  priceRange: '$$',
  currenciesAccepted: 'AUD',
  paymentAccepted: 'Cash, Credit Card, Bank Transfer',
  areaServed: {
    '@type': 'City',
    name: 'Melbourne',
    sameAs: 'https://en.wikipedia.org/wiki/Melbourne',
  },
  serviceArea: {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: -37.8136,
      longitude: 144.9631,
    },
    geoRadius: '50000',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Cleaning Services',
    itemListElement: [
      'Regular House Cleaning',
      'Vacate / End of Lease Cleaning',
      'Deep Cleaning',
      'Move-In Cleaning',
      'Spring Cleaning',
      'After Party / Event Cleaning',
    ].map((name) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name },
    })),
  },
  sameAs: ['https://www.facebook.com/profile.php?id=61594315407894'],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '07:00',
      closes: '19:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday', 'Sunday'],
      opens: '08:00',
      closes: '17:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5',
    reviewCount: '12',
    bestRating: '5',
  },
};

/**
 * Old links like primeora.com.au/#contact now arrive as /cleaning#contact.
 * Sections are lazy-loaded, so wait for the target to exist, then scroll.
 */
const NAV_OFFSET = 72; // sticky navbar height

function useScrollToHash() {
  const { hash } = useLocation();
  useEffect(() => {
    const id = hash.replace('#', '');
    if (!id) {
      window.scrollTo(0, 0);
      return;
    }
    // Lazy sections above the target keep loading and pushing it down, so
    // keep re-aligning until its position has been stable for a few ticks.
    let tries = 0;
    let stableTicks = 0;
    const timer = window.setInterval(() => {
      tries += 1;
      const el = document.getElementById(id);
      if (el) {
        const top = el.getBoundingClientRect().top - NAV_OFFSET;
        if (Math.abs(top) < 4) {
          stableTicks += 1;
        } else {
          stableTicks = 0;
          window.scrollTo({ top: window.scrollY + top });
        }
      }
      if (stableTicks >= 3 || tries > 50) window.clearInterval(timer);
    }, 120);
    return () => window.clearInterval(timer);
  }, [hash]);
}

export default function CleaningHome() {
  useSeo({
    title: 'PRIMEORA Cleaning | The Prime Standard in Home Cleaning Melbourne',
    description:
      'PRIMEORA sets the prime standard in professional house cleaning across Melbourne — vacate/end-of-lease, deep cleaning, move-in and spring cleaning. Fully insured, eco-friendly, bond-back guaranteed. Call 0481 585 990.',
    path: '/cleaning',
    siteName: 'PRIMEORA Cleaning',
    jsonLd: cleaningJsonLd,
  });
  useScrollToHash();

  return (
    <div className="min-h-screen bg-white">
      <NavBar />
      <Hero />
      <Suspense fallback={<Skeleton />}>
        <Trust />
      </Suspense>
      <Suspense fallback={<Skeleton />}>
        <Services />
      </Suspense>
      <Suspense fallback={<CTASkeleton />}>
        <CTAStrip
          heading="Ready to book?"
          sub="Same-day cleans available. Call or get a free quote in minutes."
        />
      </Suspense>
      <Suspense fallback={<Skeleton />}>
        <Portfolio />
      </Suspense>
      <Suspense fallback={<Skeleton />}>
        <Pricing />
      </Suspense>
      <Suspense fallback={<Skeleton />}>
        <AboutUs />
      </Suspense>
      <Suspense fallback={<Skeleton dark />}>
        <Process />
      </Suspense>
      <Suspense fallback={<Skeleton />}>
        <Stats />
      </Suspense>
      <Suspense fallback={<Skeleton dark />}>
        <Testimonials />
      </Suspense>
      <Suspense fallback={<CTASkeleton />}>
        <CTAStrip
          heading="Loved what you see?"
          sub="Join Melbourne families who trust PRIMEORA to deliver the prime standard, every time"
          dark
        />
      </Suspense>
      <Suspense fallback={<Skeleton />}>
        <FAQ />
      </Suspense>
      <Suspense fallback={<Skeleton />}>
        <Contact />
      </Suspense>
      <Suspense fallback={<div className="h-40 bg-[#1b3a6b]" />}>
        <Footer />
      </Suspense>
    </div>
  );
}
