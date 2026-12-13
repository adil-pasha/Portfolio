import { ArrowUpRight, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { FadeIn } from './FadeIn';
import { TechBadge } from './TechBadge';

interface SkillsSectionProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string) => void;
  onClearFilter: () => void;
}

export function SkillsSection({
  selectedSkill,
  onSelectSkill,
  onClearFilter,
}: SkillsSectionProps) {
  const { skills, projects } = portfolioData;

  const matchingCount = selectedSkill
    ? projects.filter((p) => {
        const norm = selectedSkill.toLowerCase();
        return (
          p.tags.some((t) => t.toLowerCase() === norm) ||
          p.relatedSkills.some((s) => s.toLowerCase() === norm)
        );
      }).length
    : 0;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-16 sm:py-24 border-t border-[#D9CEB8] dark:border-[#1B263B]"
    >
      <FadeIn>
        <SectionHeader index="03" title="Skills" id="skills-heading" />

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs text-[#5C6B84] dark:text-[#8A9BB4]">
            Click any skill badge to highlight projects that use it.
          </p>

          {selectedSkill && (
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-1 px-3 py-1.5 min-h-[34px] rounded-lg border border-[#D9CEB8] dark:border-[#1D2A42] bg-[#FAF6EC]/94 dark:bg-[#0C1220]/94 font-mono text-xs text-[#152036] dark:text-[#EDF2F7] hover:border-[#9A7428] dark:hover:border-[#2DD4BF] hover:text-[#0F6E6E] dark:hover:text-[#2DD4BF] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF]"
              >
                <span>
                  {matchingCount > 0
                    ? `View ${matchingCount} matching ${matchingCount === 1 ? 'project' : 'projects'}`
                    : 'No matching projects'}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onClearFilter}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded-lg border border-[#0F6E6E]/45 dark:border-[#2DD4BF]/45 bg-[#0F6E6E]/10 dark:bg-[#2DD4BF]/10 font-mono text-xs font-medium text-[#0F6E6E] dark:text-[#2DD4BF] hover:bg-[#0F6E6E] hover:text-white dark:hover:bg-[#14B8A6] dark:hover:text-[#060913] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF]"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear filter</span>
              </button>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-[#D9CEB8] dark:border-[#1D2A42] bg-[#FAF6EC]/92 dark:bg-[#0C1220]/92 px-5 sm:px-6 divide-y divide-[#E4DAC7] dark:divide-[#1B263B]">
          {skills.map((group) => (
            <div
              key={group.category}
              className="py-5 grid grid-cols-1 md:grid-cols-[11rem_1fr] gap-3 md:gap-8 items-start"
            >
              <h3 className="font-mono text-xs sm:text-[13px] font-medium text-[#42506B] dark:text-[#8A9BB4] md:pt-2">
                {group.category}
              </h3>

              <div
                role="group"
                aria-label={`${group.category} skills`}
                className="flex flex-wrap gap-2"
              >
                {group.items.map((skill) => (
                  <TechBadge
                    key={skill}
                    name={skill}
                    active={selectedSkill === skill}
                    onClick={() => onSelectSkill(skill)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
