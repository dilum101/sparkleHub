import { Camera, Menu, X } from 'lucide-react';
import { Suspense, useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { PHOTO_CONTACT } from './data';

export const SERIF = '"Cormorant Garamond", Georgia, "Times New Roman", serif';
const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&display=swap';

/** Load the serif font only when someone visits the photography section. */
function usePhotographyFont() {
  useEffect(() => {
    if (document.head.querySelector(`link[href="${FONT_HREF}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONT_HREF;
    document.head.appendChild(link);
  }, []);
}

const links = [
  { to: '/photography', label: 'Home', end: true },
  { to: '/photography/portfolio', label: 'Portfolio', end: false },
  { to: '/photography/contact', label: 'Book a Session', end: false },
];

export function Brand({ className = '' }: { className?: string }) {
  return (
    <Link to="/photography" className={`inline-flex items-baseline gap-2 ${className}`}>
      <span className="text-2xl tracking-[0.2em] text-white" style={{ fontFamily: SERIF, fontWeight: 600 }}>
        PRIMEORA
      </span>
      <span className="text-[10px] uppercase tracking-[0.35em] text-[#c8a97e]">Photography</span>
    </Link>
  );
}

export default function PhotographyLayout() {
  usePhotographyFont();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-white/90 flex flex-col">
      <header className="sticky top-0 z-50 bg-[#0c0c0c]/85 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Brand />
          <nav className="hidden md:flex items-center gap-8 text-sm">
            {links.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `tracking-wide transition-colors ${isActive ? 'text-[#c8a97e]' : 'text-white/70 hover:text-white'}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <button
            className="md:hidden p-2 -mr-2 text-white/80"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {open && (
          <nav className="md:hidden border-t border-white/10 px-4 py-3 flex flex-col">
            {links.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `py-3 text-base ${isActive ? 'text-[#c8a97e]' : 'text-white/80'}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Outlet />
        </Suspense>
      </main>

      <footer className="border-t border-white/10 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid gap-8 sm:grid-cols-3 text-sm">
          <div>
            <Brand />
            <p className="mt-3 text-white/50 max-w-xs">
              Honest, beautifully lit photography across {PHOTO_CONTACT.area}.
            </p>
          </div>
          <div className="space-y-2 text-white/60">
            <a href={PHOTO_CONTACT.phoneHref} className="block hover:text-white">{PHOTO_CONTACT.phone}</a>
            <a href={`mailto:${PHOTO_CONTACT.email}`} className="block hover:text-white">{PHOTO_CONTACT.email}</a>
            {PHOTO_CONTACT.instagram && (
              <a href={PHOTO_CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="block hover:text-white">
                Instagram
              </a>
            )}
          </div>
          <div className="sm:text-right">
            <Link
              to="/cleaning"
              className="inline-flex items-center gap-2 text-white/60 hover:text-[#c8a97e] transition-colors"
            >
              Also from us: PRIMEORA Home Cleaning →
            </Link>
          </div>
        </div>
        <div className="border-t border-white/5 py-5 text-center text-xs text-white/30">
          <Camera className="w-3.5 h-3.5 inline -mt-0.5 mr-1.5" />
          © {new Date().getFullYear()} PRIMEORA Photography — The Prime Standard.
          {' · '}
          <Link to="/" className="hover:text-white/60">primeora.com.au</Link>
        </div>
      </footer>
    </div>
  );
}
