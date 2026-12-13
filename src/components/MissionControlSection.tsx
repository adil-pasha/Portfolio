import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  CircleDashed,
  Copy,
  Database,
  Play,
  RotateCcw,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  PIPELINE_STAGES,
  RAW_JOB_POSTINGS,
  buildStarSchema,
  computeDashboardMetrics,
  runDataQualityTests,
  runStagingTransform,
  type PipelineStageId,
} from '../data/pipelineDemo';
import { FadeIn } from './FadeIn';

const STAGE_ORDER: PipelineStageId[] = ['raw', 'staging', 'star', 'dashboard'];

function formatInrLakhs(value: number | null): string {
  if (value === null) return 'NULL';
  return `₹${(value / 100000).toFixed(1)}L`;
}

export function MissionControlSection() {
  const prefersReducedMotion = useReducedMotion();

  const [selectedStage, setSelectedStage] = useState<PipelineStageId>('raw');
  const [completedStageIdx, setCompletedStageIdx] = useState<number>(-1);
  const [activeTransitIdx, setActiveTransitIdx] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [sqlCopied, setSqlCopied] = useState(false);

  const timersRef = useRef<number[]>([]);

  // Real client-side data transformations executed in the browser
  const stagingResult = useMemo(() => runStagingTransform(RAW_JOB_POSTINGS), []);
  const starSchema = useMemo(
    () => buildStarSchema(stagingResult.staged),
    [stagingResult.staged],
  );
  const dashboardMetrics = useMemo(
    () => computeDashboardMetrics(starSchema),
    [starSchema],
  );
  const testResults = useMemo(() => runDataQualityTests(starSchema), [starSchema]);

  const clearRunTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearRunTimers();
  }, []);

  const handleRunPipeline = () => {
    clearRunTimers();

    if (prefersReducedMotion) {
      setIsRunning(false);
      setActiveTransitIdx(null);
      setCompletedStageIdx(3);
      setSelectedStage('dashboard');
      return;
    }

    setIsRunning(true);
    setSelectedStage('raw');
    setCompletedStageIdx(0);
    setActiveTransitIdx(0); // packet moving Raw -> Staging

    // ~5 seconds total across 4 stages (0 -> 1.6s -> 3.2s -> 4.8s -> done at 5.0s)
    const t1 = window.setTimeout(() => {
      setSelectedStage('staging');
      setCompletedStageIdx(1);
      setActiveTransitIdx(1); // packet moving Staging -> Star Schema
    }, 1600);

    const t2 = window.setTimeout(() => {
      setSelectedStage('star');
      setCompletedStageIdx(2);
      setActiveTransitIdx(2); // packet moving Star Schema -> Dashboard
    }, 3200);

    const t3 = window.setTimeout(() => {
      setSelectedStage('dashboard');
      setCompletedStageIdx(3);
      setActiveTransitIdx(null);
    }, 4800);

    const t4 = window.setTimeout(() => {
      setIsRunning(false);
    }, 5000);

    timersRef.current = [t1, t2, t3, t4];
  };

  const handleReset = () => {
    clearRunTimers();
    setIsRunning(false);
    setActiveTransitIdx(null);
    setCompletedStageIdx(-1);
    setSelectedStage('raw');
  };

  const activeStageMeta =
    PIPELINE_STAGES.find((s) => s.id === selectedStage) ?? PIPELINE_STAGES[0];

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(activeStageMeta.sql);
      setSqlCopied(true);
      window.setTimeout(() => setSqlCopied(false), 1800);
    } catch {
      setSqlCopied(false);
    }
  };

  const isTestChecked = (testId: 'unique' | 'not_null' | 'relationships') => {
    if (testId === 'relationships') {
      return completedStageIdx >= 2;
    }
    return completedStageIdx >= 1;
  };

  const maxSkillCount = dashboardMetrics.topSkills[0]?.count ?? 1;
  const maxLocationCount = dashboardMetrics.hiringLocations[0]?.count ?? 1;

  return (
    <section
      id="mission-control"
      aria-labelledby="mission-control-heading"
      className="py-16 sm:py-24 border-t border-[#D9CEB8] dark:border-[#1B263B]"
    >
      <FadeIn>
        {/* Header bar */}
        <div className="mb-8 pb-4 border-b border-[#D9CEB8] dark:border-[#1B263B] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <span className="font-mono text-xs text-[#9A6B16] dark:text-[#2DD4BF]">
                Live Pipeline
              </span>
              <span aria-hidden="true" className="text-[#A89E8A] dark:text-[#445470]">
                ·
              </span>
              <span className="font-mono text-xs text-[#5C6B84] dark:text-[#8A9BB4]">
                Demo with sample data
              </span>
            </div>

            <h2
              id="mission-control-heading"
              className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.025em] text-[#152036] dark:text-[#EDF2F7] text-balance"
            >
              Mission Control: Live Pipeline
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleRunPipeline}
              disabled={isRunning}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#162847] dark:bg-[#14B8A6] text-[#FAF6EC] dark:text-[#060913] text-xs sm:text-sm font-semibold hover:bg-[#0F6E6E] dark:hover:bg-[#2DD4BF] disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF]"
            >
              <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span>{isRunning ? 'Running pipeline...' : 'Run pipeline'}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-lg border border-[#D9CEB8] dark:border-[#1D2A42] bg-[#FAF6EC]/94 dark:bg-[#0C1220]/94 text-[#3D4C66] dark:text-[#A3B3C9] text-xs sm:text-sm font-medium hover:border-[#9A7428] dark:hover:border-[#2DD4BF]/55 hover:text-[#152036] dark:hover:text-[#EDF2F7] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Main console container (mostly solid surface for readability over stars) */}
        <div className="rounded-xl border border-[#D9CEB8] dark:border-[#1D2A42] bg-[#FAF6EC]/95 dark:bg-[#0C1220]/94 p-5 sm:p-6 lg:p-7 space-y-6">
          {/* 4 connected stages: vertical on mobile, horizontal on md+ */}
          <div
            role="group"
            aria-label="Pipeline stages"
            className="flex flex-col md:flex-row md:items-stretch gap-2 md:gap-0"
          >
            {PIPELINE_STAGES.map((stage, index) => {
              const isSelected = selectedStage === stage.id;
              const isCompleted = completedStageIdx >= index;
              const isTransitingOut = activeTransitIdx === index;

              return (
                <div
                  key={stage.id}
                  className="flex flex-col md:flex-row md:items-center md:flex-1 min-w-0"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedStage(stage.id)}
                    aria-pressed={isSelected}
                    className={`w-full md:flex-1 text-left rounded-lg border p-3.5 sm:p-4 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF] ${
                      isSelected
                        ? 'border-[#0F6E6E] dark:border-[#2DD4BF] bg-[#0F6E6E]/10 dark:bg-[#2DD4BF]/12 shadow-[0_0_20px_-6px_rgba(45,212,191,0.35)]'
                        : isCompleted
                          ? 'border-[#9A7428]/55 dark:border-[#14B8A6]/45 bg-[#F4EEE1]/90 dark:bg-[#0A101E] hover:border-[#0F6E6E] dark:hover:border-[#2DD4BF]'
                          : 'border-[#D9CEB8] dark:border-[#1B263B] bg-[#F4EEE1]/65 dark:bg-[#080D1A]/85 hover:border-[#9A7428] dark:hover:border-[#2DD4BF]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isSelected
                            ? 'text-[#0F6E6E] dark:text-[#2DD4BF] font-semibold'
                            : isCompleted
                              ? 'text-[#9A6B16] dark:text-[#FBBF24]'
                              : 'text-[#5C6B84] dark:text-[#7B8DA6]'
                        }`}
                      >
                        {stage.step}
                      </span>

                      {isCompleted ? (
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0"
                          aria-label="Stage completed"
                        />
                      ) : (
                        <span className="font-mono text-[10px] text-[#7A879C] dark:text-[#5B6E8A]">
                          SQL
                        </span>
                      )}
                    </div>

                    <p className="font-display text-sm sm:text-[15px] font-semibold text-[#152036] dark:text-[#EDF2F7] leading-snug">
                      {stage.title}
                    </p>
                    <p className="mt-1 text-xs text-[#5C6B84] dark:text-[#8A9BB4] leading-snug">
                      {stage.subtitle}
                    </p>
                  </button>

                  {/* Connector track between stages */}
                  {index < STAGE_ORDER.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="relative flex items-center justify-center h-6 w-full md:h-auto md:w-9 lg:w-11 shrink-0"
                    >
                      {/* Mobile vertical connector line */}
                      <div className="md:hidden relative h-full w-[2px] bg-[#D9CEB8] dark:bg-[#1D2A42] overflow-hidden rounded-full">
                        {isCompleted && (
                          <div className="absolute inset-0 bg-[#0F6E6E]/60 dark:bg-[#2DD4BF]/60" />
                        )}
                        {isTransitingOut && !prefersReducedMotion && (
                          <>
                            <motion.span
                              initial={{ y: '-20%', opacity: 0.9 }}
                              animate={{ y: '140%', opacity: [0.4, 1, 0.4] }}
                              transition={{
                                duration: 0.75,
                                repeat: Infinity,
                                ease: 'linear',
                              }}
                              className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#B45309] dark:bg-[#FBBF24] shadow-[0_0_8px_rgba(251,191,36,0.9)]"
                            />
                            <motion.span
                              initial={{ y: '-20%', opacity: 0.9 }}
                              animate={{ y: '140%', opacity: [0.4, 1, 0.4] }}
                              transition={{
                                duration: 0.75,
                                delay: 0.36,
                                repeat: Infinity,
                                ease: 'linear',
                              }}
                              className="absolute left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#0F6E6E] dark:bg-[#2DD4BF]"
                            />
                          </>
                        )}
                      </div>

                      {/* Desktop horizontal connector line with animated packets */}
                      <div className="hidden md:block relative w-full h-[2px] bg-[#D9CEB8] dark:bg-[#1D2A42] overflow-visible">
                        {isCompleted && (
                          <div className="absolute inset-0 bg-[#0F6E6E]/60 dark:bg-[#2DD4BF]/60" />
                        )}
                        {isTransitingOut && !prefersReducedMotion && (
                          <>
                            <motion.span
                              initial={{ left: '0%', opacity: 0 }}
                              animate={{ left: '100%', opacity: [0, 1, 1, 0] }}
                              transition={{
                                duration: 0.78,
                                repeat: Infinity,
                                ease: 'linear',
                              }}
                              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#B45309] dark:bg-[#FBBF24] shadow-[0_0_10px_rgba(251,191,36,0.95)]"
                            />
                            <motion.span
                              initial={{ left: '0%', opacity: 0 }}
                              animate={{ left: '100%', opacity: [0, 1, 1, 0] }}
                              transition={{
                                duration: 0.78,
                                delay: 0.38,
                                repeat: Infinity,
                                ease: 'linear',
                              }}
                              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#0F6E6E] dark:bg-[#2DD4BF] shadow-[0_0_8px_rgba(45,212,191,0.9)]"
                            />
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Real verified data test badges */}
          <div
            aria-label="Data quality tests"
            aria-live="polite"
            className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E4DAC7] dark:border-[#1B263B]"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-[#5C6B84] dark:text-[#8A9BB4] mr-1">
                Data tests:
              </span>
              {testResults.map((test) => {
                const checked = isTestChecked(test.id);
                const passed = checked && test.passed;
                return (
                  <div
                    key={test.id}
                    title={checked ? `${test.label}: ${test.detail}` : `${test.label}: run pipeline to verify`}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs transition-colors duration-200 ${
                      passed
                        ? 'border-emerald-600/45 dark:border-emerald-400/45 bg-emerald-500/12 text-emerald-800 dark:text-emerald-300'
                        : 'border-[#D9CEB8] dark:border-[#1E2C45] bg-[#F4EEE1]/80 dark:bg-[#080D1A] text-[#5C6B84] dark:text-[#7B8DA6]'
                    }`}
                  >
                    {passed ? (
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <CircleDashed className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{test.label}</span>
                    <span className="text-[10px] opacity-80">
                      {passed ? 'PASS' : 'PENDING'}
                    </span>
                  </div>
                );
              })}
            </div>

            <span className="font-mono text-[11px] text-[#5C6B84] dark:text-[#7B8DA6]">
              {completedStageIdx >= 2
                ? testResults.map((t) => t.detail).join(' · ')
                : 'Click any stage to inspect data & SQL'}
            </span>
          </div>

          {/* Stage content + SQL snippet split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
            {/* Left: Live stage data view */}
            <div className="lg:col-span-7 min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedStage}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-lg border border-[#D9CEB8] dark:border-[#1B263B] bg-[#F4EEE1]/75 dark:bg-[#080D1A]/90 p-4 sm:p-5 h-full"
                >
                  {selectedStage === 'raw' && (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-mono text-xs font-medium text-[#152036] dark:text-[#EDF2F7]">
                          raw.job_postings (8 sample rows)
                        </h3>
                        <span className="font-mono text-[11px] text-[#9A6B16] dark:text-[#FBBF24]">
                          1 duplicate · 2 nulls · messy casing
                        </span>
                      </div>

                      <div className="overflow-x-auto -mx-1 px-1">
                        <table className="w-full text-left border-collapse font-mono text-[11px] sm:text-xs">
                          <thead>
                            <tr className="border-b border-[#D9CEB8] dark:border-[#1D2A42] text-[#5C6B84] dark:text-[#7B8DA6]">
                              <th className="py-2 pr-3 font-medium whitespace-nowrap">id</th>
                              <th className="py-2 pr-3 font-medium whitespace-nowrap">role_title</th>
                              <th className="py-2 pr-3 font-medium whitespace-nowrap">company</th>
                              <th className="py-2 pr-3 font-medium whitespace-nowrap">location</th>
                              <th className="py-2 font-medium whitespace-nowrap text-right">salary</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E4DAC7]/80 dark:divide-[#162033]">
                            {RAW_JOB_POSTINGS.map((row) => {
                              const isDup = row.rowNum === 3;
                              const hasNull = row.companyName === null || row.salaryInr === null;
                              return (
                                <tr
                                  key={row.rowNum}
                                  className={
                                    isDup || hasNull
                                      ? 'bg-amber-500/10 dark:bg-amber-400/8'
                                      : ''
                                  }
                                >
                                  <td className="py-2 pr-3 whitespace-nowrap tabular-nums text-[#152036] dark:text-[#EDF2F7]">
                                    {row.postingId}
                                    {isDup && (
                                      <span className="ml-1.5 text-[10px] text-[#9A6B16] dark:text-[#FBBF24]">
                                        dup
                                      </span>
                                    )}
                                  </td>
                                  <td className="py-2 pr-3 whitespace-nowrap text-[#3D4C66] dark:text-[#B0C0D6]">
                                    <span className="whitespace-pre">&quot;{row.roleTitle}&quot;</span>
                                  </td>
                                  <td className="py-2 pr-3 whitespace-nowrap">
                                    {row.companyName === null ? (
                                      <span className="text-rose-700 dark:text-rose-400 font-semibold">
                                        NULL
                                      </span>
                                    ) : (
                                      <span className="text-[#3D4C66] dark:text-[#B0C0D6] whitespace-pre">
                                        {row.companyName}
                                      </span>
                                    )}
                                  </td>
                                  <td className="py-2 pr-3 whitespace-nowrap text-[#3D4C66] dark:text-[#B0C0D6]">
                                    {row.location}
                                  </td>
                                  <td className="py-2 whitespace-nowrap text-right tabular-nums">
                                    {row.salaryInr === null ? (
                                      <span className="text-rose-700 dark:text-rose-400 font-semibold">
                                        NULL
                                      </span>
                                    ) : (
                                      <span className="text-[#3D4C66] dark:text-[#B0C0D6]">
                                        {formatInrLakhs(row.salaryInr)}
                                      </span>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {selectedStage === 'staging' && (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-mono text-xs font-medium text-[#152036] dark:text-[#EDF2F7]">
                          stg_job_postings ({stagingResult.staged.length} clean rows)
                        </h3>
                        <span className="font-mono text-[11px] text-emerald-800 dark:text-emerald-300">
                          -{stagingResult.duplicatesRemoved} dup · -{stagingResult.nullsFiltered} null filtered
                        </span>
                      </div>

                      <div className="overflow-x-auto -mx-1 px-1">
                        <table className="w-full text-left border-collapse font-mono text-[11px] sm:text-xs">
                          <thead>
                            <tr className="border-b border-[#D9CEB8] dark:border-[#1D2A42] text-[#5C6B84] dark:text-[#7B8DA6]">
                              <th className="py-2 pr-3 font-medium whitespace-nowrap">posting_id</th>
                              <th className="py-2 pr-3 font-medium whitespace-nowrap">role_title</th>
                              <th className="py-2 pr-3 font-medium whitespace-nowrap">company</th>
                              <th className="py-2 pr-3 font-medium whitespace-nowrap">location</th>
                              <th className="py-2 font-medium whitespace-nowrap text-right">salary</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E4DAC7]/80 dark:divide-[#162033]">
                            {stagingResult.staged.map((row) => (
                              <tr key={row.postingId}>
                                <td className="py-2 pr-3 whitespace-nowrap tabular-nums text-[#0F6E6E] dark:text-[#2DD4BF]">
                                  {row.postingId}
                                </td>
                                <td className="py-2 pr-3 whitespace-nowrap text-[#152036] dark:text-[#EDF2F7]">
                                  {row.roleTitle}
                                </td>
                                <td className="py-2 pr-3 whitespace-nowrap text-[#3D4C66] dark:text-[#B0C0D6]">
                                  {row.companyName}
                                </td>
                                <td className="py-2 pr-3 whitespace-nowrap text-[#3D4C66] dark:text-[#B0C0D6]">
                                  {row.location}
                                </td>
                                <td className="py-2 whitespace-nowrap text-right tabular-nums text-[#152036] dark:text-[#EDF2F7]">
                                  {formatInrLakhs(row.salaryInr)}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <p className="font-mono text-[11px] text-[#5C6B84] dark:text-[#8A9BB4] pt-1">
                        Trimmed whitespace, normalized title/company/city casing, dropped JOB-104 (nulls), and deduplicated JOB-101.
                      </p>
                    </div>
                  )}

                  {selectedStage === 'star' && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-mono text-xs font-medium text-[#152036] dark:text-[#EDF2F7] inline-flex items-center gap-1.5">
                          <Database className="w-3.5 h-3.5 text-[#0F6E6E] dark:text-[#2DD4BF]" aria-hidden="true" />
                          <span>Star Schema (1 fact + 2 dimensions)</span>
                        </h3>
                        <span className="font-mono text-[11px] text-[#9A6B16] dark:text-[#FBBF24]">
                          FK links verified
                        </span>
                      </div>

                      {/* Center Fact Table */}
                      <div className="rounded-lg border border-[#0F6E6E]/45 dark:border-[#2DD4BF]/40 bg-[#FAF6EC] dark:bg-[#0D1424] p-3">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="font-mono text-xs font-semibold text-[#0F6E6E] dark:text-[#2DD4BF]">
                            fact_postings ({starSchema.factPostings.length} rows)
                          </span>
                          <span className="font-mono text-[10px] text-[#5C6B84] dark:text-[#7B8DA6]">
                            PK: posting_id · FK: company_id
                          </span>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left font-mono text-[11px]">
                            <thead>
                              <tr className="border-b border-[#E4DAC7] dark:border-[#1B263B] text-[#5C6B84] dark:text-[#7B8DA6]">
                                <th className="py-1 pr-2">posting_id</th>
                                <th className="py-1 pr-2">company_id</th>
                                <th className="py-1 pr-2">location</th>
                                <th className="py-1 text-right">skills</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E4DAC7]/60 dark:divide-[#162033]">
                              {starSchema.factPostings.map((f) => (
                                <tr key={f.postingId}>
                                  <td className="py-1 pr-2 tabular-nums text-[#152036] dark:text-[#EDF2F7]">
                                    {f.postingId}
                                  </td>
                                  <td className="py-1 pr-2 tabular-nums text-[#9A6B16] dark:text-[#FBBF24]">
                                    {f.companyId}
                                  </td>
                                  <td className="py-1 pr-2 text-[#3D4C66] dark:text-[#B0C0D6]">
                                    {f.location}
                                  </td>
                                  <td className="py-1 text-right tabular-nums text-[#0F6E6E] dark:text-[#2DD4BF]">
                                    {f.skillIds.length}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Two Dimension Tables linked to fact_postings */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-lg border border-[#D9CEB8] dark:border-[#1D2A42] bg-[#FAF6EC] dark:bg-[#0D1424] p-3">
                          <p className="font-mono text-xs font-semibold text-[#152036] dark:text-[#EDF2F7] mb-2">
                            dim_companies ({starSchema.dimCompanies.length})
                          </p>
                          <ul className="space-y-1 font-mono text-[11px]">
                            {starSchema.dimCompanies.map((c) => (
                              <li key={c.companyId} className="flex items-center justify-between gap-2">
                                <span className="text-[#9A6B16] dark:text-[#FBBF24] tabular-nums">
                                  {c.companyId}
                                </span>
                                <span className="text-[#3D4C66] dark:text-[#B0C0D6] truncate">
                                  {c.companyName}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-lg border border-[#D9CEB8] dark:border-[#1D2A42] bg-[#FAF6EC] dark:bg-[#0D1424] p-3">
                          <p className="font-mono text-xs font-semibold text-[#152036] dark:text-[#EDF2F7] mb-2">
                            dim_skills ({starSchema.dimSkills.length})
                          </p>
                          <ul className="grid grid-cols-2 gap-x-2 gap-y-1 font-mono text-[11px]">
                            {starSchema.dimSkills.map((s) => (
                              <li key={s.skillId} className="flex items-center gap-1.5 min-w-0">
                                <span className="text-[#0F6E6E] dark:text-[#2DD4BF] tabular-nums shrink-0">
                                  {s.skillId.replace('SKL-', '')}
                                </span>
                                <span className="text-[#3D4C66] dark:text-[#B0C0D6] truncate">
                                  {s.skillName}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedStage === 'dashboard' && (
                    <div className="space-y-5">
                      <div className="grid grid-cols-3 gap-2.5">
                        <div className="rounded-lg border border-[#D9CEB8] dark:border-[#1D2A42] bg-[#FAF6EC] dark:bg-[#0D1424] p-3">
                          <p className="font-mono text-base sm:text-lg font-semibold tabular-nums text-[#9A6B16] dark:text-[#FBBF24]">
                            {dashboardMetrics.totalPostings}
                          </p>
                          <p className="font-mono text-[11px] text-[#5C6B84] dark:text-[#8A9BB4]">
                            Postings
                          </p>
                        </div>
                        <div className="rounded-lg border border-[#D9CEB8] dark:border-[#1D2A42] bg-[#FAF6EC] dark:bg-[#0D1424] p-3">
                          <p className="font-mono text-base sm:text-lg font-semibold tabular-nums text-[#9A6B16] dark:text-[#FBBF24]">
                            {dashboardMetrics.totalCompanies}
                          </p>
                          <p className="font-mono text-[11px] text-[#5C6B84] dark:text-[#8A9BB4]">
                            Companies
                          </p>
                        </div>
                        <div className="rounded-lg border border-[#D9CEB8] dark:border-[#1D2A42] bg-[#FAF6EC] dark:bg-[#0D1424] p-3">
                          <p className="font-mono text-base sm:text-lg font-semibold tabular-nums text-[#9A6B16] dark:text-[#FBBF24]">
                            {dashboardMetrics.totalSkills}
                          </p>
                          <p className="font-mono text-[11px] text-[#5C6B84] dark:text-[#8A9BB4]">
                            Unique skills
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {/* Top Skills bar chart */}
                        <div className="space-y-2.5">
                          <h3 className="font-mono text-xs font-medium text-[#152036] dark:text-[#EDF2F7]">
                            Top Skills
                          </h3>
                          <ul className="space-y-2">
                            {dashboardMetrics.topSkills.slice(0, 6).map((item) => {
                              const widthPct = Math.round((item.count / maxSkillCount) * 100);
                              return (
                                <li key={item.label} className="space-y-1">
                                  <div className="flex items-center justify-between font-mono text-[11px]">
                                    <span className="text-[#152036] dark:text-[#EDF2F7]">
                                      {item.label}
                                    </span>
                                    <span className="tabular-nums text-[#5C6B84] dark:text-[#8A9BB4]">
                                      {item.count}
                                    </span>
                                  </div>
                                  <div className="h-2 w-full rounded-full bg-[#E4DAC7] dark:bg-[#162033] overflow-hidden">
                                    <motion.div
                                      initial={prefersReducedMotion ? false : { width: 0 }}
                                      animate={{ width: `${widthPct}%` }}
                                      transition={{
                                        duration: prefersReducedMotion ? 0 : 0.35,
                                        ease: [0.16, 1, 0.3, 1],
                                      }}
                                      className="h-full rounded-full bg-[#0F6E6E] dark:bg-[#2DD4BF]"
                                    />
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        {/* Hiring Locations bar chart */}
                        <div className="space-y-2.5">
                          <h3 className="font-mono text-xs font-medium text-[#152036] dark:text-[#EDF2F7]">
                            Hiring Locations
                          </h3>
                          <ul className="space-y-2.5">
                            {dashboardMetrics.hiringLocations.map((item) => {
                              const widthPct = Math.round((item.count / maxLocationCount) * 100);
                              return (
                                <li key={item.label} className="space-y-1">
                                  <div className="flex items-center justify-between font-mono text-[11px]">
                                    <span className="text-[#152036] dark:text-[#EDF2F7]">
                                      {item.label}
                                    </span>
                                    <span className="tabular-nums text-[#5C6B84] dark:text-[#8A9BB4]">
                                      {item.count} ({item.percent}%)
                                    </span>
                                  </div>
                                  <div className="h-2.5 w-full rounded-full bg-[#E4DAC7] dark:bg-[#162033] overflow-hidden">
                                    <motion.div
                                      initial={prefersReducedMotion ? false : { width: 0 }}
                                      animate={{ width: `${widthPct}%` }}
                                      transition={{
                                        duration: prefersReducedMotion ? 0 : 0.35,
                                        ease: [0.16, 1, 0.3, 1],
                                      }}
                                      className="h-full rounded-full bg-[#9A6B16] dark:bg-[#FBBF24]"
                                    />
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: Stage SQL snippet */}
            <div className="lg:col-span-5 min-w-0">
              <div className="rounded-lg border border-[#D9CEB8] dark:border-[#1B263B] bg-[#F4EEE1]/85 dark:bg-[#070B16] p-4 sm:p-5 h-full flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E4DAC7] dark:border-[#162033]">
                  <span className="font-mono text-xs text-[#0F6E6E] dark:text-[#2DD4BF] truncate">
                    {activeStageMeta.sqlTitle}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopySql}
                    aria-label="Copy SQL snippet"
                    className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[#D9CEB8] dark:border-[#1E2C45] bg-[#FAF6EC] dark:bg-[#0C1220] font-mono text-[11px] text-[#42506B] dark:text-[#9AA8BE] hover:border-[#9A7428] dark:hover:border-[#2DD4BF] hover:text-[#152036] dark:hover:text-[#EDF2F7] transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF]"
                  >
                    {sqlCopied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" aria-hidden="true" />
                        <span>Copy SQL</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="overflow-x-auto font-mono text-xs leading-[1.65] text-[#152036] dark:text-[#CBD6E6] flex-1">
                  <code>{activeStageMeta.sql}</code>
                </pre>

                <p className="font-mono text-[11px] text-[#5C6B84] dark:text-[#7B8DA6] pt-2 border-t border-[#E4DAC7] dark:border-[#162033]">
                  Runs 100% locally in your browser on sample data.
                </p>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
