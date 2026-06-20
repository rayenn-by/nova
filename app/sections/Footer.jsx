'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AiBackground from '../components/AiBackground';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.footer-big span > span', {
        yPercent: 120,
        duration: 1.2,
        ease: 'power4.out',
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: 'top 70%' },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={root} className="relative overflow-hidden pt-[10vh]">
      <AiBackground src="/ai/footer.jpeg" opacity={0.5} />

      <div className="relative flex flex-wrap justify-between gap-8 border-b border-white/10 px-[6vw] pb-10 text-xs uppercase tracking-[0.2em] text-white/50">
        <div className="space-y-2">
          <p className="text-white">Studio</p>
          <p>Berlin · NYC · Tokyo</p>
        </div>
        <div className="space-y-2">
          <p className="text-white">Social</p>
          <p>Instagram · X · Dribbble · Behance</p>
        </div>
        <div className="space-y-2">
          <p className="text-white">Newsletter</p>
          <p>Join 12,000 designers</p>
        </div>
      </div>

      <h2 className="footer-big heading flex select-none justify-center py-[4vh] text-center text-[20vw] leading-[0.8] text-accent">
        {['N', 'O', 'V', 'A'].map((l, i) => (
          <span key={i} className="block overflow-hidden">
            <span className="block">{l}</span>
          </span>
        ))}
      </h2>

      <div className="relative flex flex-wrap justify-between gap-4 px-[6vw] pb-10 text-xs text-white/40">
        <p>© {new Date().getFullYear()} NOVA Studio. All rights reserved.</p>
        <p>Built with Next.js · GSAP · Lenis · R3F</p>
      </div>
    </footer>
  );
}
