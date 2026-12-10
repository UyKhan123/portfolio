import { ArrowRight, Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ProfileAvatar } from './ProfileAvatar';

interface HeroSectionProps {
  isDark: boolean;
}

export function HeroSection({ isDark }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="lg:col-span-7">
            <div
              className={`mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                isDark
                  ? 'border-sky-400/25 bg-sky-500/10 text-sky-300'
                  : 'border-sky-600/25 bg-sky-50 text-sky-700'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI / ML Engineering &amp; Computer Vision Research</span>
            </div>

            <h1
              className={`font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              {PROFILE.name}
            </h1>

            <p
              className={`mt-3 text-lg font-medium sm:text-xl ${
                isDark ? 'text-sky-300' : 'text-sky-700'
              }`}
            >
              {PROFILE.headline}
            </p>

            <p
              className={`mt-4 max-w-2xl text-base leading-relaxed ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {PROFILE.tagline}
            </p>

            {/* Quick contact metadata */}
            <div
              className={`mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-sky-400" />
                {PROFILE.location}
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-sky-400"
              >
                <Mail className="h-4 w-4 text-sky-400" />
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-sky-400"
              >
                <Phone className="h-4 w-4 text-sky-400" />
                {PROFILE.phone}
              </a>
            </div>

            {/* CTAs */}
            <div className="no-print mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/25 transition-all hover:bg-sky-400"
              >
                Explore AI Projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-colors ${
                  isDark
                    ? 'border-slate-700 bg-slate-900/70 text-slate-100 hover:border-sky-400/50 hover:text-sky-300'
                    : 'border-slate-300 bg-white text-slate-800 hover:border-sky-500 hover:text-sky-700'
                }`}
              >
                Get in Touch
              </a>
            </div>

            {/* Stats row */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className={`rounded-2xl border p-3.5 backdrop-blur-sm ${
                    isDark
                      ? 'border-slate-800 bg-slate-900/60'
                      : 'border-slate-200 bg-white/80 shadow-sm'
                  }`}
                >
                  <div
                    className={`font-display text-lg font-bold ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {stat.value}
                  </div>
                  <div
                    className={`mt-0.5 text-xs font-medium ${
                      isDark ? 'text-sky-300' : 'text-sky-700'
                    }`}
                  >
                    {stat.label}
                  </div>
                  <div
                    className={`mt-0.5 text-[11px] ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {stat.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Portrait */}
          <div className="lg:col-span-5">
            <ProfileAvatar variant="hero" isDark={isDark} />
          </div>
        </div>
      </div>
    </section>
  );
}
