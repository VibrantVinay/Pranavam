'use client';

import { useEffect, useRef } from 'react';

/** Original mural-inspired flourishes that drift gently with page scroll. */
export default function MuralAtmosphere() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => node.style.setProperty('--page-scroll', `${window.scrollY * 0.12}px`));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); };
  }, []);
  return <div ref={ref} className="mural-atmosphere" aria-hidden="true"><span className="mural-vine mural-vine-left"/><span className="mural-vine mural-vine-right"/><span className="mural-corner mural-corner-left">❋</span><span className="mural-corner mural-corner-right">❋</span></div>;
}
