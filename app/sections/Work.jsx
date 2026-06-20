'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AiBackground from '../components/AiBackground';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { n: '01', title: 'Aether', tag: 'WebGL / Brand', img: '/ai/work-1.jpeg' },
  { n: '02', title: 'Nocturne', tag: 'Motion / Site', img: '/ai/work-2.jpeg' },
  { n: '03', title: 'Vanta', tag: '3D / Product', img: '/ai/work-3.jpeg' },
  { n: '04', title: 'Lumen', tag: 'Interaction', img: '/ai/work-4.jpeg' },
  { n: '05', title: 'Obsidian', tag: 'Art Direction', img: '/ai/work-5.jpeg' },
];

export default function Work() {
  const section = useRef(null);
  const track = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const amount = () =>
        track.current.scrollWidth - window.innerWidth + window.innerWidth * 0.12;

      gsap.to(track.current, {
        x: () => -amount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => '+=' + amount(),
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={section} className="relative h-screen overflow-hidden">
      <div className="absolute left-[6vw] top-[12vh] z-10 mix-blend-difference">
        <p className="text-xs uppercase tracking-[0.3em] text-white/60">
          Selected Work
        </p>
        <h2 className="heading text-[clamp(40px,7vw,110px)]">Projects</h2>
      </div>

      <div
        ref={track}
        className="absolute left-0 top-0 flex h-full items-center gap-[4vw] pl-[6vw] pr-[12vw] will-change-transform"
      >
        {projects.map((p, i) => (
          <article
            key={i}
            className="group relative h-[62vh] w-[min(70vw,560px)] shrink-0 overflow-hidden rounded-2xl border border-white/10"
          >
            <AiBackground src={p.img} opacity={0.85} blend="normal" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-between p-8">
              <span className="heading text-2xl text-accent">{p.n}</span>
              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/60">
                  {p.tag}
                </p>
                <h3 className="heading text-[clamp(32px,4vw,64px)]">{p.title}</h3>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
