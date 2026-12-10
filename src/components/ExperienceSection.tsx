import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';

interface ExperienceSectionProps {
  isDark: boolean;
}

export function ExperienceSection({ isDark }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className={`border-t py-16 sm:py-20 ${
        isDark ? 'border-slate-800/80' : 'border-slate-200/80'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
              02 / Industry &amp; Applied ML
            </span>
            <h2
              className={`mt-1 font-display text-3xl font-bold tracking-tight ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              Professional Experience
            </h2>
          </div>
          <p
            className={`max-w-md text-sm ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            Hands-on engineering across real-time speech inference, financial modeling, and explainable tabular ML.
          </p>
        </div>

        <div className="relative space-y-6 before:absolute before:bottom-4 before:left-5 before:top-4 before:hidden before:w-px before:bg-gradient-to-b before:from-sky-500/60 before:via-indigo-500/40 before:to-transparent md:before:block">
          {EXPERIENCES.map((exp) => (
            <article key={exp.id} className="relative md:pl-14">
              {/* Timeline node */}
              <div
                aria-hidden="true"
                className={`absolute left-2.5 top-6 hidden h-5 w-5 items-center justify-center rounded-full border-2 md:flex ${
                  isDark
                    ? 'border-sky-400 bg-[#070b14]'
                    : 'border-sky-600 bg-white'
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-sky-400" />
              </div>

              <div
                className={`rounded-3xl border p-6 sm:p-7 transition-colors ${
                  isDark
                    ? 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                    : 'border-slate-200 bg-white shadow-sm hover:border-slate-300'
                }`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3
                        className={`font-display text-xl font-bold ${
                          isDark ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        {exp.role}
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                          isDark
                            ? 'bg-sky-500/15 text-sky-300'
                            : 'bg-sky-50 text-sky-700'
                        }`}
                      >
                        {exp.durationBadge}
                      </span>
                    </div>

                    <div
                      className={`mt-1.5 flex flex-wrap items-center gap-4 text-sm ${
                        isDark ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Briefcase className="h-4 w-4 text-sky-400" />
                        {exp.company}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-slate-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`inline-flex items-center gap-1.5 self-start rounded-xl border px-3 py-1.5 font-mono text-xs ${
                      isDark
                        ? 'border-slate-700/80 bg-slate-950/60 text-slate-300'
                        : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    <Calendar className="h-3.5 w-3.5 text-sky-400" />
                    {exp.period}
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {exp.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                        isDark ? 'text-slate-300' : 'text-slate-700'
                      }`}
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] ${
                        isDark
                          ? 'border-slate-700/70 bg-slate-800/70 text-slate-300'
                          : 'border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
