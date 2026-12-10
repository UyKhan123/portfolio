import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Printer } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ProfileAvatar } from './ProfileAvatar';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'Research' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const sections = ['hero', ...NAV_LINKS.map((l) => l.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    for (const id of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`no-print sticky top-0 z-50 border-b backdrop-blur-xl transition-colors ${
        isDark
          ? 'border-slate-800/80 bg-[#070b14]/85'
          : 'border-slate-200/80 bg-white/85'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#hero"
          className="flex items-center gap-3 transition-opacity hover:opacity-90"
        >
          <ProfileAvatar variant="navbar" isDark={isDark} />
          <div>
            <span
              className={`block font-display text-sm font-bold tracking-tight ${
                isDark ? 'text-slate-100' : 'text-slate-900'
              }`}
            >
              {PROFILE.name}
            </span>
            <span
              className={`block text-[11px] ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              ML &amp; Computer Vision
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? isDark
                      ? 'bg-sky-500/15 text-sky-300'
                      : 'bg-sky-50 text-sky-700'
                    : isDark
                      ? 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className={`hidden items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors sm:inline-flex ${
              isDark
                ? 'border-slate-700 bg-slate-800/70 text-slate-200 hover:border-sky-400/50 hover:text-sky-300'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-500/50 hover:text-sky-700'
            }`}
            title="Print or save portfolio as PDF"
          >
            <Printer className="h-3.5 w-3.5" />
            Print CV
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`rounded-lg border p-2 transition-colors ${
              isDark
                ? 'border-slate-700 bg-slate-800/70 text-slate-300 hover:text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:text-slate-950'
            }`}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className={`rounded-lg border p-2 lg:hidden ${
              isDark
                ? 'border-slate-700 bg-slate-800/70 text-slate-200'
                : 'border-slate-200 bg-slate-50 text-slate-700'
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className={`border-t px-4 py-3 lg:hidden ${
            isDark
              ? 'border-slate-800 bg-[#070b14]'
              : 'border-slate-200 bg-white'
          }`}
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2 text-xs font-medium ${
                  activeId === link.id
                    ? isDark
                      ? 'bg-sky-500/15 text-sky-300'
                      : 'bg-sky-50 text-sky-700'
                    : isDark
                      ? 'text-slate-300 hover:bg-slate-800'
                      : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              window.print();
            }}
            className={`mt-3 flex w-full items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium ${
              isDark
                ? 'border-slate-700 bg-slate-800/80 text-slate-200'
                : 'border-slate-200 bg-slate-50 text-slate-700'
            }`}
          >
            <Printer className="h-3.5 w-3.5" />
            Print / Save CV as PDF
          </button>
        </div>
      )}
    </header>
  );
}
