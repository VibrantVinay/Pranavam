'use client';

import { useEffect, useRef } from 'react';

export default function MuralScroll({ children, className, speed = 0.1 }: { children: React.ReactNode; className: string; speed?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = element.getBoundingClientRect();
        const centerDelta = rect.top + rect.height / 2 - window.innerHeight / 2;
        element.style.setProperty('--mural-shift', `${Math.round(centerDelta * speed)}px`);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [speed]);
  return <div ref={ref} className={`mural-scroll ${className}`}>{children}</div>;
}
