'use client';

import MagneticButton from './MagneticButton';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 z-[1000] flex w-full items-center justify-between px-[6vw] py-6 mix-blend-difference">
      <a href="#" className="heading text-2xl tracking-tight">
        NOVA<span className="text-accent">.</span>
      </a>
      <nav className="hidden gap-8 text-xs uppercase tracking-[0.2em] md:flex">
        <a href="#work">Work</a>
        <a href="#stats">Studio</a>
        <a href="#contact">Contact</a>
      </nav>
      <MagneticButton
        as="a"
        href="#contact"
        className="rounded-full border border-white/30 px-5 py-2 text-xs uppercase tracking-[0.2em]"
      >
        Let&apos;s talk
      </MagneticButton>
    </header>
  );
}
