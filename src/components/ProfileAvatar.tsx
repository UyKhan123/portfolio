import { useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface ProfileAvatarProps {
  variant?: 'hero' | 'navbar' | 'card' | 'compact';
  isDark?: boolean;
  className?: string;
}

export function ProfileAvatar({
  variant = 'hero',
  isDark = true,
  className = '',
}: ProfileAvatarProps) {
  const [imgError, setImgError] = useState(false);

  if (variant === 'navbar') {
    return (
      <div
        className={`relative h-9 w-9 shrink-0 overflow-hidden rounded-full border ${
          isDark
            ? 'border-sky-400/40 bg-slate-800 text-sky-300'
            : 'border-sky-600/30 bg-sky-50 text-sky-700'
        } flex items-center justify-center font-display text-xs font-bold shadow-sm ${className}`}
      >
        {!imgError ? (
          <img
            src={PROFILE.photoPath}
            alt={PROFILE.name}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <span>{PROFILE.initials}</span>
        )}
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div
        className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border ${
          isDark
            ? 'border-sky-400/30 bg-slate-800/90 text-sky-300'
            : 'border-sky-600/25 bg-sky-50 text-sky-700'
        } flex items-center justify-center font-display text-lg font-bold shadow-md ${className}`}
      >
        {!imgError ? (
          <img
            src={PROFILE.photoPath}
            alt={PROFILE.name}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <span>{PROFILE.initials}</span>
        )}
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border ${
          isDark
            ? 'border-slate-700/80 bg-slate-900/90'
            : 'border-slate-200 bg-white'
        } p-2 shadow-lg ${className}`}
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-gradient-to-br from-sky-500/15 via-indigo-500/10 to-slate-900/20">
          {!imgError ? (
            <img
              src={PROFILE.photoPath}
              alt={`${PROFILE.name} portrait`}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
              <div
                className={`mb-3 flex h-20 w-20 items-center justify-center rounded-2xl border font-display text-2xl font-bold ${
                  isDark
                    ? 'border-sky-400/30 bg-sky-500/10 text-sky-300'
                    : 'border-sky-600/25 bg-sky-50 text-sky-700'
                }`}
              >
                {PROFILE.initials}
              </div>
              <p
                className={`text-xs font-medium ${
                  isDark ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                {PROFILE.name}
              </p>
              <p
                className={`mt-1 text-[11px] ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                ML &amp; Computer Vision
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Hero portrait with subtle computer-vision bounding frame aesthetic
  return (
    <div className={`relative mx-auto w-full max-w-[300px] ${className}`}>
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-sky-500/25 via-indigo-500/20 to-emerald-400/20 blur-2xl"
      />
      <div
        className={`relative overflow-hidden rounded-3xl border p-3 backdrop-blur-md transition-colors ${
          isDark
            ? 'border-slate-700/80 bg-slate-900/80 shadow-2xl shadow-sky-950/50'
            : 'border-slate-200 bg-white/90 shadow-xl shadow-slate-200/80'
        }`}
      >
        {/* Subtle CV landmark corner brackets */}
        <span className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 rounded-tl-md border-l-2 border-t-2 border-sky-400/70" />
        <span className="pointer-events-none absolute right-2.5 top-2.5 h-4 w-4 rounded-tr-md border-r-2 border-t-2 border-sky-400/70" />
        <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-4 w-4 rounded-bl-md border-b-2 border-l-2 border-indigo-400/70" />
        <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-4 w-4 rounded-br-md border-b-2 border-r-2 border-indigo-400/70" />

        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-slate-800 to-slate-950">
          {!imgError ? (
            <img
              src={PROFILE.photoPath}
              alt={`${PROFILE.name} — Computer Science & ML Researcher`}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
            />
          ) : (
            <div
              className={`flex h-full w-full flex-col items-center justify-center px-6 text-center ${
                isDark
                  ? 'bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950'
                  : 'bg-gradient-to-br from-sky-50 via-white to-indigo-50'
              }`}
            >
              <div
                className={`mb-4 flex h-24 w-24 items-center justify-center rounded-3xl border-2 font-display text-3xl font-bold tracking-tight ${
                  isDark
                    ? 'border-sky-400/40 bg-sky-500/15 text-sky-300 shadow-inner'
                    : 'border-sky-600/30 bg-sky-100 text-sky-700'
                }`}
              >
                {PROFILE.initials}
              </div>
              <p
                className={`font-display text-base font-semibold ${
                  isDark ? 'text-slate-100' : 'text-slate-900'
                }`}
              >
                {PROFILE.name}
              </p>
              <p
                className={`mt-1 text-xs ${
                  isDark ? 'text-sky-300/90' : 'text-sky-700'
                }`}
              >
                ML &amp; Computer Vision
              </p>
              <p
                className={`mt-3 rounded-lg border px-2.5 py-1 font-mono text-[10px] ${
                  isDark
                    ? 'border-slate-700 bg-slate-800/80 text-slate-400'
                    : 'border-slate-200 bg-white text-slate-500'
                }`}
              >
                public/images/profile.jpg
              </p>
            </div>
          )}
        </div>

        {/* Caption bar */}
        <div
          className={`mt-3 flex items-center justify-between rounded-xl px-3 py-2 text-xs ${
            isDark ? 'bg-slate-800/70 text-slate-300' : 'bg-slate-100 text-slate-700'
          }`}
        >
          <span className="flex items-center gap-2 font-medium">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            COMSATS BS CS &apos;26
          </span>
          <span className="font-mono text-[11px] text-sky-400">CGPA 3.65</span>
        </div>
      </div>
    </div>
  );
}
