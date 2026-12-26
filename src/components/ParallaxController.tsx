'use client';

import { useEffect } from 'react';

export function ParallaxController({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const captureMode = params.get('capture') === '1';

    if (captureMode) {
      document.body.classList.add('capture-mode');
    }

    const prefersReduced =
      captureMode ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      return () => {
        document.body.classList.remove('capture-mode');
      };
    }

    const parallaxEls = Array.from(
      document.querySelectorAll<HTMLElement>('[data-parallax]')
    );

    let targetMouseX = 0;
    let targetMouseY = 0;
    let curMouseX = 0;
    let curMouseY = 0;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const tick = () => {
      curMouseX += (targetMouseX - curMouseX) * 0.06;
      curMouseY += (targetMouseY - curMouseY) * 0.06;

      const vh = window.innerHeight;
      const isMobile = window.innerWidth <= 680;

      for (const el of parallaxEls) {
        const speed = parseFloat(el.dataset.parallax || '0');
        const rect = el.getBoundingClientRect();
        const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
        const scrollShift = isMobile ? 0 : centerOffset * speed;

        let mx = 0;
        let my = 0;
        if (!isMobile && el.dataset.mouse) {
          const mAmp = parseFloat(el.dataset.mouse);
          mx = curMouseX * mAmp;
          my = curMouseY * (mAmp * 0.55);
        }

        el.style.transform = `translate3d(${mx.toFixed(2)}px, ${(scrollShift + my).toFixed(2)}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.body.classList.remove('capture-mode');
    };
  }, []);

  return <>{children}</>;
}
