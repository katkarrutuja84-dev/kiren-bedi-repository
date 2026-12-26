import { ABOUT_PROFILE_FIELDS, CORE_PILLARS } from '../data/portfolio';
import { RevealOnScroll } from './RevealOnScroll';

export function AboutSection() {
  return (
    <section id="about" className="bg-[#FAF9F6] py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col gap-3 max-w-2xl">
            <div className="text-xs font-medium tracking-[0.14em] text-[#8A6A28]">
              01 · Profile & Background
            </div>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[#0A1628]">
              About Dr. Kiran Bedi
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Editorial Narrative Column */}
            <div className="lg:col-span-6 space-y-6 text-[15.5px] leading-[1.78] text-[#2A3340] max-w-[65ch]">
              <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-[0.88] first-letter:text-[#0A1628]">
                Dr. Kiran Bedi made history in July 1972 by becoming the first woman to join the
                Indian Police Service (IPS). Over a 35-year career spanning urban policing, traffic
                management, correctional reform, and international peacekeeping advisory, she
                established a public legacy grounded in rule of law and civic accountability.
              </p>

              <p>
                Born in Amritsar in 1949, she excelled in both academics and tennis before earning
                her Master’s degree in Political Science, an LLB from the University of Delhi, and
                a PhD from IIT Delhi focused on drug abuse and domestic violence. Her tenure as
                Inspector General of Prisons at Delhi’s Tihar Jail earned international acclaim,
                including the 1994 Ramon Magsaysay Award for Government Service, followed by roles
                as UN Police Adviser, Director General of BPR&D, and 24th Lieutenant Governor of
                Puducherry (2016–2021).
              </p>

              <div className="pt-4 border-t border-[#DDE2EA]">
                <h3 className="font-serif text-2xl font-semibold text-[#0A1628] mb-5">
                  Core Service Values
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                  {CORE_PILLARS.map((pillar) => (
                    <div key={pillar.index} className="space-y-1.5">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs text-[#8A6A28] tabular-nums">
                          {pillar.index}
                        </span>
                        <h4 className="font-serif text-xl font-semibold text-[#0A1628]">
                          {pillar.name}
                        </h4>
                      </div>
                      <p className="text-sm leading-relaxed text-[#465160]">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Structured Institutional Dossier Column */}
            <div className="lg:col-span-6 bg-white border border-[#E2E6EC] rounded-sm p-6 sm:p-9">
              <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-[#E2E6EC]">
                <h3 className="font-serif text-2xl font-semibold text-[#0A1628]">
                  Biographical Summary
                </h3>
                <span className="text-xs text-[#5B6675]">Public record</span>
              </div>

              <dl className="divide-y divide-[#EBEEF3]">
                {ABOUT_PROFILE_FIELDS.map((field) => (
                  <div key={field.label} className="py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4">
                    <dt className="sm:col-span-5 text-xs font-semibold tracking-wide text-[#0A1628]">
                      {field.label}
                    </dt>
                    <dd className="sm:col-span-7 text-sm leading-relaxed text-[#465160]">
                      {field.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-6 pt-4 border-t border-[#EBEEF3] text-xs leading-relaxed text-[#5B6675]">
                Compiled from publicly documented biographical records for this independent tribute
                profile.
              </p>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
