import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ArchitectureStage } from '../data/portfolio';
import { TechBadge } from './TechBadge';

interface TriAgentDiagramProps {
  stages: ArchitectureStage[];
}

export function TriAgentDiagram({ stages }: TriAgentDiagramProps) {
  const [activeId, setActiveId] = useState<string>(stages[0]?.id ?? '');
  const prefersReducedMotion = useReducedMotion();

  const activeStage = stages.find((s) => s.id === activeId) ?? stages[0];
  if (!activeStage) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-mono text-xs text-[#0F6E6E] dark:text-[#2DD4BF]">
          Pipeline Architecture
        </h3>
        <span className="font-mono text-[11px] text-[#667178] dark:text-[#7E8A92]">
          Select a stage
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Tri-Agent Flow V2 pipeline stages"
        aria-orientation="vertical"
        onKeyDown={(e) => {
          const currentIndex = stages.findIndex((s) => s.id === activeStage.id);
          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            e.preventDefault();
            const next = stages[(currentIndex + 1) % stages.length];
            if (next) {
              setActiveId(next.id);
              document.getElementById(`stage-tab-${next.id}`)?.focus();
            }
          } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const prev = stages[(currentIndex - 1 + stages.length) % stages.length];
            if (prev) {
              setActiveId(prev.id);
              document.getElementById(`stage-tab-${prev.id}`)?.focus();
            }
          }
        }}
        className="flex flex-col gap-1.5"
      >
        {stages.map((stage, index) => {
          const isSelected = stage.id === activeStage.id;
          return (
            <div key={stage.id} className="flex flex-col items-stretch">
              <button
                type="button"
                role="tab"
                id={`stage-tab-${stage.id}`}
                tabIndex={isSelected ? 0 : -1}
                aria-selected={isSelected}
                aria-controls={`stage-panel-${stage.id}`}
                onClick={() => setActiveId(stage.id)}
                className={`group w-full text-left rounded-lg border px-4 py-3 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF] ${
                  isSelected
                    ? 'border-[#0F6E6E] dark:border-[#2DD4BF] bg-[#0F6E6E]/10 dark:bg-[#2DD4BF]/10 shadow-[0_0_20px_-6px_rgba(45,212,191,0.35)]'
                    : 'border-[#D9CEB8] dark:border-[#1D2A42] bg-[#FAF6EC] dark:bg-[#0C1220] hover:border-[#9A7428] dark:hover:border-[#2DD4BF]/45'
                }`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <div className="flex items-baseline gap-2.5 min-w-0">
                    <span
                      className={`font-mono text-xs tabular-nums shrink-0 ${
                        isSelected
                          ? 'text-[#9A6B16] dark:text-[#FBBF24] font-medium'
                          : 'text-[#5C6B84] dark:text-[#7B8DA6]'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span
                      className={`text-sm font-medium leading-snug ${
                        isSelected
                          ? 'text-[#152036] dark:text-[#EDF2F7]'
                          : 'text-[#3D4C66] dark:text-[#B0C0D6]'
                      }`}
                    >
                      {stage.title}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-[11px] shrink-0 transition-colors duration-200 ${
                      isSelected
                        ? 'text-[#0F6E6E] dark:text-[#2DD4BF]'
                        : 'text-[#7A879C] dark:text-[#5B6E8A]'
                    }`}
                  >
                    {isSelected ? 'Active' : 'Inspect'}
                  </span>
                </div>
                <p className="mt-1 pl-6 text-xs text-[#5C6B84] dark:text-[#8A9BB4]">
                  {stage.subtitle}
                </p>
              </button>

              {index < stages.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex justify-center py-0.5 text-[#A89E8A] dark:text-[#354663]"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeStage.id}
          role="tabpanel"
          id={`stage-panel-${activeStage.id}`}
          aria-labelledby={`stage-tab-${activeStage.id}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-lg border border-[#D9CEB8] dark:border-[#1D2A42] bg-[#FAF6EC] dark:bg-[#0B101E] p-4 space-y-3"
        >
          <div className="flex items-center gap-2 font-mono text-xs text-[#9A6B16] dark:text-[#FBBF24]">
            <span className="tabular-nums">Stage {activeStage.step}</span>
            <span aria-hidden="true" className="text-[#A89E8A] dark:text-[#445470]">
              ·
            </span>
            <span className="text-[#152036] dark:text-[#EDF2F7] font-medium">
              {activeStage.title}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[#3D4C66] dark:text-[#B0C0D6]">
            {activeStage.detail}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {activeStage.tags.map((tag) => (
              <TechBadge key={tag} name={tag} size="sm" />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
