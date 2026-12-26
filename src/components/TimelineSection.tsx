import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { JOURNEY_STAGES } from '../data/portfolio';
import { RevealOnScroll } from './RevealOnScroll';

export function TimelineSection() {
  const [activeId, setActiveId] = useState<string>(JOURNEY_STAGES[0].id);

  return (
    <section id="journey" className="bg-white py-20 lg:py-28 border-y border-[#E6EAF0]">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-12 border-b border-[#E2E6EC]">
            <div className="space-y-3 max-w-2xl">
              <div className="text-xs font-medium tracking-[0.14em] text-[#8A6A28]">
                02 · Career Framework
              </div>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[#0A1628]">
                Professional Journey
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#465160]">
              A chronological timeline of Dr. Kiran Bedi’s documented milestones from Amritsar to
              the IPS, Tihar Jail, the United Nations, and Puducherry.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#E6EAF0]">
            {JOURNEY_STAGES.map((stage) => {
              const isOpen = activeId === stage.id;
              return (
                <article
                  key={stage.id}
                  className="py-6 sm:py-8 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(isOpen ? '' : stage.id)}
                    aria-expanded={isOpen}
                    className="group w-full text-left grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start"
                  >
                    <div className="md:col-span-3 flex items-baseline gap-3">
                      <span className="font-mono text-sm font-medium text-[#8A6A28] tabular-nums">
                        {stage.index}
                      </span>
                      <div className="space-y-0.5">
                        <div className="text-xs font-medium text-[#5B6675]">
                          {stage.phase}
                        </div>
                        <div className="text-xs text-[#6B7686] tabular-nums">
                          {stage.periodLabel}
                        </div>
                      </div>
                    </div>

                    <div className="md:col-span-8 space-y-2">
                      <h3 className="font-serif text-2xl sm:text-[1.75rem] font-semibold leading-snug text-[#0A1628] group-hover:text-[#8A6A28] transition-colors">
                        {stage.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#465160] max-w-[65ch]">
                        {stage.summary}
                      </p>
                    </div>

                    <div className="md:col-span-1 flex md:justify-end pt-1">
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#DDE2EA] text-[#0A1628] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 bg-[#0A1628] text-white border-[#0A1628]' : 'group-hover:border-[#C5A059]'
                        }`}
                        aria-hidden="true"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="mt-6 md:grid md:grid-cols-12 md:gap-8">
                      <div className="hidden md:block md:col-span-3" />
                      <div className="md:col-span-8 bg-[#FAF9F6] border border-[#E2E6EC] rounded-sm p-5 sm:p-6 space-y-4">
                        <div className="text-xs font-semibold tracking-wide text-[#0A1628]">
                          Key Highlights
                        </div>
                        <ul className="space-y-2.5 text-sm leading-relaxed text-[#384352]">
                          {stage.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-3">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 rounded-full bg-[#C5A059] shrink-0"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="pt-3 border-t border-[#E6EAF0] text-xs text-[#5B6675]">
                          {stage.sourceNote}
                        </p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
