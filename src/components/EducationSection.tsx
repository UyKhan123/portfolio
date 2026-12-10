import { BookOpen, GraduationCap, Sparkles } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';

interface EducationSectionProps {
  isDark: boolean;
}

export function EducationSection({ isDark }: EducationSectionProps) {
  return (
    <section
      id="education"
      className={`border-t py-16 sm:py-20 ${
        isDark ? 'border-slate-800/80' : 'border-slate-200/80'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
            05 / Academic Background
          </span>
          <h2
            className={`mt-1 font-display text-3xl font-bold tracking-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            Education
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {EDUCATION.map((edu) => (
            <div
              key={edu.id}
              className={`flex flex-col justify-between rounded-3xl border p-6 sm:p-7 ${
                isDark
                  ? 'border-slate-800 bg-slate-900/60'
                  : 'border-slate-200 bg-white shadow-sm'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium ${
                      isDark
                        ? 'bg-sky-500/15 text-sky-300'
                        : 'bg-sky-50 text-sky-700'
                    }`}
                  >
                    <GraduationCap className="h-3.5 w-3.5" />
                    {edu.period}
                  </span>

                  <span
                    className={`rounded-xl border px-3 py-1 font-mono text-xs font-bold ${
                      isDark
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                        : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {edu.scoreLabel}: {edu.scoreValue}
                  </span>
                </div>

                <h3
                  className={`mt-4 font-display text-xl font-bold ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {edu.degree}
                </h3>
                <p
                  className={`mt-1 text-sm ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {edu.institution}
                </p>

                {edu.fyp && (
                  <div
                    className={`mt-5 rounded-2xl border p-4 ${
                      isDark
                        ? 'border-slate-800 bg-slate-950/60'
                        : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                      <Sparkles className="h-3.5 w-3.5" />
                      Final Year Project
                    </div>
                    <p
                      className={`mt-1 text-sm font-medium ${
                        isDark ? 'text-slate-200' : 'text-slate-800'
                      }`}
                    >
                      {edu.fyp}
                    </p>
                  </div>
                )}
              </div>

              {edu.coursework && (
                <div className="mt-5">
                  <div
                    className={`mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    <BookOpen className="h-3.5 w-3.5 text-sky-400" />
                    Relevant Coursework
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className={`rounded-lg border px-2.5 py-1 text-xs ${
                          isDark
                            ? 'border-slate-700/80 bg-slate-800/70 text-slate-300'
                            : 'border-slate-200 bg-slate-50 text-slate-700'
                        }`}
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
