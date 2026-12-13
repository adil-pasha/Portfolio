import { useState, useEffect } from 'react';
import { ArrowUpRight, Command, Menu, Moon, Sun, X } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { portfolioData } from '../data/portfolio';
import { XWingSvg } from './SpaceshipSvgs';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenCommandMenu: () => void;
}

export function Navbar({ theme, onToggleTheme, onOpenCommandMenu }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrollShipJumping, setScrollShipJumping] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });
  const shipLeft = useTransform(
    prefersReducedMotion ? scrollYProgress : smoothProgress,
    [0, 1],
    ['0%', 'calc(100% - 26px)'],
  );

  const handleScrollShipJump = () => {
    if (prefersReducedMotion || scrollShipJumping) return;
    setScrollShipJumping(true);
    window.setTimeout(() => setScrollShipJumping(false), 460);
  };

  const { nav } = portfolioData;

  useEffect(() => {
    const sectionIds = nav.links.map((link) => link.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 140) {
          setActiveSection('');
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-18% 0px -60% 0px',
        threshold: [0.05, 0.25, 0.5],
      },
    );

    const handleScroll = () => {
      if (window.scrollY < 140) {
        setActiveSection('');
      }
    };

    elements.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [nav.links]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#F4EEE1]/94 dark:bg-[#070B16]/94 border-b border-[#D9CEB8] dark:border-[#1B263B] transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-[#0F6E6E] focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-none"
      >
        Skip to content
      </a>

      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6">
        <a
          href="#top"
          className="font-display text-sm sm:text-[15px] font-semibold tracking-[-0.02em] text-[#152036] dark:text-[#EDF2F7] hover:text-[#0F6E6E] dark:hover:text-[#2DD4BF] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF] rounded-xs"
        >
          {nav.brand}
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {nav.links.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1.5 text-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF] ${
                  isActive
                    ? 'text-[#0F6E6E] dark:text-[#2DD4BF] font-medium'
                    : 'text-[#42506B] dark:text-[#9AA8BE] hover:text-[#152036] dark:hover:text-[#EDF2F7]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.24, ease: [0.16, 1, 0.3, 1] }
                    }
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-[#9A7428] dark:bg-[#2DD4BF]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCommandMenu}
            aria-label="Open command menu (Ctrl+K or Cmd+K)"
            title="Command menu (Ctrl/Cmd + K)"
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-2.5 rounded-lg border border-[#D9CEB8] dark:border-[#1D2A42] bg-[#FAF6EC] dark:bg-[#0D1424] font-mono text-xs text-[#42506B] dark:text-[#9AA8BE] hover:border-[#9A7428] dark:hover:border-[#2DD4BF]/55 hover:text-[#152036] dark:hover:text-[#EDF2F7] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF]"
          >
            <Command className="w-3.5 h-3.5" aria-hidden="true" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to Star Chart light theme' : 'Switch to Deep Space dark theme'}
            aria-pressed={theme === 'dark'}
            title={theme === 'dark' ? 'Star Chart (Light)' : 'Deep Space (Dark)'}
            className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-[#D9CEB8] dark:border-[#1D2A42] bg-[#FAF6EC] dark:bg-[#0D1424] text-[#42506B] dark:text-[#9AA8BE] hover:text-[#152036] dark:hover:text-[#EDF2F7] hover:border-[#9A7428] dark:hover:border-[#2DD4BF]/55 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF] cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={nav.resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 h-9 sm:h-10 px-3 sm:px-4 rounded-lg bg-[#162847] dark:bg-[#14B8A6] text-[#FAF6EC] dark:text-[#060913] text-xs sm:text-sm font-semibold hover:bg-[#0F6E6E] dark:hover:bg-[#2DD4BF] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF]"
          >
            <span>{nav.resumeLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D9CEB8] dark:border-[#1D2A42] bg-[#FAF6EC] dark:bg-[#0D1424] text-[#42506B] dark:text-[#9AA8BE] hover:text-[#152036] dark:hover:text-[#EDF2F7] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div className="relative h-[2px] w-full overflow-visible">
        <motion.div
          aria-hidden="true"
          style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#162847] via-[#0F6E6E] to-[#B08938] dark:from-[#4338CA] dark:via-[#2DD4BF] dark:to-[#FBBF24]"
        />

        <motion.button
          type="button"
          onClick={handleScrollShipJump}
          aria-label="Scroll progress X-Wing — click to jump to hyperspace"
          title="X-Wing (click to jump)"
          style={{ left: shipLeft }}
          animate={
            scrollShipJumping
              ? { x: [0, 72], scaleX: [1, 2.2], opacity: [1, 0] }
              : { x: 0, scaleX: 1, opacity: 1 }
          }
          transition={{ duration: scrollShipJumping ? 0.36 : 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute -top-[7px] w-[28px] h-[16px] flex items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E6E] dark:focus-visible:outline-[#2DD4BF] rounded-xs"
        >
          <XWingSvg
            theme={theme}
            jumping={scrollShipJumping}
            className="w-full h-auto"
          />
        </motion.button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#D9CEB8] dark:border-[#1B263B] bg-[#F4EEE1] dark:bg-[#070B16] px-4 py-3"
        >
          <ul className="flex flex-col divide-y divide-[#D9CEB8] dark:divide-[#1B263B]">
            {nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between py-3 text-sm font-medium transition-colors duration-150 ${
                    activeSection === link.href
                      ? 'text-[#0F6E6E] dark:text-[#2DD4BF]'
                      : 'text-[#152036] dark:text-[#EDF2F7]'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCommandMenu();
                }}
                className="w-full flex items-center justify-between py-3 text-sm font-medium text-[#42506B] dark:text-[#9AA8BE] hover:text-[#0F6E6E] dark:hover:text-[#2DD4BF] cursor-pointer"
              >
                <span>Quick Command Menu</span>
                <span className="font-mono text-xs">⌘K</span>
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
