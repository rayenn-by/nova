'use client';

export default function AiBackground({
  src,
  opacity = 0.5,
  blend = 'overlay',
  className = '',
}) {
  return (
    <div
      className={`ai-bg ${className}`}
      style={{
        backgroundImage: `url(${src})`,
        opacity,
        mixBlendMode: blend,
      }}
    />
  );
}
