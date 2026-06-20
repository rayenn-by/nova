'use client';

export default function Marquee({ items = [], className = '' }) {
  const Group = () => (
    <div className="marquee-group" aria-hidden="true">
      {items.map((t, i) => (
        <span key={i} className="marquee-item">
          {t}
          <span className="marquee-dot">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`marquee ${className}`}>
      <Group />
      <Group />
    </div>
  );
}
