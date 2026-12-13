import { useCallback, useEffect, useRef, useState } from 'react';
import { portfolioData, type ProjectItem } from './data/portfolio';
import { ConstellationCanvas } from './components/ConstellationCanvas';
import { SpaceTrafficLayer } from './components/SpaceTrafficLayer';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MissionControlSection } from './components/MissionControlSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactSection } from './components/ContactSection';
import { ProjectDrawer } from './components/ProjectDrawer';
import { CommandMenu } from './components/CommandMenu';

type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  if (typeof document !== 'undefined') {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [hyperspaceSignal, setHyperspaceSignal] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [commandMenuOpen, setCommandMenuOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const themeSwitchTimerRef = useRef<number | null>(null);
  const targetThemeRef = useRef<Theme>(theme);
  targetThemeRef.current = theme;

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  useEffect(() => {
    return () => {
      if (themeSwitchTimerRef.current !== null) {
        window.clearTimeout(themeSwitchTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setActiveProject(null);
        setCommandMenuOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const toggleTheme = useCallback(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
      return;
    }

    if (themeSwitchTimerRef.current !== null) {
      window.clearTimeout(themeSwitchTimerRef.current);
    }

    const nextTheme: Theme = targetThemeRef.current === 'dark' ? 'light' : 'dark';
    targetThemeRef.current = nextTheme;
    setHyperspaceSignal((prev) => prev + 1);

    // Swap theme right at the midpoint of the 600ms hyperspace jump
    themeSwitchTimerRef.current = window.setTimeout(() => {
      setTheme(nextTheme);
      themeSwitchTimerRef.current = null;
    }, 270);
  }, []);

  const handleToggleSkill = useCallback((skill: string) => {
    setSelectedSkill((prev) => (prev === skill ? null : skill));
  }, []);

  const handleSelectMarqueeSkill = useCallback((skill: string) => {
    setSelectedSkill((prev) => {
      const next = prev === skill ? null : skill;
      if (next) {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      }
      return next;
    });
  }, []);

  const handleClearSkill = useCallback(() => {
    setSelectedSkill(null);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contact.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(false);
    }
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip text-[#152036] dark:text-[#EDF2F7] transition-colors duration-300">
      <ConstellationCanvas theme={theme} hyperspaceSignal={hyperspaceSignal} />
      <SpaceTrafficLayer theme={theme} />

      <div className="relative z-10">
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCommandMenu={() => setCommandMenuOpen(true)}
        />

        <main
          id="main-content"
          className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8"
        >
          <HeroSection
            selectedSkill={selectedSkill}
            onSelectSkill={handleSelectMarqueeSkill}
            onOpenCommandMenu={() => setCommandMenuOpen(true)}
          />
          <MissionControlSection />
          <ProjectsSection
            selectedSkill={selectedSkill}
            onSelectSkill={handleToggleSkill}
            onClearFilter={handleClearSkill}
            onOpenProject={setActiveProject}
          />
          <ExperienceSection />
          <SkillsSection
            selectedSkill={selectedSkill}
            onSelectSkill={handleToggleSkill}
            onClearFilter={handleClearSkill}
          />
          <CredentialsSection />
          <ContactSection copied={emailCopied} onCopyEmail={handleCopyEmail} />
        </main>
      </div>

      <ProjectDrawer
        project={activeProject}
        onClose={() => setActiveProject(null)}
        selectedSkill={selectedSkill}
        onSelectSkill={handleToggleSkill}
      />

      <CommandMenu
        open={commandMenuOpen}
        onClose={() => setCommandMenuOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        selectedSkill={selectedSkill}
        onClearSkill={handleClearSkill}
        onOpenProject={setActiveProject}
        onCopyEmail={handleCopyEmail}
        emailCopied={emailCopied}
      />
    </div>
  );
}
