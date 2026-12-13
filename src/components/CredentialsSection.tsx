import { portfolioData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { FadeIn } from './FadeIn';
import { InteractiveCard } from './InteractiveCard';

export function CredentialsSection() {
  const { education, certifications, achievements } = portfolioData;

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="py-16 sm:py-24 border-t border-[#D9CEB8] dark:border-[#1B263B]"
    >
      <FadeIn>
        <SectionHeader
          index="04"
          title="Education, Certifications & Achievements"
          id="credentials-heading"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="font-mono text-xs text-[#5C6B84] dark:text-[#8A9BB4] mb-3.5">
                Education
              </h3>
              <InteractiveCard spotlightTint="amber" className="p-5 sm:p-6">
                <p className="font-display text-lg font-semibold tracking-[-0.015em] text-[#152036] dark:text-[#EDF2F7]">
                  {education.degree}
                </p>
                <p className="mt-1 text-sm text-[#3D4C66] dark:text-[#A3B3C9]">
                  {education.institution}
                </p>
                <div className="mt-4 pt-3.5 border-t border-[#E4DAC7] dark:border-[#1B263B] flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tabular-nums">
                  <span className="text-[#5C6B84] dark:text-[#7B8DA6]">
                    {education.period}
                  </span>
                  <span aria-hidden="true" className="text-[#A89E8A] dark:text-[#445470]">
                    ·
                  </span>
                  <span className="font-medium text-[#9A6B16] dark:text-[#FBBF24]">
                    {education.grade}
                  </span>
                </div>
              </InteractiveCard>
            </div>

            <div>
              <h3 className="font-mono text-xs text-[#5C6B84] dark:text-[#8A9BB4] mb-3.5">
                Achievements &amp; Leadership
              </h3>
              <InteractiveCard className="px-5 sm:px-6">
                <ul className="divide-y divide-[#E4DAC7] dark:divide-[#1B263B]">
                  {achievements.map((item) => (
                    <li
                      key={item.title}
                      className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
                    >
                      <span className="text-[15px] leading-snug text-[#152036] dark:text-[#EDF2F7]">
                        {item.title}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[#5C6B84] dark:text-[#7B8DA6] whitespace-nowrap shrink-0">
                        {item.period}
                      </span>
                    </li>
                  ))}
                </ul>
              </InteractiveCard>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-mono text-xs text-[#5C6B84] dark:text-[#8A9BB4] mb-3.5">
              Certifications
            </h3>
            <InteractiveCard className="px-5 sm:px-6">
              <ul className="divide-y divide-[#E4DAC7] dark:divide-[#1B263B]">
                {certifications.map((cert) => (
                  <li
                    key={cert.issuer}
                    className="py-5 grid grid-cols-1 sm:grid-cols-[10rem_1fr] gap-1.5 sm:gap-6 items-baseline"
                  >
                    <span className="font-display text-sm font-semibold text-[#152036] dark:text-[#EDF2F7]">
                      {cert.issuer}
                    </span>
                    <span className="text-[15px] leading-relaxed text-[#3D4C66] dark:text-[#B0C0D6]">
                      {cert.details}
                    </span>
                  </li>
                ))}
              </ul>
            </InteractiveCard>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
