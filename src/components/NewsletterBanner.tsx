import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { DemoSubmission } from '../types/triplonia';

interface NewsletterBannerProps {
  onSaveSubscription: (submission: DemoSubmission) => void;
}

export function NewsletterBanner({ onSaveSubscription }: NewsletterBannerProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    onSaveSubscription({
      id: `news-${Date.now()}`,
      kind: 'newsletter',
      createdAt: new Date().toISOString(),
      summary: `Newsletter demo signup · ${trimmed}`,
      details: { email: trimmed },
    });
    setSubscribedEmail(trimmed);
    setEmail('');
  };

  return (
    <section id="newsletter" className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#6335F5] via-[#6F42F5] to-[#8B5CF6] px-6 py-12 sm:px-12 sm:py-16 text-white shadow-xl shadow-[#6335F5]/18">
          {/* Subtle abstract travel-route motif */}
          <svg
            aria-hidden="true"
            viewBox="0 0 900 320"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
            preserveAspectRatio="xMidYMid slice"
          >
            <path
              d="M-40 260C140 120 260 290 450 150C640 10 740 190 940 60"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeDasharray="8 10"
            />
            <path
              d="M60 310C240 220 380 40 600 180C760 280 860 150 950 130"
              stroke="#F5B84B"
              strokeWidth="1.5"
              strokeDasharray="5 12"
            />
            <circle cx="450" cy="150" r="5" fill="#F5B84B" />
            <circle cx="600" cy="180" r="4" fill="#FFFFFF" />
            <circle cx="195" cy="195" r="4" fill="#FFFFFF" />
          </svg>

          <div className="relative z-10 max-w-2xl mx-auto text-center">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Travel updates, straight to your inbox.
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/88">
              Get practical travel tips, admission insights, and opportunity updates
              from Triplonia.
            </p>

            {subscribedEmail ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-7 inline-flex flex-col sm:flex-row items-center gap-2.5 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 px-5 py-3.5 text-sm text-white"
              >
                <CheckCircle2 className="h-5 w-5 text-[#F5B84B] shrink-0" aria-hidden="true" />
                <span>
                  Demo preference saved for <strong>{subscribedEmail}</strong>. No real
                  email subscription is created without a connected backend.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-7 mx-auto max-w-lg"
              >
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <Mail
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                    />
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Enter your email address"
                      className="w-full rounded-xl bg-white pl-11 pr-4 py-3.5 text-sm text-[#10152B] placeholder:text-slate-400 shadow-sm focus:ring-2 focus:ring-[#F5B84B]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#10152B] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#1E274A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </div>
                {error ? (
                  <p
                    role="alert"
                    className="mt-2.5 text-xs font-medium text-[#FDE68A] text-left sm:text-center"
                  >
                    {error}
                  </p>
                ) : (
                  <p className="mt-3 text-xs text-white/75">
                    Demo only: Subscriptions are saved locally in your browser without
                    sending emails.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
