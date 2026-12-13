import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  FolderOpen,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { portfolioData, type ProjectItem } from '../data/portfolio';

interface CommandItem {
  id: string;
  group: 'Sections' | 'Actions' | 'Projects';
  label: string;
  hint?: string;
  href?: string;
  external?: boolean;
  onSelect?: () => void;
  icon: 'section' | 'copy' | 'external' | 'resume' | 'theme' | 'project' | 'clear';
}

interface CommandMenuProps {
  open: boolean;
  onClose: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  selectedSkill: string | null;
  onClearSkill: () => void;
  onOpenProject: (project: ProjectItem) => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export function CommandMenu({
  open,
  onClose,
  theme,
  onToggleTheme,
  selectedSkill,
  onClearSkill,
  onOpenProject,
  onCopyEmail,
  emailCopied,
}: CommandMenuProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  const githubLink = portfolioData.contact.links.find((l) => l.label === 'GitHub');
  const linkedinLink = portfolioData.contact.links.find((l) => l.label === 'LinkedIn');

  const commands = useMemo<CommandItem[]>(() => {
    const sectionItems: CommandItem[] = [
      { id: 'nav-top', group: 'Sections', label: 'Top', hint: 'Hero & metrics', href: '#top', icon: 'section' },
      { id: 'nav-projects', group: 'Sections', label: 'Projects', hint: 'Bento showcase', href: '#projects', icon: 'section' },
      { id: 'nav-experience', group: 'Sections', label: 'Experience', hint: 'Timeline', href: '#experience', icon: 'section' },
      { id: 'nav-skills', group: 'Sections', label: 'Skills', hint: 'Interactive stack filter', href: '#skills', icon: 'section' },
      { id: 'nav-credentials', group: 'Sections', label: 'Education, Certifications & Achievements', href: '#credentials', icon: 'section' },
      { id: 'nav-contact', group: 'Sections', label: 'Contact', hint: 'Email & profiles', href: '#contact', icon: 'section' },
    ];

    const actionItems: CommandItem[] = [
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: emailCopied ? 'Email copied to clipboard' : 'Copy email',
        hint: portfolioData.contact.email,
        onSelect: () => {
          onCopyEmail();
        },
        icon: 'copy',
      },
      ...(githubLink
        ? [
            {
              id: 'action-github',
              group: 'Actions' as const,
              label: 'Open GitHub',
              hint: githubLink.displayValue,
              href: githubLink.href,
              external: true,
              icon: 'external' as const,
            },
          ]
        : []),
      ...(linkedinLink
        ? [
            {
              id: 'action-linkedin',
              group: 'Actions' as const,
              label: 'Open LinkedIn',
              hint: linkedinLink.displayValue,
              href: linkedinLink.href,
              external: true,
              icon: 'external' as const,
            },
          ]
        : []),
      {
        id: 'action-resume',
        group: 'Actions',
        label: 'Open Resume PDF',
        hint: 'PDF',
        href: portfolioData.nav.resumeHref,
        external: true,
        icon: 'resume',
      },
      {
        id: 'action-theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to Star Chart (light)' : 'Switch to Deep Space (dark)',
        onSelect: () => {
          onToggleTheme();
          onClose();
        },
        icon: 'theme',
      },
      ...(selectedSkill
        ? [
            {
              id: 'action-clear-filter',
              group: 'Actions' as const,
              label: `Clear skill filter (${selectedSkill})`,
              onSelect: () => {
                onClearSkill();
                onClose();
              },
              icon: 'clear' as const,
            },
          ]
        : []),
    ];

    const projectItems: CommandItem[] = portfolioData.projects.map((proj) => ({
      id: `proj-${proj.id}`,
      group: 'Projects',
      label: proj.title,
      hint: 'Inspect details',
      onSelect: () => {
        onClose();
        onOpenProject(proj);
      },
      icon: 'project',
    }));

    return [...sectionItems, ...actionItems, ...projectItems];
  }, [
    emailCopied,
    githubLink,
    linkedinLink,
    onClearSkill,
    onClose,
    onCopyEmail,
    onOpenProject,
    onToggleTheme,
    selectedSkill,
    theme,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q)),
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }
    if (filtered.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const targetEl = itemRefs.current[activeIndex];
      targetEl?.click();
    }
  };

  const renderIcon = (item: CommandItem) => {
    switch (item.icon) {
      case 'copy':
        return emailCopied ? (
          <Check className="w-4 h-4 text-[#0F6E6E] dark:text-[#2DD4BF]" aria-hidden="true" />
        ) : (
          <Copy className="w-4 h-4" aria-hidden="true" />
        );
      case 'external':
        return <ArrowUpRight className="w-4 h-4" aria-hidden="true" />;
      case 'resume':
        return <FileText className="w-4 h-4" aria-hidden="true" />;
      case 'theme':
        return theme === 'dark' ? (
          <Sun className="w-4 h-4" aria-hidden="true" />
        ) : (
          <Moon className="w-4 h-4" aria-hidden="true" />
        );
      case 'project':
        return <FolderOpen className="w-4 h-4" aria-hidden="true" />;
      case 'clear':
        return <X className="w-4 h-4" aria-hidden="true" />;
      default:
        return <ArrowRight className="w-4 h-4" aria-hidden="true" />;
    }
  };

  const groups: CommandItem['group'][] = ['Sections', 'Actions', 'Projects'];

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command menu"
          onKeyDown={handleKeyDown}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 dark:bg-black/75"
            aria-hidden="true"
          />

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-xl border border-[#D9CEB8] dark:border-[#1D2A42] bg-[#F4EEE1] dark:bg-[#0B101E] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[#D9CEB8] dark:border-[#1B263B] px-4 py-3.5">
              <Search
                className="w-4 h-4 text-[#5C6B84] dark:text-[#7B8DA6] shrink-0"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, copy email, or open project..."
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-[#152036] dark:text-[#EDF2F7] placeholder:text-[#7A879C] dark:placeholder:text-[#5B6E8A] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command menu"
                className="inline-flex items-center justify-center rounded border border-[#D9CEB8] dark:border-[#1E2C45] px-1.5 py-0.5 font-mono text-[11px] text-[#5C6B84] dark:text-[#8A9BB4] hover:text-[#152036] dark:hover:text-[#EDF2F7] cursor-pointer"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-[#667178] dark:text-[#849098]">
                  No matching commands.
                </p>
              ) : (
                groups.map((groupName) => {
                  const groupItems = filtered.filter((i) => i.group === groupName);
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={groupName} className="mb-2 last:mb-0">
                      <div className="px-3 py-1.5 font-mono text-[11px] text-[#667178] dark:text-[#76838C]">
                        {groupName}
                      </div>
                      <ul role="listbox" aria-label={groupName}>
                        {groupItems.map((item) => {
                          const flatIndex = filtered.indexOf(item);
                          const isActive = flatIndex === activeIndex;
                          const rowClasses = `w-full flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors duration-150 cursor-pointer ${
                            isActive
                              ? 'bg-[#0F6E6E]/12 dark:bg-[#2DD4BF]/14 text-[#111517] dark:text-[#EEF2F3]'
                              : 'text-[#394248] dark:text-[#BAC4CA] hover:bg-black/5 dark:hover:bg-white/5'
                          }`;

                          if (item.href) {
                            return (
                              <li key={item.id} role="option" aria-selected={isActive}>
                                <a
                                  ref={(el) => {
                                    itemRefs.current[flatIndex] = el;
                                  }}
                                  href={item.href}
                                  {...(item.external
                                    ? { target: '_blank', rel: 'noopener noreferrer' }
                                    : {})}
                                  onMouseEnter={() => setActiveIndex(flatIndex)}
                                  onClick={() => onClose()}
                                  className={rowClasses}
                                >
                                  <span className="flex items-center gap-2.5 min-w-0">
                                    <span className="text-[#667178] dark:text-[#7E8A92] shrink-0">
                                      {renderIcon(item)}
                                    </span>
                                    <span className="truncate font-medium">{item.label}</span>
                                  </span>
                                  {item.hint && (
                                    <span className="font-mono text-[11px] text-[#667178] dark:text-[#7E8A92] truncate max-w-[10rem] shrink-0">
                                      {item.hint}
                                    </span>
                                  )}
                                </a>
                              </li>
                            );
                          }

                          return (
                            <li key={item.id} role="option" aria-selected={isActive}>
                              <button
                                ref={(el) => {
                                  itemRefs.current[flatIndex] = el;
                                }}
                                type="button"
                                onMouseEnter={() => setActiveIndex(flatIndex)}
                                onClick={() => item.onSelect?.()}
                                className={rowClasses}
                              >
                                <span className="flex items-center gap-2.5 min-w-0">
                                  <span className="text-[#667178] dark:text-[#7E8A92] shrink-0">
                                    {renderIcon(item)}
                                  </span>
                                  <span className="truncate font-medium">{item.label}</span>
                                </span>
                                {item.hint && (
                                  <span className="font-mono text-[11px] text-[#667178] dark:text-[#7E8A92] truncate max-w-[10rem] shrink-0">
                                    {item.hint}
                                  </span>
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })
              )}
            </div>

            <div className="border-t border-[#DCE1E4] dark:border-[#22292E] px-4 py-2.5 flex items-center justify-between text-[11px] font-mono text-[#667178] dark:text-[#76838C]">
              <span>↑↓ Navigate · Enter Select</span>
              <span>⌘K / Ctrl+K</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
