import { useState } from 'react';
import { ArrowRight, Layers, UserCheck, Workflow } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

interface ProjectsSectionProps {
  isDark: boolean;
}

const CATEGORIES: Array<'All' | ProjectItem['category']> = [
  'All',
  'Computer Vision & AI',
  'LLMs & RAG',
  'Mobile Development',
];

export function ProjectsSection({ isDark }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | ProjectItem['category']
  >('All');

  const filtered =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className={`border-t py-16 sm:py-20 ${
        isDark ? 'border-slate-800/80' : 'border-slate-200/80'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
              03 / Research &amp; Systems
            </span>
            <h2
              className={`mt-1 font-display text-3xl font-bold tracking-tight ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              Research &amp; AI Projects
            </h2>
          </div>

          {/* Filter pills */}
          <div className="no-print flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? 'border-sky-500 bg-sky-500 text-slate-950 shadow-sm'
                      : isDark
                        ? 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-600'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6">
          {filtered.map((project) => (
            <article
              key={project.id}
              className={`rounded-3xl border p-6 sm:p-8 transition-all ${
                project.featured
                  ? isDark
                    ? 'border-sky-500/30 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-sky-950/20'
                    : 'border-sky-200 bg-gradient-to-br from-white via-white to-sky-50/50 shadow-sm'
                  : isDark
                    ? 'border-slate-800 bg-slate-900/60'
                    : 'border-slate-200 bg-white shadow-sm'
              }`}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium ${
                        isDark
                          ? 'bg-indigo-500/15 text-indigo-300'
                          : 'bg-indigo-50 text-indigo-700'
                      }`}
                    >
                      <Layers className="h-3 w-3" />
                      {project.category}
                    </span>
                    {project.featured && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                          isDark
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        Featured
                      </span>
                    )}
                  </div>

                  <h3
                    className={`mt-3 font-display text-xl font-bold sm:text-2xl ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {project.title}
                  </h3>
                  <p
                    className={`mt-0.5 text-sm font-medium ${
                      isDark ? 'text-sky-300' : 'text-sky-700'
                    }`}
                  >
                    {project.subtitle}
                  </p>
                </div>

                <span
                  className={`self-start rounded-xl border px-3 py-1.5 font-mono text-xs ${
                    isDark
                      ? 'border-slate-700 bg-slate-950/60 text-slate-300'
                      : 'border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  {project.period}
                </span>
              </div>

              {project.supervisor && (
                <div
                  className={`mt-4 inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs ${
                    isDark
                      ? 'border-slate-800 bg-slate-950/60 text-slate-300'
                      : 'border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  <UserCheck className="h-4 w-4 shrink-0 text-sky-400" />
                  <span>
                    <strong className={isDark ? 'text-white' : 'text-slate-900'}>
                      Supervisor:
                    </strong>{' '}
                    {project.supervisor}
                  </span>
                </div>
              )}

              <p
                className={`mt-4 text-sm leading-relaxed ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {project.summary}
              </p>

              {/* Architecture Pipeline Flow */}
              {project.pipelineSteps && (
                <div
                  className={`mt-5 rounded-2xl border p-4 ${
                    isDark
                      ? 'border-slate-800 bg-slate-950/60'
                      : 'border-slate-200 bg-slate-50/80'
                  }`}
                >
                  <div className="mb-3 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                    <Workflow className="h-3.5 w-3.5" />
                    System Architecture Pipeline
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {project.pipelineSteps.map((step, idx) => (
                      <div key={step} className="flex items-center gap-2">
                        <span
                          className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                            isDark
                              ? 'border-slate-700 bg-slate-900 text-slate-200'
                              : 'border-slate-200 bg-white text-slate-800 shadow-2xs'
                          }`}
                        >
                          {step}
                        </span>
                        {idx < project.pipelineSteps!.length - 1 && (
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <ul className="mt-5 space-y-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                      isDark ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] ${
                      isDark
                        ? 'border-slate-700/70 bg-slate-800/70 text-sky-200'
                        : 'border-slate-200 bg-slate-50 text-sky-800'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
