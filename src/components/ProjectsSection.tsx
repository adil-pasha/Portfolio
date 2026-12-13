import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { portfolioData, type ProjectItem } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { FadeIn } from './FadeIn';
import { InteractiveCard } from './InteractiveCard';
import { TechBadge } from './TechBadge';

interface ProjectsSectionProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string) => void;
  onClearFilter: () => void;
  onOpenProject: (project: ProjectItem) => void;
}

export function ProjectsSection({
  selectedSkill,
  onSelectSkill,
  onClearFilter,
  onOpenProject,
}: ProjectsSectionProps) {
  const { projects } = portfolioData;

  const isProjectMatch = (project: ProjectItem) => {
    if (!selectedSkill) return true;
    const normalized = selectedSkill.toLowerCase();
    return (
      project.tags.some((t) => t.toLowerCase() === normalized) ||
      project.relatedSkills.some((s) => s.toLowerCase() === normalized)
    );
  };

  const matchingCount = selectedSkill
    ? projects.filter(isProjectMatch).length
    : projects.length;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-16 sm:py-24 border-t border-[#D9CEB8] dark:border-[#1B263B]"
    >
      <FadeIn>
        <SectionHeader index="01" title="Projects" id="projects-heading" />

        {selectedSkill && (
          <div
            role="status"
            aria-live="polite"
            className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#0F6E6E]/40 dark:border-[#2DD4BF]/35 bg-[#FAF6EC]/94 dark:bg-[#0C1220]/94 px-4 py-3"
          >
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-[13px] text-[#152036] dark:text-[#EDF2F7]">
              <span>Filtering by</span>
              <span className="font-semibold text-[#0F6E6E] dark:text-[#2DD4BF]">
                {selectedSkill}
              </span>
              <span aria-hidden="true" className="text-[#8B97AD] dark:text-[#4B5D7A]">
                ·
              </span>
              <span className="text-[#42506B] dark:text-[#9AA8BE]">
                {matchingCount === 0
                  ? 'No featured projects match'
                  : `${matchingCount} ${matchingCount === 1 ? 'project' : 'projects'} highlighted`}
              </span>
            </div>

            <button
              type="button"
              onClick={onClearFilter}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded-lg border border-[#0F6E6E]/45 dark:border-[#2DD4BF]/45 bg-[#F4EEE1] dark:bg-[#080D1A] font-mono text-xs font-medium text-[#0F6E6E] dark:text-[#2DD4BF] hover:bg-[#0F6E6E] hover:text-white dark:hover:bg-[#14B8A6] dark:hover:text-[#060913] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF]"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear filter</span>
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {projects.map((project, idx) => {
            const matched = isProjectMatch(project);
            const highlighted = Boolean(selectedSkill && matched);
            const dimmed = Boolean(selectedSkill && !matched);
            const isFeatured = Boolean(project.featured);

            return (
              <InteractiveCard
                key={project.id}
                highlighted={highlighted}
                dimmed={dimmed}
                onClick={() => onOpenProject(project)}
                ariaLabel={`Open details for ${project.title}`}
                className={isFeatured ? 'lg:col-span-12 p-6 sm:p-8' : 'lg:col-span-4 p-5 sm:p-6'}
              >
                <article className="flex flex-col justify-between h-full">
                  {isFeatured ? (
                    <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-7 lg:gap-10">
                      <div className="flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#9A6B16] dark:text-[#2DD4BF] mb-2">
                                <span className="tabular-nums">01</span>
                                {project.context && (
                                  <>
                                    <span aria-hidden="true" className="text-[#A89E8A] dark:text-[#445470]">
                                      ·
                                    </span>
                                    <span>{project.context}</span>
                                  </>
                                )}
                              </div>
                              <h3 className="font-display text-2xl sm:text-[1.65rem] font-semibold tracking-[-0.025em] text-[#152036] dark:text-[#EDF2F7] leading-tight">
                                {project.title}
                              </h3>
                            </div>

                            <a
                              href={project.link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              aria-label={`${project.link.label} for ${project.title} (opens in new tab)`}
                              className="inline-flex items-center gap-1 min-h-[38px] px-3 rounded-lg border border-[#D9CEB8] dark:border-[#1E2C45] bg-[#F4EEE1] dark:bg-[#080D1A] font-mono text-xs font-medium text-[#0F6E6E] dark:text-[#2DD4BF] hover:border-[#0F6E6E] dark:hover:border-[#2DD4BF] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF]"
                            >
                              <span>{project.link.label}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          </div>

                          <dl className="mt-5 space-y-3.5 text-[15px] leading-[1.6]">
                            <div className="grid grid-cols-1 sm:grid-cols-[4.5rem_1fr] gap-0.5 sm:gap-3">
                              <dt className="font-mono text-xs text-[#5C6B84] dark:text-[#7B8DA6] sm:pt-1">
                                Problem
                              </dt>
                              <dd className="text-[#3D4C66] dark:text-[#B0C0D6]">
                                {project.problem}
                              </dd>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-[4.5rem_1fr] gap-0.5 sm:gap-3">
                              <dt className="font-mono text-xs text-[#5C6B84] dark:text-[#7B8DA6] sm:pt-1">
                                Built
                              </dt>
                              <dd className="text-[#3D4C66] dark:text-[#B0C0D6]">
                                {project.built}
                              </dd>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-[4.5rem_1fr] gap-0.5 sm:gap-3">
                              <dt className="font-mono text-xs text-[#9A6B16] dark:text-[#FBBF24] sm:pt-1">
                                Result
                              </dt>
                              <dd className="text-[#152036] dark:text-[#EDF2F7] font-medium">
                                {project.result}
                              </dd>
                            </div>
                          </dl>
                        </div>

                        <div className="mt-6 pt-5 border-t border-[#E4DAC7] dark:border-[#1B263B] flex flex-wrap items-center justify-between gap-4">
                          <div
                            className="flex flex-wrap gap-1.5"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {project.tags.map((tag) => (
                              <TechBadge
                                key={tag}
                                name={tag}
                                size="sm"
                                active={selectedSkill === tag}
                                onClick={() => onSelectSkill(tag)}
                              />
                            ))}
                          </div>

                          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#0F6E6E] dark:text-[#2DD4BF]">
                            <span>Inspect pipeline</span>
                            <ArrowRight
                              className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </div>

                      {project.architectureStages && (
                        <div className="rounded-xl border border-[#D9CEB8] dark:border-[#1B263B] bg-[#F4EEE1]/90 dark:bg-[#080D1A]/90 p-4 sm:p-5 flex flex-col justify-between gap-4">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs text-[#42506B] dark:text-[#8A9BB4]">
                              Multi-Agent Pipeline
                            </span>
                            <span className="font-mono text-xs tabular-nums text-[#9A6B16] dark:text-[#FBBF24]">
                              60–90s · ~$0.19
                            </span>
                          </div>

                          <ol className="space-y-2.5">
                            {project.architectureStages.map((stage) => (
                              <li
                                key={stage.id}
                                className="flex items-baseline gap-3 rounded-lg border border-[#E4DAC7] dark:border-[#1A253A] bg-[#FAF6EC] dark:bg-[#0D1424] px-3.5 py-2.5"
                              >
                                <span className="font-mono text-[11px] tabular-nums text-[#9A6B16] dark:text-[#2DD4BF] shrink-0">
                                  {stage.step}
                                </span>
                                <div className="min-w-0">
                                  <p className="text-xs sm:text-[13px] font-medium text-[#152036] dark:text-[#EDF2F7] truncate">
                                    {stage.title}
                                  </p>
                                  <p className="text-[11px] text-[#5C6B84] dark:text-[#7B8DA6] truncate">
                                    {stage.subtitle}
                                  </p>
                                </div>
                              </li>
                            ))}
                          </ol>

                          <p className="font-mono text-[11px] text-[#5C6B84] dark:text-[#7B8DA6]">
                            Click card to inspect interactive diagram
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <>
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <span className="font-mono text-xs tabular-nums text-[#9A6B16] dark:text-[#7B8DA6]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>

                          <a
                            href={project.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`${project.link.label} for ${project.title} (opens in new tab)`}
                            className="inline-flex items-center gap-1 min-h-[34px] px-2.5 -mt-1 -mr-1 rounded-md font-mono text-xs font-medium text-[#0F6E6E] dark:text-[#2DD4BF] hover:bg-[#0F6E6E]/10 dark:hover:bg-[#2DD4BF]/10 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF]"
                          >
                            <span>{project.link.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </div>

                        <h3 className="mt-2 font-display text-lg font-semibold tracking-[-0.02em] text-[#152036] dark:text-[#EDF2F7] leading-snug">
                          {project.title}
                        </h3>

                        <dl className="mt-4 space-y-2.5 text-sm leading-[1.55]">
                          <div>
                            <dt className="font-mono text-[11px] text-[#5C6B84] dark:text-[#7B8DA6]">
                              Problem
                            </dt>
                            <dd className="mt-0.5 text-[#3D4C66] dark:text-[#A3B3C9]">
                              {project.problem}
                            </dd>
                          </div>

                          <div>
                            <dt className="font-mono text-[11px] text-[#5C6B84] dark:text-[#7B8DA6]">
                              Built
                            </dt>
                            <dd className="mt-0.5 text-[#3D4C66] dark:text-[#A3B3C9]">
                              {project.built}
                            </dd>
                          </div>

                          <div>
                            <dt className="font-mono text-[11px] text-[#9A6B16] dark:text-[#FBBF24]">
                              Result
                            </dt>
                            <dd className="mt-0.5 text-[#152036] dark:text-[#EDF2F7] font-medium">
                              {project.result}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#E4DAC7] dark:border-[#1B263B] space-y-3">
                        <div
                          className="flex flex-wrap gap-1.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {project.tags.map((tag) => (
                            <TechBadge
                              key={tag}
                              name={tag}
                              size="sm"
                              active={selectedSkill === tag}
                              onClick={() => onSelectSkill(tag)}
                            />
                          ))}
                        </div>

                        <div className="flex items-center justify-end">
                          <span className="inline-flex items-center gap-1 font-mono text-xs text-[#0F6E6E] dark:text-[#2DD4BF]">
                            <span>Details</span>
                            <ArrowRight
                              className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </div>
                    </>
                  )}
                </article>
              </InteractiveCard>
            );
          })}
        </div>
      </FadeIn>
    </section>
  );
}
