import { ArrowDownRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { CountUpMetric } from './CountUpMetric';
import { InteractiveCard } from './InteractiveCard';
import { TechMarquee } from './TechMarquee';

interface HeroSectionProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string) => void;
  onOpenCommandMenu: () => void;
}

export function HeroSection({
  selectedSkill,
  onSelectSkill,
  onOpenCommandMenu,
}: HeroSectionProps) {
  const { hero } = portfolioData;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="pt-12 pb-12 sm:pt-20 sm:pb-16"
    >
      <div className="max-w-3xl">
        <p className="font-mono text-xs sm:text-sm font-medium text-[#9A6B16] dark:text-[#2DD4BF] mb-4">
          {hero.title}
        </p>

        <h1
          id="hero-heading"
          className="font-display text-[2.5rem] sm:text-[3.5rem] lg:text-[4.25rem] font-bold tracking-[-0.035em] leading-[1.04] text-[#152036] dark:text-[#EDF2F7] text-balance"
        >
          {hero.name}
        </h1>

        <p className="mt-5 sm:mt-6 text-base sm:text-lg leading-[1.65] text-[#3D4C66] dark:text-[#A3B3C9] max-w-[60ch]">
          {hero.summary}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={hero.primaryCta.href}
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#162847] dark:bg-[#14B8A6] text-[#FAF6EC] dark:text-[#060913] text-sm font-semibold hover:bg-[#0F6E6E] dark:hover:bg-[#2DD4BF] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF]"
          >
            <span>{hero.primaryCta.label}</span>
            <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={hero.secondaryCta.href}
            className="inline-flex items-center px-5 py-2.5 min-h-[44px] rounded-lg border border-[#D9CEB8] dark:border-[#1D2A42] bg-[#FAF6EC]/94 dark:bg-[#0C1220]/94 text-[#152036] dark:text-[#EDF2F7] text-sm font-medium hover:border-[#9A7428] dark:hover:border-[#2DD4BF] hover:text-[#0F6E6E] dark:hover:text-[#2DD4BF] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF]"
          >
            {hero.secondaryCta.label}
          </a>

          <button
            type="button"
            onClick={onOpenCommandMenu}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2.5 min-h-[44px] font-mono text-xs text-[#5C6B84] dark:text-[#7B8DA6] hover:text-[#152036] dark:hover:text-[#EDF2F7] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF] rounded-lg"
          >
            <span>Press</span>
            <kbd className="rounded border border-[#D9CEB8] dark:border-[#1D2A42] bg-[#FAF6EC] dark:bg-[#0D1424] px-1.5 py-0.5 text-[11px] text-[#3D4C66] dark:text-[#B4C3D8]">
              ⌘K
            </kbd>
          </button>
        </div>
      </div>

      <div className="mt-12 sm:mt-14">
        <ul
          aria-label="Highlight metrics"
          className="grid grid-cols-1 sm:grid-cols-12 gap-4"
        >
          {hero.stats.map((stat, index) => {
            const colSpan = index === 0 ? 'sm:col-span-6' : 'sm:col-span-3';
            return (
              <li key={stat.metric} className={colSpan}>
                <InteractiveCard
                  spotlightTint="amber"
                  className="h-full p-5 sm:p-6"
                >
                  <div className="flex flex-col justify-between h-full gap-2">
                    <p className="font-mono text-lg sm:text-xl font-medium tracking-[-0.02em] text-[#9A6B16] dark:text-[#FBBF24]">
                      <CountUpMetric
                        prefix={stat.countPrefix}
                        target={stat.countTarget}
                        suffix={stat.countSuffix}
                      />
                    </p>
                    <p className="font-mono text-xs text-[#5C6B84] dark:text-[#8A9BB4]">
                      {stat.label}
                    </p>
                  </div>
                </InteractiveCard>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-10 sm:mt-12">
        <TechMarquee
          selectedSkill={selectedSkill}
          onSelectSkill={onSelectSkill}
        />
      </div>
    </section>
  );
}
