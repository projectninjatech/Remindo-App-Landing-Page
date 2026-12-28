'use client';

import { useEffect } from 'react';

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const ease = (v: number) => v * v * (3 - 2 * v);

/**
 * Movement on the home page:
 *   the iPhone Duo opens with the scroll (--fold: 1 folded, 0 open)
 *   [data-in] parts play their entrance once, when they come into view
 *   Remi looks at the mouse (--ex, --ey)
 * Nothing runs when the visitor asks for reduced motion.
 */
export function Motion() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const duo = document.querySelector<HTMLElement>('.duo-scene');
    const remis = [...document.querySelectorAll<SVGElement>('.remi')];
    let mouse: { x: number; y: number } | null = null;
    let fold = NaN;
    let frame = 0;

    const tick = () => {
      frame = 0;
      const h = window.innerHeight;
      const box = duo?.getBoundingClientRect();
      const faces = mouse ? remis.map(r => r.getBoundingClientRect()) : [];

      if (duo && box && box.bottom > -h && box.top < h * 2) {
        const goal = 1 - ease(clamp((-box.top / Math.max(1, box.height - h) - 0.1) / 0.55, 0, 1));
        const next = Number.isNaN(fold) || Math.abs(goal - fold) < 0.0008 ? goal : fold + (goal - fold) * 0.16;
        if (next !== fold) duo.style.setProperty('--fold', next.toFixed(4));
        fold = next;
        if (next !== goal) ask();
      }
      faces.forEach((face, i) => {
        if (!mouse || face.bottom < 0 || face.top > h) return;
        const dx = mouse.x - (face.left + face.width / 2);
        const dy = mouse.y - (face.top + face.height / 2);
        const far = Math.max(160, Math.hypot(dx, dy));
        remis[i].style.setProperty('--ex', `${((dx / far) * 3.4).toFixed(2)}px`);
        remis[i].style.setProperty('--ey', `${((dy / far) * 3).toFixed(2)}px`);
      });
    };
    const ask = () => {
      frame ||= requestAnimationFrame(tick);
    };
    const point = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mouse = { x: e.clientX, y: e.clientY };
      ask();
    };

    const seen = new IntersectionObserver(
      list => list.forEach(e => {
        if (!e.isIntersecting) return;
        (e.target as HTMLElement).dataset.in = 'go';
        seen.unobserve(e.target);
      }),
      { rootMargin: '0px 0px -16% 0px' },
    );
    document.querySelectorAll<HTMLElement>('[data-in]').forEach(el => {
      // parts already on the screen stay as they are, so nothing blinks while the page loads
      if (el.getBoundingClientRect().top < window.innerHeight * 0.84) return;
      el.dataset.in = 'wait';
      seen.observe(el);
    });

    ask();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    window.addEventListener('pointermove', point, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
      window.removeEventListener('pointermove', point);
    };
  }, []);

  return null;
}
