import { ArrowUpRight, BrushCleaning, Camera, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { Suspense, useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import logoImg from '../../assets/logo-sm.png';
import logoLight from '../../assets/logo-light.png';
import { PHOTO_CONTACT } from './data';

// Same brand palette as the cleaning site (see :root tokens in index.css)
const links = [
  { to: '/photography', label: 'Home', end: true },
  { to: '/photography/films', label: 'Films', end: false },
  { to: '/photography/portfolio', label: 'Photos', end: false },
];

export function Brand({ light = false, nav = false }: { light?: boolean; nav?: boolean }) {
  return (
    <Link to="/photography" className="inline-flex items-center gap-2 flex-shrink-0">
      {nav ? (
        <img
          src={logoLight}
          alt="PRIMEORA"
          width={400}
          height={267}
          className="h-16 -my-2 w-auto object-contain [filter:drop-shadow(0_0_12px_rgba(0,181,190,0.35))]"
        />
      ) : (
        <img
          src={logoImg}
          alt="PRIMEORA"
          width={400}
          height={267}
          className={`w-auto object-contain ${light ? 'h-16' : 'h-12 scale-150'}`}
        />
      )}
      <span
        className={`ml-3 text-[10px] font-bold uppercase tracking-[0.25em] px-2.5 py-1 rounded-full ${
          nav
            ? 'ph-mono hidden sm:inline-flex items-center gap-1.5 border border-white/[0.15] bg-white/[0.08] text-white'
            : light
              ? 'bg-white/10 text-[#00b5be]'
              : 'bg-[#00b5be]/10 text-[#009aa2]'
        }`}
      >
        {nav && <span className="ph-blink w-1.5 h-1.5 rounded-full bg-[#00b5be]" />}
        Photo · Video
      </span>
    </Link>
  );
}

export default function PhotographyLayout() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClass = (isActive: boolean) =>
    `relative px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
      isActive
        ? 'text-white bg-gradient-to-r from-[#00b5be]/[0.35] to-[#818cf8]/[0.35] ring-1 ring-white/20 shadow-[0_0_24px_-6px_rgba(0,181,190,0.8)]'
        : 'text-white/70 hover:text-white hover:bg-white/10'
    }`;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* ── Top info bar: camera-HUD strip ── */}
      <div
        className="relative overflow-hidden text-white text-xs hidden md:block border-b border-white/[0.06]"
        style={{ background: 'linear-gradient(90deg, #0a1628 0%, #0d1f3c 40%, #0d3d4d 100%)' }}
      >
        {/* slow light sweep */}
        <div className="ph-sweep absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#38bdf8]/[0.12] to-transparent pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 py-1.5 flex justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <span className="ph-mono inline-flex items-center gap-2 rounded-full border border-[#00b5be]/40 bg-[#00b5be]/10 px-2.5 py-0.5 text-[10px] tracking-[0.2em] text-[#5eead4]">
              <span className="ph-blink w-1.5 h-1.5 rounded-full bg-[#ff4d6d] shadow-[0_0_8px_#ff4d6d]" /> REC
            </span>
            <span className="ph-rainbow-text font-heading font-bold uppercase tracking-[0.18em] text-[11px]">
              Melbourne Photography &amp; Videography
            </span>
            <span className="ph-mono hidden lg:inline text-[10px] tracking-widest text-white/40">
              ƒ/1.8 · 1/250 · ISO 100 · 4K 25p
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/cleaning"
              className="group ph-ring inline-flex rounded-full p-px transition-transform hover:scale-[1.04]"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0a1628]/90 py-[3px] pl-[3px] pr-3 font-semibold text-white/90 group-hover:bg-transparent transition-colors">
                <span className="grid place-items-center w-5 h-5 rounded-full bg-gradient-to-br from-[#00b5be] to-[#38bdf8] text-white shadow-[0_0_10px_rgba(0,181,190,0.6)] group-hover:bg-none group-hover:bg-white group-hover:text-[#0b5a63] transition-colors">
                  <BrushCleaning className="w-3 h-3" strokeWidth={2.5} />
                </span>
                PRIMEORA Cleaning
                <ArrowUpRight className="w-3 h-3 opacity-60 group-hover:opacity-100" />
              </span>
            </Link>
            <a
              href={PHOTO_CONTACT.phoneHref}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.15] bg-white/[0.06] px-3 py-1 font-semibold text-white/90 hover:bg-white/[0.12] hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-[#38bdf8]" /> {PHOTO_CONTACT.phone}
            </a>
          </div>
        </div>
      </div>

      <header
        className="sticky top-0 z-50 overflow-hidden transition-shadow duration-300"
        style={{
          background: 'linear-gradient(100deg, rgba(10,22,40,0.92) 0%, rgba(27,58,107,0.9) 55%, rgba(11,90,99,0.9) 100%)',
          backdropFilter: 'blur(20px) saturate(140%)',
          WebkitBackdropFilter: 'blur(20px) saturate(140%)',
          boxShadow: scrolled ? '0 10px 40px -10px rgba(0,181,190,0.45)' : 'none',
        }}
      >
        {/* colour glows */}
        <div className="ph-drift absolute -top-16 left-[18%] w-72 h-32 rounded-full bg-[#00b5be]/[0.25] blur-3xl pointer-events-none" />
        <div className="ph-drift-rev absolute -top-10 right-[22%] w-64 h-28 rounded-full bg-[#818cf8]/[0.25] blur-3xl pointer-events-none" />
        {/* rainbow baseline */}
        <div className="ph-shimmer absolute bottom-0 left-0 right-0 h-[2px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
          <Brand nav />
          <nav className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] p-1">
            {links.map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => linkClass(isActive)}>
                {label}
              </NavLink>
            ))}
            <Link
              to="/photography/contact"
              className="ml-1 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00b5be] via-[#38bdf8] to-[#818cf8] px-5 py-2 text-sm font-bold text-white shadow-[0_8px_24px_-8px_rgba(56,189,248,0.9)] transition-transform duration-300 hover:scale-[1.04]"
            >
              <Camera className="w-4 h-4" /> Book a Session
            </Link>
          </nav>
          <button
            className="md:hidden p-2 rounded-xl text-white border border-white/[0.15] bg-white/[0.08] hover:bg-white/[0.15]"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {open && (
          <nav className="relative md:hidden mx-3 mb-3 rounded-2xl border border-white/10 bg-[#0a1628]/80 px-4 py-4 space-y-1 mobile-menu-enter">
            {[...links, { to: '/photography/contact', label: 'Book a Session', end: false }].map(
              ({ to, label, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-xl font-semibold text-sm ${
                      isActive
                        ? 'bg-gradient-to-r from-[#00b5be] to-[#818cf8] text-white'
                        : 'text-white/75 hover:bg-white/10'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ),
            )}
            <Link
              to="/cleaning"
              className="flex items-center justify-center gap-2 pt-3 text-xs font-semibold text-white/50 hover:text-[#00b5be]"
            >
              <BrushCleaning className="w-3.5 h-3.5" /> Also visit PRIMEORA Cleaning
            </Link>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Outlet />
        </Suspense>
      </main>

      {/* ── Footer (same style as cleaning) ── */}
      <footer
        className="relative overflow-hidden text-sm"
        style={{ background: 'linear-gradient(160deg, #0a1628 0%, #0d1f3c 50%, #0a1628 100%)' }}
      >
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(0,181,190,0.08) 0%, transparent 65%)',
            transform: 'translate(20%, -20%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid gap-10 md:grid-cols-3">
          <div>
            <Brand light />
            <p className="mt-5 text-white/50 max-w-xs leading-relaxed">
              Honest, beautifully lit photography and film across {PHOTO_CONTACT.area} — the prime standard.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="font-bold text-xs uppercase tracking-[0.15em] text-white mb-4">Contact</h3>
            <a href={PHOTO_CONTACT.phoneHref} className="flex items-center gap-3 text-white/60 hover:text-white">
              <Phone className="w-4 h-4 text-[#00b5be]" /> {PHOTO_CONTACT.phone}
            </a>
            <a href={`mailto:${PHOTO_CONTACT.email}`} className="flex items-center gap-3 text-white/60 hover:text-white">
              <Mail className="w-4 h-4 text-[#00b5be]" /> {PHOTO_CONTACT.email}
            </a>
            <p className="flex items-center gap-3 text-white/60">
              <MapPin className="w-4 h-4 text-[#00b5be]" /> {PHOTO_CONTACT.area}
            </p>
            {PHOTO_CONTACT.instagram && (
              <a href={PHOTO_CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="block text-white/60 hover:text-white">
                Instagram
              </a>
            )}
          </div>
          <div className="md:text-right">
            <h3 className="font-bold text-xs uppercase tracking-[0.15em] text-white mb-4">Also from PRIMEORA</h3>
            <Link
              to="/cleaning"
              className="inline-flex items-center gap-2 text-white/70 hover:text-[#00b5be] transition-colors"
            >
              <BrushCleaning className="w-4 h-4" /> PRIMEORA Home Cleaning →
            </Link>
          </div>
        </div>
        <div className="relative border-t border-white/[0.05] py-5 text-center text-xs text-white/30">
          <Camera className="w-3.5 h-3.5 inline -mt-0.5 mr-1.5" />
          © {new Date().getFullYear()} PRIMEORA Photo &amp; Video — The Prime Standard.
          {' · '}
          <Link to="/" className="hover:text-white/60">primeora.com.au</Link>
        </div>
      </footer>
    </div>
  );
}
