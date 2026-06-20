'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function CustomCursor() {
  const ring = useRef(null);
  const dot = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    gsap.set([ring.current, dot.current], { xPercent: -50, yPercent: -50 });

    const xRing = gsap.quickTo(ring.current, 'x', { duration: 0.6, ease: 'power3' });
    const yRing = gsap.quickTo(ring.current, 'y', { duration: 0.6, ease: 'power3' });
    const xDot = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' });
    const yDot = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' });

    const move = (e) => {
      xRing(e.clientX);
      yRing(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);
    };
    window.addEventListener('mousemove', move);

    const enter = () => gsap.to(ring.current, { scale: 2.2, duration: 0.3, ease: 'power3' });
    const leave = () => gsap.to(ring.current, { scale: 1, duration: 0.3, ease: 'power3' });

    const bind = () => {
      const targets = document.querySelectorAll('a, button, [data-cursor]');
      targets.forEach((t) => {
        t.addEventListener('mouseenter', enter);
        t.addEventListener('mouseleave', leave);
      });
      return targets;
    };
    let targets = bind();
    window.addEventListener('preloader:done', () => {
      targets = bind();
    });

    return () => {
      window.removeEventListener('mousemove', move);
      targets.forEach((t) => {
        t.removeEventListener('mouseenter', enter);
        t.removeEventListener('mouseleave', leave);
      });
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" />
      <div ref={dot} className="cursor-dot" />
    </>
  );
}
