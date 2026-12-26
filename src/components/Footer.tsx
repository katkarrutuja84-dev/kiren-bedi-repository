import { OFFICER_IDENTITY } from '../data/portfolio';
import { ChakraMotif } from './ChakraMotif';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Initiatives', href: '#achievements' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Vision', href: '#vision' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#060D17] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8 py-14">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-10 border-b border-white/10">
          <div className="flex items-center gap-4">
            <ChakraMotif className="w-8 h-8 text-[#C5A059] shrink-0" />
            <div>
              <div className="font-serif text-xl font-semibold text-white">
                {OFFICER_IDENTITY.name}
              </div>
              <div className="text-xs text-slate-400">
                {OFFICER_IDENTITY.designation} · {OFFICER_IDENTITY.tagline}
              </div>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#D8B772] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-slate-400 leading-relaxed">
          <p className="max-w-2xl">
            Independent educational tribute profile honoring Dr. Kiran Bedi’s documented public
            service career. Not affiliated with or endorsed by Dr. Kiran Bedi or any government
            agency; default imagery is clearly labeled as illustrative.
          </p>
          <p className="whitespace-nowrap shrink-0 tabular-nums">
            &copy; {year} {OFFICER_IDENTITY.name}
          </p>
        </div>
      </div>

      <div aria-hidden="true" className="tricolor-rule h-[3px] w-full opacity-85" />
    </footer>
  );
}
