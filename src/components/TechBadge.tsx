import type { CSSProperties } from 'react';
import type { IconType } from 'react-icons';
import { DiJava } from 'react-icons/di';
import {
  SiCss,
  SiDocker,
  SiDuckdb,
  SiExpress,
  SiFigma,
  SiGit,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiN8N,
  SiNodedotjs,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiStreamlit,
  SiSupabase,
} from 'react-icons/si';

export interface TechIconMeta {
  icon: IconType;
  brandLight: string;
  brandDark: string;
}

export const TECH_ICON_MAP: Record<string, TechIconMeta> = {
  Python: { icon: SiPython, brandLight: '#3776AB', brandDark: '#5BA3E0' },
  Java: { icon: DiJava, brandLight: '#D96B00', brandDark: '#F89820' },
  JavaScript: { icon: SiJavascript, brandLight: '#C5A600', brandDark: '#F7DF1E' },
  DuckDB: { icon: SiDuckdb, brandLight: '#B89A00', brandDark: '#FFF000' },
  PostgreSQL: { icon: SiPostgresql, brandLight: '#336791', brandDark: '#699FD6' },
  Supabase: { icon: SiSupabase, brandLight: '#1B9A69', brandDark: '#3ECF8E' },
  Pandas: { icon: SiPandas, brandLight: '#150458', brandDark: '#9D8CFF' },
  Gemini: { icon: SiGooglegemini, brandLight: '#5B46D6', brandDark: '#A08BFA' },
  Streamlit: { icon: SiStreamlit, brandLight: '#DE3B3B', brandDark: '#FF4B4B' },
  'Node.js': { icon: SiNodedotjs, brandLight: '#3C7A30', brandDark: '#5FA04E' },
  'Express.js': { icon: SiExpress, brandLight: '#111517', brandDark: '#FFFFFF' },
  HTML: { icon: SiHtml5, brandLight: '#E34F26', brandDark: '#F16529' },
  CSS: { icon: SiCss, brandLight: '#1572B6', brandDark: '#38A9DC' },
  Git: { icon: SiGit, brandLight: '#DE3F24', brandDark: '#F05032' },
  Docker: { icon: SiDocker, brandLight: '#1B7ECA', brandDark: '#2496ED' },
  'Docker Compose': { icon: SiDocker, brandLight: '#1B7ECA', brandDark: '#2496ED' },
  n8n: { icon: SiN8N, brandLight: '#D4365B', brandDark: '#EA4B71' },
  Figma: { icon: SiFigma, brandLight: '#DC4517', brandDark: '#F24E1E' },
};

export const MARQUEE_TECH_ITEMS = [
  'Python',
  'PostgreSQL',
  'DuckDB',
  'Supabase',
  'Pandas',
  'Gemini',
  'n8n',
  'Docker',
  'Streamlit',
  'Java',
  'JavaScript',
  'Node.js',
  'Express.js',
  'Git',
  'HTML',
  'CSS',
  'Figma',
] as const;

interface TechBadgeProps {
  name: string;
  active?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md';
}

export function TechBadge({
  name,
  active = false,
  onClick,
  size = 'md',
}: TechBadgeProps) {
  const meta = TECH_ICON_MAP[name];
  const Icon = meta?.icon;

  const brandStyle = meta
    ? ({
        '--brand-light': meta.brandLight,
        '--brand-dark': meta.brandDark,
      } as CSSProperties)
    : undefined;

  const sizeClasses =
    size === 'sm'
      ? 'px-2.5 py-1 text-xs gap-1.5 min-h-[30px]'
      : 'px-3 py-1.5 text-xs sm:text-[13px] gap-2 min-h-[38px]';

  const baseClasses = `skill-badge inline-flex items-center rounded-md border font-mono transition-all duration-200 whitespace-nowrap shrink-0 ${sizeClasses}`;

  const stateClasses = active
    ? 'border-[#0F6E6E] dark:border-[#2DD4BF] bg-[#0F6E6E]/12 dark:bg-[#2DD4BF]/14 text-[#0F6E6E] dark:text-[#2DD4BF] shadow-[0_0_16px_-4px_rgba(45,212,191,0.35)]'
    : 'border-[#D9CEB8] dark:border-[#1D2A42] bg-[#FAF6EC]/95 dark:bg-[#0C1220]/95 text-[#22314D] dark:text-[#CBD6E6] hover:border-[#9A7428] dark:hover:border-[#2DD4BF]/55 hover:text-[#152036] dark:hover:text-[#EDF2F7]';

  const content = (
    <>
      {Icon && (
        <Icon
          aria-hidden="true"
          className={`skill-badge-icon shrink-0 transition-colors duration-200 ${
            size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'
          } ${
            active
              ? ''
              : 'text-[#5C6B84] dark:text-[#7E90A8]'
          }`}
        />
      )}
      <span>{name}</span>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        data-active={active ? 'true' : 'false'}
        style={brandStyle}
        className={`${baseClasses} ${stateClasses} cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF]`}
      >
        {content}
      </button>
    );
  }

  return (
    <span
      data-active={active ? 'true' : 'false'}
      style={brandStyle}
      className={`${baseClasses} ${stateClasses}`}
    >
      {content}
    </span>
  );
}
