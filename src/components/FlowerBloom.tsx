import React from 'react';

/* ─── FlowerBloom: CSS-based animated flower ─── */

interface FlowerBloomProps {
  petalCount?: number;
  size?: number;
  color: string;
  accentColor: string;
  blooming: boolean;
  delay?: number;
}

const FlowerBloom: React.FC<FlowerBloomProps> = ({
  petalCount = 8,
  size = 200,
  color,
  accentColor,
  blooming,
  delay = 0,
}) => {
  const petals = Array.from({ length: petalCount }, (_, i) => {
    const angle = (360 / petalCount) * i;
    return (
      <div
        key={i}
        className="flower-petal"
        style={{
          '--petal-angle': `${angle}deg`,
          '--petal-delay': `${delay + i * 0.12}s`,
          background: `linear-gradient(135deg, ${color}, ${accentColor})`,
          width: `${size * 0.22}px`,
          height: `${size * 0.42}px`,
          borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
          position: 'absolute',
          bottom: '50%',
          left: '50%',
          marginLeft: `${-(size * 0.22) / 2}px`,
          transformOrigin: 'center bottom',
          opacity: blooming ? 1 : 0,
          transform: blooming
            ? `rotate(${angle}deg) scaleY(1)`
            : `rotate(${angle}deg) scaleY(0)`,
          animation: blooming 
            ? `bloomOpen 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${delay + i * 0.12}s both` 
            : 'none',
        } as React.CSSProperties}
      />
    );
  });

  return (
    <div
      className="flower-bloom"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        position: 'relative',
      }}
    >
      {petals}
      {/* Center of the flower */}
      <div
        className="flower-center"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: `${size * 0.2}px`,
          height: `${size * 0.2}px`,
          marginTop: `${-(size * 0.2) / 2}px`,
          marginLeft: `${-(size * 0.2) / 2}px`,
          borderRadius: '50%',
          background: `radial-gradient(circle, #ffd700, #f3b33d)`,
          opacity: blooming ? 1 : 0,
          transform: blooming ? 'scale(1)' : 'scale(0)',
          animation: blooming 
            ? `centerOpen 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${delay + petalCount * 0.12}s both` 
            : 'none',
          boxShadow: blooming ? `0 0 20px rgba(243, 179, 61, 0.5)` : 'none',
          zIndex: 2,
        }}
      />
      {/* Stem */}
      <div
        style={{
          position: 'absolute',
          top: '55%',
          left: '50%',
          width: '4px',
          marginLeft: '-2px',
          height: `${size * 0.4}px`,
          background: `linear-gradient(to bottom, ${accentColor}, #5a9a6a)`,
          borderRadius: '2px',
          opacity: blooming ? 1 : 0,
          transform: blooming ? 'scaleY(1)' : 'scaleY(0)',
          transformOrigin: 'top center',
          animation: blooming 
            ? `stemGrow 0.6s ease ${delay}s both` 
            : 'none',
        }}
      />
    </div>
  );
};

export default FlowerBloom;
