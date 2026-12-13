interface SectionHeaderProps {
  index: string;
  title: string;
  id: string;
}

export function SectionHeader({ index, title, id }: SectionHeaderProps) {
  return (
    <div className="mb-8 sm:mb-10 pb-4 border-b border-[#D9CEB8] dark:border-[#1B263B] flex items-baseline gap-3">
      <span
        aria-hidden="true"
        className="font-mono text-xs tabular-nums text-[#9A6B16] dark:text-[#2DD4BF] select-none shrink-0"
      >
        {index}
      </span>
      <h2
        id={id}
        className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.025em] text-[#152036] dark:text-[#EDF2F7] text-balance"
      >
        {title}
      </h2>
    </div>
  );
}
