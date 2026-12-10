import { useState } from 'react';
import { Award, BadgeCheck, HeartHandshake } from 'lucide-react';
import { ACHIEVEMENTS, type AchievementItem } from '../data/portfolio';

interface AchievementsSectionProps {
  isDark: boolean;
}

const FILTERS: Array<'All' | AchievementItem['category']> = [
  'All',
  'Award',
  'Certification',
  'Activity',
];

export function AchievementsSection({ isDark }: AchievementsSectionProps) {
  const [filter, setFilter] = useState<'All' | AchievementItem['category']>('All');

  const items =
    filter === 'All'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((item) => item.category === filter);

  const getIcon = (cat: AchievementItem['category']) => {
    if (cat === 'Award') return Award;
    if (cat === 'Certification') return BadgeCheck;
    return HeartHandshake;
  };

  return (
    <section
      id="achievements"
      className={`border-t py-16 sm:py-20 ${
        isDark ? 'border-slate-800/80' : 'border-slate-200/80'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
              06 / Recognition &amp; Leadership
            </span>
            <h2
              className={`mt-1 font-display text-3xl font-bold tracking-tight ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              Achievements, Certifications &amp; Activities
            </h2>
          </div>

          <div className="no-print flex flex-wrap gap-2">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? 'border-sky-500 bg-sky-500 text-slate-950'
                      : isDark
                        ? 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-600'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {cat === 'All' ? 'All' : `${cat}s`}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = getIcon(item.category);
            return (
              <div
                key={item.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                  isDark
                    ? 'border-slate-800 bg-slate-900/60 hover:border-sky-400/35'
                    : 'border-slate-200 bg-white shadow-sm hover:border-sky-500/35'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium ${
                        item.category === 'Award'
                          ? isDark
                            ? 'bg-amber-500/15 text-amber-300'
                            : 'bg-amber-50 text-amber-700'
                          : item.category === 'Certification'
                            ? isDark
                              ? 'bg-sky-500/15 text-sky-300'
                              : 'bg-sky-50 text-sky-700'
                            : isDark
                              ? 'bg-emerald-500/15 text-emerald-300'
                              : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {item.category}
                    </span>
                    <span
                      className={`font-mono text-xs ${
                        isDark ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      {item.year}
                    </span>
                  </div>

                  <h3
                    className={`mt-3.5 font-display text-base font-bold leading-snug ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-1 text-xs font-medium ${
                      isDark ? 'text-sky-300/90' : 'text-sky-700'
                    }`}
                  >
                    {item.issuer}
                  </p>
                  {item.detail && (
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        isDark ? 'text-slate-400' : 'text-slate-600'
                      }`}
                    >
                      {item.detail}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
