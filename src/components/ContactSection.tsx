'use client';

import { useState, type FormEvent } from 'react';
import { PROFILE, SOCIAL_LINKS } from '@/data/portfolio';

export function ContactSection() {
  const [status, setStatus] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(
      'Thanks for reaching out — your note is ready to hook up to your email backend.'
    );
    e.currentTarget.reset();
  };

  return (
    <section
      id="contact"
      className="border-t border-[var(--border)] py-[76px] sm:py-28"
    >
      <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-[72px]">
        <div>
          <h2 className="mb-2.5 text-[clamp(2.1rem,3.6vw,3rem)] leading-[1.1] font-bold tracking-[-0.03em] text-ink">
            Say <span className="serif-italic text-[1.12em]">hello</span>.
          </h2>
          <p className="mb-9 max-w-[420px] text-[1.05rem] text-ink-secondary">
            {PROFILE.contactIntro}
          </p>
          <div className="flex flex-col gap-3.5 text-[0.98rem]">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noreferrer' : undefined}
                className="w-fit border-b border-transparent pb-0.5 text-ink transition-colors duration-200 hover:border-accent"
              >
                {link.displayText} &nearr;
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <label className="flex flex-col gap-2">
            <span className="text-[0.84rem] text-ink-muted">Name</span>
            <input
              type="text"
              name="name"
              placeholder="Your name"
              required
              className="w-full border-b border-[var(--border-strong)] bg-transparent py-2.5 text-[0.98rem] text-ink outline-none transition-colors duration-200 placeholder:text-[#a29e96]/45 focus:border-ink"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-[0.84rem] text-ink-muted">Email</span>
            <input
              type="email"
              name="email"
              placeholder="you@company.de"
              required
              className="w-full border-b border-[var(--border-strong)] bg-transparent py-2.5 text-[0.98rem] text-ink outline-none transition-colors duration-200 placeholder:text-[#a29e96]/45 focus:border-ink"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="text-[0.84rem] text-ink-muted">Message</span>
            <textarea
              name="message"
              rows={4}
              placeholder="Tell me about the role, lab, or idea..."
              required
              className="w-full resize-y border-b border-[var(--border-strong)] bg-transparent py-2.5 text-[0.98rem] text-ink outline-none transition-colors duration-200 placeholder:text-[#a29e96]/45 focus:border-ink"
            />
          </label>

          <button
            type="submit"
            className="inline-flex w-fit cursor-pointer items-center justify-center gap-2 rounded-full bg-ink px-[26px] py-[13px] text-[0.94rem] font-semibold text-[#111113] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
          >
            Send message
          </button>

          <p
            aria-live="polite"
            className="min-h-[1.2em] text-[0.88rem] text-sage"
          >
            {status}
          </p>
        </form>
      </div>
    </section>
  );
}
