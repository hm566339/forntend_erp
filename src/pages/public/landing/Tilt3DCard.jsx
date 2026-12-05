import React, { useRef, useState } from 'react';

/**
 * Reusable 3D Perspective Tilt Card with subtle specular border sheen.
 * Automatically degrades to flat on touch/reduced-motion devices.
 */
export default function Tilt3DCard({
  children,
  className = '',
  glowColor = 'rgba(212, 175, 55, 0.22)',
  maxTilt = 7,
}) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e) => {
    if (typeof window !== 'undefined' && (window.matchMedia?.('(pointer: coarse)').matches || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);
    setTransform(`perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015,1.015,1.015)`);
    setSpot({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
    setSpot((s) => ({ ...s, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform, transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)' }}
      className={`relative will-change-transform ${className}`}
    >
      {spot.active && (
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, ${glowColor}, transparent 65%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
