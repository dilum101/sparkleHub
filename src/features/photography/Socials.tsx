import { ArrowUpRight, Facebook, Instagram } from 'lucide-react';
import { PHOTO_CONTACT } from './data';

/** The website shows selected work only — the full archive lives on socials. */
const SOCIALS = [
  {
    name: 'Instagram',
    handle: PHOTO_CONTACT.instagramHandle,
    href: PHOTO_CONTACT.instagram,
    Icon: Instagram,
    bg: 'linear-gradient(45deg, #f9ce34 0%, #ee2a7b 45%, #6228d7 100%)',
    note: 'Latest shoots, reels & behind the scenes',
  },
  {
    name: 'Facebook',
    handle: 'PRIMEORA Studios',
    href: PHOTO_CONTACT.facebook,
    Icon: Facebook,
    bg: 'linear-gradient(135deg, #1877f2 0%, #0b5fd6 100%)',
    note: 'Full albums, client galleries & updates',
  },
];

/** Small round icon links — footer, contact page. */
export function SocialIcons({ className = '' }: { className?: string }) {
  return (
    <div className={`flex gap-2 ${className}`}>
      {SOCIALS.map(({ name, href, Icon, bg }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`PRIMEORA Studios on ${name}`}
          className="grid place-items-center w-10 h-10 rounded-xl text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:scale-105"
          style={{ background: bg }}
        >
          <Icon className="w-[18px] h-[18px]" />
        </a>
      ))}
    </div>
  );
}

/** "See everything on socials" band — after selected photos / films. */
export function SocialBand({ kind = 'work' }: { kind?: 'photos' | 'films' | 'work' }) {
  const what = kind === 'films' ? 'every reel' : kind === 'photos' ? 'every album' : 'every shoot';
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.12] bg-white/[0.04] backdrop-blur-xl p-6 sm:p-10">
      <div className="pointer-events-none absolute -top-24 -right-16 w-80 h-80 rounded-full bg-[#ee2a7b]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-[#1877f2]/20 blur-3xl" />
      <div className="relative grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5">
          <p className="ph-mono text-[11px] uppercase tracking-[0.25em] text-[#00b5be]">Selected work only</p>
          <h3 className="mt-3 font-heading font-black uppercase tracking-tighter leading-[0.95] text-3xl sm:text-4xl text-white">
            Want to see <span className="ph-rainbow-text">more?</span>
          </h3>
          <p className="mt-3 text-white/[0.65] leading-relaxed max-w-md">
            The website shows our favourites. Follow us to see {what} — new work goes up there first.
          </p>
        </div>
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3 sm:gap-4">
          {SOCIALS.map(({ name, handle, href, Icon, bg, note }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-4 rounded-2xl p-4 sm:p-5 text-white shadow-xl transition-transform duration-300 hover:-translate-y-1"
              style={{ background: bg }}
            >
              <span className="grid place-items-center w-12 h-12 shrink-0 rounded-xl bg-white/20 backdrop-blur">
                <Icon className="w-6 h-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-heading font-black text-lg leading-tight">{name}</span>
                <span className="block text-sm text-white/90 truncate">{handle}</span>
                <span className="block mt-1 text-xs text-white/75">{note}</span>
              </span>
              <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
