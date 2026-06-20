'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function Preloader() {
  const root = useRef(null);
  const bar = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    if (window.__lenis) window.__lenis.stop();

    const obj = { v: 0 };
    const tl = gsap.timeline();

    tl.to(obj, {
      v: 100,
      duration: 2,
      ease: 'power2.inOut',
      onUpdate: () => setCount(Math.round(obj.v)),
    });
    tl.to(bar.current, { scaleX: 1, duration: 2, ease: 'power2.inOut' }, 0);
    tl.to('.preloader-count, .preloader-label', {
      y: -40,
      opacity: 0,
      duration: 0.5,
      ease: 'power3.in',
    });
    tl.to(
      root.current,
      {
        clipPath: 'inset(0 0 100% 0)',
        duration: 1,
        ease: 'power4.inOut',
        onComplete: () => {
          document.body.style.overflow = '';
          if (window.__lenis) window.__lenis.start();
          if (root.current) root.current.style.display = 'none';
          window.dispatchEvent(new Event('preloader:done'));
        },
      },
      '+=0.15'
    );

    return () => tl.kill();
  }, []);

  return (
    <div ref={root} className="preloader">
      <div className="preloader-inner">
        <span className="preloader-count">{String(count).padStart(3, '0')}</span>
        <span className="preloader-label">Loading Experience</span>
        <div className="preloader-track">
          <div ref={bar} className="preloader-bar" />
        </div>
      </div>
    </div>
  );
}
