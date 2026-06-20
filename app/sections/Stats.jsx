'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AiBackground from '../components/AiBackground';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 240, suffix: '+', label: 'Projects delivered' },
  { value: 38, suffix: '', label: 'Awards won' },
  { value: 19, suffix: '', label: 'Countries reached' },
  { value: 100, suffix: '%', label: 'Crafted in-house' },
];

function Counter({ value, suffix }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const obj = { v: 0 };
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () =>
          gsap.to(obj, {
            v: value,
            duration: 2,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = Math.round(obj.v) + suffix;
            },
          }),
      });
    });
    return () => ctx.revert();
  }, [value, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function Stats() {
  return (
    <section id="stats" className="relative overflow-hidden py-[18vh]">
      <AiBackground src="/ai/stats.jpeg" opacity={0.4} />
      <div className="absolute inset-0 bg-[#0a0a0a]/40" />
      <div className="relative grid grid-cols-2 gap-x-8 gap-y-16 px-[6vw] md:grid-cols-4">
        {stats.map((s, i) => (
          <div key={i} className="text-center md:text-left">
            <div className="heading text-[clamp(56px,9vw,140px)] leading-none text-accent">
              <Counter value={s.value} suffix={s.suffix} />
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.2em] text-white/60">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
