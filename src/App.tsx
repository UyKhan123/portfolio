import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ResearchAboutSection } from './components/ResearchAboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { EducationSection } from './components/EducationSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ReferencesAndContactSection } from './components/ReferencesAndContactSection';
import { PROFILE } from './data/portfolio';

export function App() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.remove('light');
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
  }, [isDark]);

  return (
    <div
      className={`min-h-screen bg-grid-pattern transition-colors duration-300 ${
        isDark ? 'bg-[#070b14] text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      <main>
        <HeroSection isDark={isDark} />
        <ResearchAboutSection isDark={isDark} />
        <ExperienceSection isDark={isDark} />
        <ProjectsSection isDark={isDark} />
        <SkillsSection isDark={isDark} />
        <EducationSection isDark={isDark} />
        <AchievementsSection isDark={isDark} />
        <ReferencesAndContactSection isDark={isDark} />
      </main>

      <footer
        className={`border-t py-8 ${
          isDark
            ? 'border-slate-800/80 bg-[#050810]'
            : 'border-slate-200 bg-white'
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs sm:flex-row sm:px-6">
          <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>
            &copy; {new Date().getFullYear()} {PROFILE.name}. Built for Vercel deployment.
          </p>
          <a
            href="#hero"
            className={`no-print inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-medium transition-colors ${
              isDark
                ? 'border-slate-800 text-slate-300 hover:border-sky-400/50 hover:text-sky-300'
                : 'border-slate-200 text-slate-700 hover:border-sky-500 hover:text-sky-700'
            }`}
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
