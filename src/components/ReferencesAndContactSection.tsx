import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE, REFERENCES } from '../data/portfolio';
import { ProfileAvatar } from './ProfileAvatar';

interface ReferencesAndContactSectionProps {
  isDark: boolean;
}

export function ReferencesAndContactSection({
  isDark,
}: ReferencesAndContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleCompose = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`
    );
    const mailBody = encodeURIComponent(
      `${message.trim()}\n\n— ${senderName.trim() || 'Portfolio Visitor'}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <>
      {/* References */}
      <section
        id="references"
        className={`border-t py-16 sm:py-20 ${
          isDark ? 'border-slate-800/80' : 'border-slate-200/80'
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
              07 / Academic Endorsements
            </span>
            <h2
              className={`mt-1 font-display text-3xl font-bold tracking-tight ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              References
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {REFERENCES.map((ref) => (
              <div
                key={ref.id}
                className={`rounded-3xl border p-6 ${
                  isDark
                    ? 'border-slate-800 bg-slate-900/60'
                    : 'border-slate-200 bg-white shadow-sm'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3
                      className={`font-display text-lg font-bold ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {ref.name}
                    </h3>
                    <p
                      className={`mt-0.5 text-xs font-semibold ${
                        isDark ? 'text-sky-300' : 'text-sky-700'
                      }`}
                    >
                      {ref.role}
                    </p>
                  </div>
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                      isDark
                        ? 'border-slate-700 bg-slate-800 text-sky-300'
                        : 'border-slate-200 bg-slate-50 text-sky-700'
                    }`}
                  >
                    <GraduationCap className="h-4 w-4" />
                  </div>
                </div>

                <p
                  className={`mt-3 text-sm ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {ref.institution}
                </p>

                <a
                  href={`mailto:${ref.email}`}
                  className={`mt-4 inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 font-mono text-xs transition-colors ${
                    isDark
                      ? 'border-slate-700/80 bg-slate-950/60 text-slate-200 hover:border-sky-400/50 hover:text-sky-300'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-500/50 hover:text-sky-700'
                  }`}
                >
                  <Mail className="h-3.5 w-3.5 text-sky-400" />
                  {ref.email}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className={`border-t py-16 sm:py-20 ${
          isDark ? 'border-slate-800/80' : 'border-slate-200/80'
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Contact info + portrait */}
            <div className="lg:col-span-5">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
                08 / Connect
              </span>
              <h2
                className={`mt-1 font-display text-3xl font-bold tracking-tight ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                Get in Touch
              </h2>
              <p
                className={`mt-3 text-sm leading-relaxed ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                Open to machine learning internships, research collaborations in computer vision and LLMs/RAG, and software engineering opportunities.
              </p>

              <div className="mt-6 flex items-center gap-4">
                <ProfileAvatar variant="compact" isDark={isDark} />
                <div>
                  <div
                    className={`font-display text-base font-bold ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {PROFILE.name}
                  </div>
                  <div
                    className={`text-xs ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    BS CS Student • COMSATS Abbottabad
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div
                  className={`flex items-center justify-between rounded-2xl border p-3.5 ${
                    isDark
                      ? 'border-slate-800 bg-slate-900/60'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-3 text-sm font-medium hover:text-sky-400"
                  >
                    <Mail className="h-4 w-4 text-sky-400" />
                    <span>{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className={`rounded-lg p-1.5 transition-colors ${
                      isDark
                        ? 'text-slate-400 hover:bg-slate-800 hover:text-white'
                        : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div
                  className={`flex items-center justify-between rounded-2xl border p-3.5 ${
                    isDark
                      ? 'border-slate-800 bg-slate-900/60'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <a
                    href={PROFILE.phoneHref}
                    className="flex items-center gap-3 text-sm font-medium hover:text-sky-400"
                  >
                    <Phone className="h-4 w-4 text-sky-400" />
                    <span>{PROFILE.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    aria-label="Copy phone number"
                    className={`rounded-lg p-1.5 transition-colors ${
                      isDark
                        ? 'text-slate-400 hover:bg-slate-800 hover:text-white'
                        : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div
                  className={`flex items-center gap-3 rounded-2xl border p-3.5 text-sm ${
                    isDark
                      ? 'border-slate-800 bg-slate-900/60 text-slate-300'
                      : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  <MapPin className="h-4 w-4 shrink-0 text-sky-400" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>

            {/* Direct message composer (mailto) */}
            <div className="no-print lg:col-span-7">
              <form
                onSubmit={handleCompose}
                className={`rounded-3xl border p-6 sm:p-8 ${
                  isDark
                    ? 'border-slate-800 bg-slate-900/60'
                    : 'border-slate-200 bg-white shadow-sm'
                }`}
              >
                <h3
                  className={`font-display text-lg font-bold ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  Send a Message
                </h3>
                <p
                  className={`mt-1 text-xs ${
                    isDark ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  Opens your default email client pre-addressed to {PROFILE.email}.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className={`mb-1.5 block text-xs font-medium ${
                        isDark ? 'text-slate-300' : 'text-slate-700'
                      }`}
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Dr. / Recruiter Name"
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors ${
                        isDark
                          ? 'border-slate-700 bg-slate-950/70 text-white placeholder:text-slate-500 focus:border-sky-400'
                          : 'border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-sky-500'
                      }`}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className={`mb-1.5 block text-xs font-medium ${
                        isDark ? 'text-slate-300' : 'text-slate-700'
                      }`}
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="ML Research / Internship Opportunity"
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors ${
                        isDark
                          ? 'border-slate-700 bg-slate-950/70 text-white placeholder:text-slate-500 focus:border-sky-400'
                          : 'border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-sky-500'
                      }`}
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className={`mb-1.5 block text-xs font-medium ${
                      isDark ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here..."
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors ${
                      isDark
                        ? 'border-slate-700 bg-slate-950/70 text-white placeholder:text-slate-500 focus:border-sky-400'
                        : 'border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-sky-500'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-md shadow-sky-500/20 transition-colors hover:bg-sky-400"
                >
                  <Send className="h-4 w-4" />
                  Compose Email
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
