'use client';

import Marquee from '../components/Marquee';
import TextReveal from '../components/TextReveal';
import AiBackground from '../components/AiBackground';
import Reveal from '../components/Reveal';

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-[14vh]">
      <div className="border-y border-white/10 py-10">
        <Marquee
          items={[
            'Creative Direction',
            'Motion Design',
            'WebGL',
            'Branding',
            'Interaction',
            'Strategy',
          ]}
        />
      </div>

      <div className="mt-[12vh] grid grid-cols-1 items-end gap-10 px-[6vw] md:grid-cols-12">
        <div className="md:col-span-7">
          <TextReveal
            as="h2"
            className="heading text-[clamp(40px,6vw,90px)]"
            text="We are a studio obsessed with detail, motion and the feeling of the web."
          />
        </div>
        <div className="text-lg leading-relaxed text-white/60 md:col-span-4 md:col-start-9">
          <p>
            Founded on the belief that interfaces should move like film. We blend
            design, code and 3D to build experiences that win attention — and
            awards.
          </p>
        </div>
      </div>

      <div className="mt-[12vh] px-[6vw]">
        <Reveal className="relative h-[60vh] w-full overflow-hidden rounded-2xl">
          <AiBackground src="/ai/about.jpg" opacity={0.9} blend="normal" />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute bottom-8 left-8 z-[2] text-xs uppercase tracking-[0.3em] text-white/70">
            Est. 2014 — Crafting since
          </div>
        </Reveal>
      </div>
    </section>
  );
}
