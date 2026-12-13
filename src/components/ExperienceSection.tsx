import { portfolioData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { FadeIn } from './FadeIn';
import { InteractiveCard } from './InteractiveCard';

export function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-16 sm:py-24 border-t border-[#D9CEB8] dark:border-[#1B263B]"
    >
      <FadeIn>
        <SectionHeader index="02" title="Experience" id="experience-heading" />

        <ol className="space-y-4">
          {experience.map((item) => (
            <li key={`${item.organization}-${item.period}`}>
              <InteractiveCard className="p-5 sm:p-6">
                <div className="grid grid-cols-1 md:grid-cols-[12rem_1fr] gap-2 md:gap-8">
                  <div className="font-mono text-xs sm:text-[13px] tabular-nums text-[#5C6B84] dark:text-[#7B8DA6] md:pt-1">
                    {item.period}
                  </div>

                  <div>
                    <h3 className="font-display text-base sm:text-lg font-semibold tracking-[-0.015em] text-[#152036] dark:text-[#EDF2F7]">
                      {item.role}
                    </h3>

                    <p className="mt-1 text-sm text-[#3D4C66] dark:text-[#A3B3C9] flex flex-wrap items-center gap-x-2">
                      <span className="font-medium text-[#0F6E6E] dark:text-[#2DD4BF]">
                        {item.organization}
                      </span>
                      <span aria-hidden="true" className="text-[#A89E8A] dark:text-[#445470]">
                        ·
                      </span>
                      <span>{item.location}</span>
                    </p>

                    {item.detail && (
                      <p className="mt-2.5 text-[15px] leading-[1.6] text-[#3D4C66] dark:text-[#B0C0D6] max-w-[65ch]">
                        {item.detail}
                      </p>
                    )}
                  </div>
                </div>
              </InteractiveCard>
            </li>
          ))}
        </ol>
      </FadeIn>
    </section>
  );
}
