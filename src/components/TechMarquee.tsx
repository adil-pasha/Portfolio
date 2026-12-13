import type { CSSProperties } from 'react';
import { MARQUEE_TECH_ITEMS, TECH_ICON_MAP } from './TechBadge';

interface TechMarqueeProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string) => void;
}

export function TechMarquee({ selectedSkill, onSelectSkill }: TechMarqueeProps) {
  const renderItems = (prefix: string, ariaHidden: boolean) =>
    MARQUEE_TECH_ITEMS.map((name) => {
      const meta = TECH_ICON_MAP[name];
      if (!meta) return null;
      const Icon = meta.icon;
      const active = selectedSkill === name;

      return (
        <button
          key={`${prefix}-${name}`}
          type="button"
          tabIndex={ariaHidden ? -1 : 0}
          aria-hidden={ariaHidden || undefined}
          aria-pressed={!ariaHidden ? active : undefined}
          data-active={active ? 'true' : 'false'}
          onClick={() => onSelectSkill(name)}
          style={
            {
              '--brand-light': meta.brandLight,
              '--brand-dark': meta.brandDark,
            } as CSSProperties
          }
          className={`skill-badge inline-flex items-center gap-2 px-3.5 py-2 mx-1.5 rounded-lg border font-mono text-xs transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF] ${
            active
              ? 'border-[#0F6E6E] dark:border-[#2DD4BF] bg-[#0F6E6E]/12 dark:bg-[#2DD4BF]/14 text-[#0F6E6E] dark:text-[#2DD4BF]'
              : 'border-[#D9CEB8] dark:border-[#1D2A42] bg-[#FAF6EC]/92 dark:bg-[#0C1220]/92 text-[#3D4C66] dark:text-[#9AA8BE] hover:border-[#9A7428] dark:hover:border-[#2DD4BF]/55 hover:text-[#152036] dark:hover:text-[#EDF2F7]'
          }`}
        >
          <Icon
            aria-hidden="true"
            className="skill-badge-icon w-4 h-4 shrink-0 text-[#5C6B84] dark:text-[#7E90A8] transition-colors duration-200"
          />
          <span>{name}</span>
        </button>
      );
    });

  return (
    <div
      aria-label="Technologies marquee"
      className="marquee-wrapper relative overflow-hidden py-5 border-y border-[#D9CEB8] dark:border-[#1B263B] [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
    >
      <div className="marquee-track items-center gap-y-2">
        <div className="flex items-center shrink-0">
          {renderItems('primary', false)}
        </div>
        <div className="flex items-center shrink-0 motion-reduce:hidden">
          {renderItems('duplicate', true)}
        </div>
      </div>
    </div>
  );
}
