import { CORE_PILLARS, OFFICER_IDENTITY, OFFICER_IMAGES } from '../data/portfolio';
import { ChakraMotif, TricolorDivider } from './ChakraMotif';
import { RevealOnScroll } from './RevealOnScroll';

export function VisionSection() {
  return (
    <section
      id="vision"
      className="relative overflow-hidden bg-[#0A1628] text-white py-24 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={OFFICER_IMAGES.civicFlag}
          alt=""
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
          className="h-full w-full object-cover object-center opacity-[0.22]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/95 via-[#0A1628]/82 to-[#060D17]/95" />
      </div>

      <div className="relative mx-auto max-w-[1060px] px-6 lg:px-8 text-center">
        <RevealOnScroll>
          <div className="flex flex-col items-center">
            <ChakraMotif className="w-12 h-12 text-[#C5A059] mb-6" />
            <div className="text-xs font-medium tracking-[0.16em] text-[#D8B772]">
              05 · Vision & Mission
            </div>

            <blockquote className="mt-7 font-serif italic text-[clamp(1.75rem,3.6vw,3rem)] font-medium leading-[1.28] text-white max-w-4xl">
              &ldquo;{OFFICER_IDENTITY.visionQuote}&rdquo;
            </blockquote>

            <TricolorDivider className="mt-8 w-28 h-[2px]" />

            <p className="mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
              Guided by the Constitution of India and the ethos of democratic policing—prioritizing
              prevention, dignity, fair investigation, and lasting public confidence.
            </p>
          </div>

          <div className="mt-16 pt-12 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
            {CORE_PILLARS.map((pillar) => (
              <div key={pillar.index} className="space-y-2">
                <div className="font-mono text-xs text-[#C5A059] tabular-nums">
                  {pillar.index}
                </div>
                <h3 className="font-serif text-2xl font-semibold text-white">
                  {pillar.name}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300/90">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
