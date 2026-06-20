'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import MagneticButton from '../components/MagneticButton';
import AiBackground from '../components/AiBackground';

const Scene = dynamic(() => import('../components/Scene'), { ssr: false });

export default function Hero() {
  const root = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-line', {
        yPercent: 120,
        duration: 1.2,
        ease: 'power4.out',
        stagger: 0.12,
        delay: 0.2,
      });
      gsap.from('.hero-fade', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.1,
        delay: 1,
      });
      gsap.to('.hero-scroll', {
        y: 10,
        repeat: -1,
        yoyo: true,
        duration: 1.2,
        ease: 'sine.inOut',
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden px-[6vw]"
    >
      <AiBackground src="/ai/hero.jpg" opacity={0.55} />
      <div className="absolute inset-0 z-0">
        <Scene />
      </div>
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a]" />

      <div className="relative z-[2]">
        <p className="hero-fade mb-8 text-xs uppercase tracking-[0.4em] text-accent">
          Digital Experience Studio
        </p>
        <h1 className="heading text-[clamp(56px,11vw,180px)]">
          <span className="block overflow-hidden">
            <span className="hero-line block">We craft</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line block">
              the <span className="text-accent">future</span>
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line block">of motion</span>
          </span>
        </h1>

        <div className="mt-12 flex flex-wrap items-center gap-8">
          <MagneticButton
            as="a"
            href="#work"
            className="hero-fade inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 text-sm font-medium uppercase tracking-[0.2em] text-black"
          >
            View our work
          </MagneticButton>
          <p className="hero-fade max-w-xs text-sm text-white/60">
            Award-winning interactive design, engineered with obsessive detail.
          </p>
        </div>
      </div>

      <div className="hero-scroll absolute bottom-8 left-1/2 z-[2] -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-white/50">
        Scroll
      </div>
    </section>
  );
}
