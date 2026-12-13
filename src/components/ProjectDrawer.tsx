import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ProjectItem } from '../data/portfolio';
import { TechBadge } from './TechBadge';
import { TriAgentDiagram } from './TriAgentDiagram';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
  selectedSkill: string | null;
  onSelectSkill: (skill: string) => void;
}

export function ProjectDrawer({
  project,
  onClose,
  selectedSkill,
  onSelectSkill,
}: ProjectDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    const previousActive = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousActive?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 dark:bg-black/70"
            aria-hidden="true"
          />

          <motion.aside
            initial={prefersReducedMotion ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? undefined : { x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-[#D9CEB8] dark:border-[#1D2A42] bg-[#F4EEE1] dark:bg-[#090E1B] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#D9CEB8] dark:border-[#1B263B] px-5 py-5 sm:px-7">
              <div className="min-w-0">
                {project.context && (
                  <p className="font-mono text-xs text-[#9A6B16] dark:text-[#2DD4BF] mb-1.5">
                    {project.context}
                  </p>
                )}
                <h2
                  id="project-drawer-title"
                  className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#152036] dark:text-[#EDF2F7] leading-snug"
                >
                  {project.title}
                </h2>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D9CEB8] dark:border-[#1D2A42] bg-[#FAF6EC] dark:bg-[#0D1424] text-[#42506B] dark:text-[#9AA8BE] hover:text-[#152036] dark:hover:text-[#EDF2F7] hover:border-[#9A7428] dark:hover:border-[#2DD4BF]/55 transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7 space-y-7">
              <section className="space-y-2">
                <h3 className="font-mono text-xs text-[#5C6B84] dark:text-[#7B8DA6]">
                  Problem
                </h3>
                <p className="text-[15px] leading-relaxed text-[#3D4C66] dark:text-[#B8C6DA]">
                  {project.problem}
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-mono text-xs text-[#5C6B84] dark:text-[#7B8DA6]">
                  Approach
                </h3>
                <p className="text-[15px] leading-relaxed text-[#3D4C66] dark:text-[#B8C6DA]">
                  {project.built}
                </p>
              </section>

              <section className="rounded-xl border border-[#D9CEB8] dark:border-[#1D2A42] bg-[#FAF6EC] dark:bg-[#0C1220] p-4 sm:p-5 space-y-2">
                <h3 className="font-mono text-xs text-[#9A6B16] dark:text-[#FBBF24]">
                  Result
                </h3>
                <p className="text-[15px] font-medium leading-relaxed text-[#152036] dark:text-[#EDF2F7]">
                  {project.result}
                </p>
              </section>

              {project.architectureStages && project.architectureStages.length > 0 && (
                <section className="pt-1">
                  <TriAgentDiagram stages={project.architectureStages} />
                </section>
              )}

              <section className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-mono text-xs text-[#5C6B84] dark:text-[#7B8DA6]">
                    Stack
                  </h3>
                  <span className="font-mono text-[11px] text-[#6D7B94] dark:text-[#667894]">
                    Click to filter projects
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <TechBadge
                      key={tag}
                      name={tag}
                      active={selectedSkill === tag}
                      onClick={() => {
                        onSelectSkill(tag);
                        onClose();
                      }}
                    />
                  ))}
                </div>
              </section>
            </div>

            <div className="border-t border-[#D9CEB8] dark:border-[#1B263B] px-5 py-4 sm:px-7 bg-[#FAF6EC] dark:bg-[#0B101E] flex items-center justify-between gap-3">
              <a
                href={project.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#162847] dark:bg-[#14B8A6] text-[#FAF6EC] dark:text-[#060913] text-sm font-semibold hover:bg-[#0F6E6E] dark:hover:bg-[#2DD4BF] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF]"
              >
                <span>Open {project.link.label}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 min-h-[44px] rounded-lg border border-[#D9CEB8] dark:border-[#1D2A42] text-sm font-medium text-[#42506B] dark:text-[#9AA8BE] hover:text-[#152036] dark:hover:text-[#EDF2F7] hover:border-[#9A7428] dark:hover:border-[#2DD4BF]/55 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF]"
              >
                Close
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
