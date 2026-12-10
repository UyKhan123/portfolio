import { BrainCircuit, Eye, Globe, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ProfileAvatar } from './ProfileAvatar';

interface ResearchAboutSectionProps {
  isDark: boolean;
}

const PILLAR_ICONS = [Eye, Sparkles, BrainCircuit];

export function ResearchAboutSection({ isDark }: ResearchAboutSectionProps) {
  return (
    <section
      id="about"
      className={`border-t py-16 sm:py-20 ${
        isDark ? 'border-slate-800/80' : 'border-slate-200/80'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Author summary card with portrait */}
          <div className="lg:col-span-4">
            <div
              className={`rounded-3xl border p-6 ${
                isDark
                  ? 'border-slate-800 bg-slate-900/60'
                  : 'border-slate-200 bg-white shadow-sm'
              }`}
            >
              <div className="flex items-center gap-4">
                <ProfileAvatar variant="compact" isDark={isDark} />
                <div>
                  <h2
                    className={`font-display text-lg font-bold ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    Research Interests
                  </h2>
                  <p
                    className={`text-xs ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {PROFILE.shortLocation}
                  </p>
                </div>
              </div>

              <p
                className={`mt-5 text-sm leading-relaxed ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {PROFILE.researchSummary}
              </p>

              {/* Languages */}
              <div
                className={`mt-6 border-t pt-5 ${
                  isDark ? 'border-slate-800' : 'border-slate-200'
                }`}
              >
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-400">
                  <Globe className="h-3.5 w-3.5" />
                  Languages
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {PROFILE.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className={`rounded-xl border px-3 py-2 ${
                        isDark
                          ? 'border-slate-800 bg-slate-950/60'
                          : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      <div
                        className={`text-xs font-semibold ${
                          isDark ? 'text-slate-100' : 'text-slate-800'
                        }`}
                      >
                        {lang.name}
                      </div>
                      <div
                        className={`text-[11px] ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {lang.level}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 3 Research Pillars */}
          <div className="grid gap-5 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-1">
            {PROFILE.researchPillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.title}
                  className={`group rounded-2xl border p-6 transition-all ${
                    isDark
                      ? 'border-slate-800 bg-slate-900/50 hover:border-sky-400/40 hover:bg-slate-900/80'
                      : 'border-slate-200 bg-white hover:border-sky-500/40 hover:shadow-md'
                  }`}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                        isDark
                          ? 'border-sky-400/25 bg-sky-500/10 text-sky-300'
                          : 'border-sky-600/20 bg-sky-50 text-sky-700'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h3
                        className={`font-display text-base font-bold sm:text-lg ${
                          isDark ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        {pillar.title}
                      </h3>
                      <p
                        className={`mt-1.5 text-sm leading-relaxed ${
                          isDark ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {pillar.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {pillar.keywords.map((kw) => (
                          <span
                            key={kw}
                            className={`rounded-md px-2.5 py-1 font-mono text-[11px] ${
                              isDark
                                ? 'bg-slate-800/90 text-sky-300'
                                : 'bg-sky-50 text-sky-700'
                            }`}
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
