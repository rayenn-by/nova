'use client';

import TextReveal from '../components/TextReveal';
import MagneticButton from '../components/MagneticButton';

export default function Contact() {
  return (
    <section id="contact" className="relative px-[6vw] py-[16vh]">
      <p className="mb-8 text-xs uppercase tracking-[0.3em] text-accent">Contact</p>
      <TextReveal
        as="h2"
        className="heading max-w-5xl text-[clamp(44px,8vw,120px)]"
        text="Let's build something unforgettable."
      />
      <div className="mt-16 flex flex-wrap items-center gap-10">
        <MagneticButton
          as="a"
          href="mailto:hello@nova.studio"
          className="inline-flex items-center gap-3 rounded-full bg-accent px-10 py-5 text-sm font-medium uppercase tracking-[0.2em] text-black"
        >
          hello@nova.studio
        </MagneticButton>
        <div className="text-sm text-white/50">
          <p>New business</p>
          <p className="text-white">+1 (555) 012-3456</p>
        </div>
      </div>
    </section>
  );
}
