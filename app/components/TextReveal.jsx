'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function TextReveal({
  text,
  className = '',
  as = 'h2',
  stagger = 0.08,
}) {
  const ref = useRef(null);
  const Tag = as;
  const words = text.split(' ');

  useEffect(() => {
    const el = ref.current;
    const spans = el.querySelectorAll('.tr-word > span');
    const ctx = gsap.context(() => {
      gsap.from(spans, {
        yPercent: 120,
        duration: 1,
        ease: 'power4.out',
        stagger,
        scrollTrigger: { trigger: el, start: 'top 85%' },
      });
    }, el);
    return () => ctx.revert();
  }, [stagger]);

  return (
    <Tag ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i} className="tr-word">
          <span>{w}</span>
        </span>
      ))}
    </Tag>
  );
}
