import React, { useMemo } from 'react';

/* ─── PetalField: Deterministic floating petals, hearts & sparkles ─── */

interface PetalFieldProps {
  color: string;
  secondaryColor: string;
  accentColor: string;
  intensity: number; // 1-5
  active: boolean;
}

interface Particle {
  id: number;
  type: 'petal' | 'heart' | 'sparkle';
  left: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
}

// Deterministic seed-based pseudo-random
function seededValues(count: number): number[] {
  const values: number[] = [];
  let seed = 42;
  for (let i = 0; i < count; i++) {
    seed = (seed * 16807 + 7) % 2147483647;
    values.push((seed % 1000) / 1000);
  }
  return values;
}

const PetalField: React.FC<PetalFieldProps> = ({
  color,
  secondaryColor,
  accentColor,
  intensity,
  active,
}) => {
  const particles = useMemo<Particle[]>(() => {
    const baseCount = Math.min(intensity, 5) * 6;
    const values = seededValues(baseCount * 5);
    const result: Particle[] = [];

    for (let i = 0; i < baseCount; i++) {
      const vi = i * 5;
      const typeRoll = values[vi];
      let type: Particle['type'] = 'petal';
      if (typeRoll > 0.7) type = 'heart';
      else if (typeRoll > 0.55) type = 'sparkle';

      result.push({
        id: i,
        type,
        left: values[vi + 1] * 100,
        size: 8 + values[vi + 2] * 18,
        delay: values[vi + 3] * 8,
        duration: 6 + values[vi + 4] * 10,
        opacity: 0.3 + values[vi + 2] * 0.5,
      });
    }
    return result;
  }, [intensity]);

  if (!active) return null;

  return (
    <div
      className="petal-field"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 1,
      }}
    >
      {particles.map((p) => {
        if (p.type === 'heart') {
          return (
            <div
              key={p.id}
              style={{
                position: 'absolute',
                bottom: '-30px',
                left: `${p.left}%`,
                fontSize: `${p.size}px`,
                opacity: p.opacity,
                animation: `heartRise ${p.duration}s ease-in ${p.delay}s infinite`,
                color: accentColor,
              }}
            >
              ♥
            </div>
          );
        }

        if (p.type === 'sparkle') {
          return (
            <div
              key={p.id}
              style={{
                position: 'absolute',
                top: `${p.left}%`,
                left: `${(p.left * 1.7) % 100}%`,
                width: `${p.size * 0.4}px`,
                height: `${p.size * 0.4}px`,
                borderRadius: '50%',
                background: `radial-gradient(circle, ${secondaryColor}, transparent)`,
                animation: `sparkle ${p.duration * 0.5}s ease-in-out ${p.delay}s infinite`,
              }}
            />
          );
        }

        // Petal
        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              top: '-30px',
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size * 1.3}px`,
              borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
              background: `linear-gradient(135deg, ${color}, ${secondaryColor})`,
              opacity: p.opacity,
              animation: `petalFloat ${p.duration}s ease-in-out ${p.delay}s infinite`,
            }}
          />
        );
      })}
    </div>
  );
};

export default PetalField;
