'use client';

import { useEffect, useRef, useState } from 'react';
import { PROFILE, SOCIAL_LINKS } from '@/data/portfolio';
import { assetPath } from '@/lib/assets';

export function Hero() {
  const [isWaving, setIsWaving] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerWave = () => {
    setIsWaving(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setIsWaving(false), 2100);
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-0 items-center overflow-hidden pt-10 pb-[72px] sm:min-h-[calc(100vh-68px)] sm:pt-[72px] sm:pb-24"
    >
      {/* Subtle drifting ambient parallax backdrop (no card, no border, no pedestal) */}
      <div
        aria-hidden="true"
        data-parallax="-0.16"
        data-mouse="-18"
        className="pointer-events-none absolute -inset-y-20 inset-x-0 z-0 will-change-transform"
      >
        <div className="ambient-glow absolute top-[12%] right-[8%] h-[540px] w-[540px] rounded-full" />
        <svg
          className="absolute top-1/2 right-0 h-auto w-[min(760px,64vw)] -translate-y-1/2"
          viewBox="0 0 800 800"
          fill="none"
        >
          <circle
            cx="460"
            cy="400"
            r="290"
            stroke="rgba(243,241,236,0.045)"
            strokeWidth="1"
          />
          <circle
            cx="460"
            cy="400"
            r="205"
            stroke="rgba(224,69,74,0.09)"
            strokeWidth="1"
            strokeDasharray="3 9"
          />
          <path
            d="M 180 560 C 310 290, 560 220, 710 420"
            stroke="rgba(243,241,236,0.05)"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="relative z-[2] mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)] lg:gap-14">
        <div data-parallax="0.04" className="will-change-transform">
          <p className="mb-6 inline-flex items-center gap-2.5 text-[0.88rem] text-ink-secondary">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-sage shadow-[0_0_0_4px_rgba(104,185,132,0.16)]"
            />
            {PROFILE.availability}
          </p>

          <h1 className="mb-5 text-[clamp(3.2rem,6.2vw,5.1rem)] leading-[1.04] font-bold tracking-[-0.035em] text-ink">
            Hi, I’m <span className="serif-italic text-[1.12em]">Subin</span>.
          </h1>

          <p className="mb-4 text-[1.02rem] font-medium text-ink/90">
            {PROFILE.fullName} &middot; {PROFILE.programLine}
          </p>

          <p className="mb-9 max-w-[540px] text-[1.08rem] leading-[1.72] text-ink-secondary">
            {PROFILE.lead}
          </p>

          <div className="mb-[42px] flex flex-wrap items-center gap-6">
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-[26px] py-[13px] text-[0.94rem] font-semibold text-[#111113] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
            >
              See selected work &darr;
            </a>
            <a
              href="#contact"
              className="border-b border-[var(--border-strong)] pb-[3px] text-[0.94rem] font-medium text-ink transition-colors duration-200 hover:border-accent hover:text-white"
            >
              Download CV
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 text-[0.88rem] text-ink-muted">
            {SOCIAL_LINKS.map((link, index) => (
              <span key={link.label} className="inline-flex items-center gap-3.5">
                {index > 0 && <span className="opacity-40">&middot;</span>}
                <a
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noreferrer' : undefined}
                  className="transition-colors duration-200 hover:text-ink"
                >
                  {link.label}
                </a>
              </span>
            ))}
          </div>
        </div>

        {/* STANDALONE WAVING AVATAR: No box, no border, no pedestal, no HUD widgets */}
        <div
          id="avatarStage"
          data-parallax="-0.08"
          data-mouse="16"
          className="relative order-first flex items-end justify-start will-change-transform lg:order-none lg:justify-center"
        >
          <div
            id="avatarFigure"
            role="button"
            tabIndex={0}
            aria-label="Wave hello to Subin's avatar"
            title="Say hi!"
            onClick={triggerWave}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                triggerWave();
              }
            }}
            className={`avatar-figure relative aspect-[466/1026] w-[205px] cursor-pointer select-none lg:w-[clamp(210px,24vw,295px)] ${
              isWaving ? 'is-waving' : ''
            }`}
          >
            {/* Waving hand layer tucked cleanly behind the red hoodie cuff */}
            <img
              src={assetPath('/assets/avatar-hand.png')}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="avatar-hand pointer-events-none absolute inset-0 z-[1] h-full w-full object-contain"
            />
            {/* Main body + hoodie cuff layered cleanly in front */}
            <img
              src={assetPath('/assets/avatar-body.png')}
              alt="Subin Mohan Stanly Mohan waving hello"
              draggable={false}
              className="pointer-events-none absolute inset-0 z-[2] h-full w-full object-contain"
            />
            {/* Natural soft floor contact shadow directly under sneakers */}
            <div
              aria-hidden="true"
              className="avatar-shadow absolute -bottom-1.5 left-1/2 z-0 h-[22px] w-[62%] -translate-x-1/2 rounded-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
