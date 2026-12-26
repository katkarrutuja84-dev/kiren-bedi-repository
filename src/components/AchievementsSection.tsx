import { useState } from 'react';
import {
  ACHIEVEMENTS,
  ACHIEVEMENT_CATEGORIES,
  type AchievementCategory,
} from '../data/portfolio';
import { RevealOnScroll } from './RevealOnScroll';

export function AchievementsSection() {
  const [selectedCategory, setSelectedCategory] = useState<AchievementCategory>('All');

  const filtered =
    selectedCategory === 'All'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((item) => item.category === selectedCategory);

  return (
    <section id="achievements" className="bg-[#FAF9F6] py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col gap-3 max-w-2xl">
            <div className="text-xs font-medium tracking-[0.14em] text-[#8A6A28]">
              03 · Service Records & Initiatives
            </div>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[#0A1628]">
              Achievements & Public Service
            </h2>
            <p className="text-[15px] leading-relaxed text-[#465160] max-w-[62ch]">
              Verified honors, institutional reforms, community initiatives, and foundations led
              by Dr. Kiran Bedi across her career in public service.
            </p>
          </div>

          {/* Functional Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter achievements by category"
            className="mt-10 flex flex-wrap items-center gap-2 border-b border-[#E2E6EC] pb-4"
          >
            {ACHIEVEMENT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[38px] ${
                    active
                      ? 'bg-[#0A1628] text-white'
                      : 'text-[#465160] hover:bg-[#ECEEF2] hover:text-[#0A1628]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Single-level hairline card grid */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between bg-white border border-[#E2E6EC] hover:border-[#C5A059] rounded-sm p-6 sm:p-7 transition-colors duration-200"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#5B6675]">
                    <span className="font-mono text-[#8A6A28] tabular-nums">
                      {item.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-[#0A1628]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#465160]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#EBEEF3] space-y-2.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#0A1628]">
                    {item.focusAreas.map((area, idx) => (
                      <span key={area} className="inline-flex items-center gap-2">
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-[#C5A059]">
                            ·
                          </span>
                        )}
                        <span>{area}</span>
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-[#6B7686]">
                    {item.timeframe} · {item.sourceNote}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
