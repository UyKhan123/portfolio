import { Code2, Cpu, Layers3, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';

interface SkillsSectionProps {
  isDark: boolean;
}

const GROUP_ICONS = [Code2, Cpu, Layers3, Wrench];

export function SkillsSection({ isDark }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className={`border-t py-16 sm:py-20 ${
        isDark ? 'border-slate-800/80' : 'border-slate-200/80'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
            04 / Capabilities
          </span>
          <h2
            className={`mt-1 font-display text-3xl font-bold tracking-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            Technical Skills
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[idx % GROUP_ICONS.length];
            return (
              <div
                key={group.id}
                className={`rounded-3xl border p-6 transition-colors ${
                  isDark
                    ? 'border-slate-800 bg-slate-900/60 hover:border-sky-400/35'
                    : 'border-slate-200 bg-white shadow-sm hover:border-sky-500/35'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                      isDark
                        ? 'border-sky-400/25 bg-sky-500/10 text-sky-300'
                        : 'border-sky-600/20 bg-sky-50 text-sky-700'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3
                      className={`font-display text-lg font-bold ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {group.title}
                    </h3>
                    <p
                      className={`mt-0.5 text-xs ${
                        isDark ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      {group.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                        isDark
                          ? 'border-slate-700/80 bg-slate-950/60 text-slate-200 hover:border-sky-400/50 hover:text-sky-300'
                          : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-500/50 hover:text-sky-700'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
