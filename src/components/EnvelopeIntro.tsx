import React from 'react';

/* ─── EnvelopeIntro: Animated envelope/bud before surprise opens ─── */

interface EnvelopeIntroProps {
  color: string;
  secondaryColor: string;
  onOpen: () => void;
}

const EnvelopeIntro: React.FC<EnvelopeIntroProps> = ({
  color,
  secondaryColor,
  onOpen,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: 'var(--space-xl)',
        animation: 'fadeInScale 0.8s ease forwards',
      }}
    >
      {/* Envelope SVG */}
      <div
        style={{
          width: '180px',
          height: '140px',
          position: 'relative',
          marginBottom: 'var(--space-2xl)',
          animation: 'gentleFloat 3s ease-in-out infinite',
          cursor: 'pointer',
        }}
        onClick={onOpen}
        role="button"
        tabIndex={0}
        aria-label="Zarfı aç"
        onKeyDown={(e) => e.key === 'Enter' && onOpen()}
      >
        {/* Envelope body */}
        <svg
          viewBox="0 0 200 160"
          style={{ width: '100%', height: '100%' }}
        >
          {/* Back of envelope */}
          <rect
            x="10"
            y="30"
            width="180"
            height="120"
            rx="12"
            fill={secondaryColor}
            stroke={color}
            strokeWidth="2"
          />
          {/* Flap */}
          <path
            d="M10 30 L100 90 L190 30"
            fill={secondaryColor}
            stroke={color}
            strokeWidth="2"
            style={{
              transformOrigin: '100px 30px',
              animation: 'pulseGlow 2s ease-in-out infinite',
            }}
          />
          {/* Heart seal */}
          <text
            x="100"
            y="105"
            textAnchor="middle"
            fontSize="32"
            fill={color}
          >
            💌
          </text>
        </svg>
      </div>

      {/* Intro text */}
      <p
        style={{
          fontSize: 'var(--font-size-lg)',
          color: 'var(--color-text-soft)',
          marginBottom: 'var(--space-sm)',
          fontWeight: 300,
          textAlign: 'center',
        }}
      >
        Senin için özel bir{' '}
        <span style={{ color, fontWeight: 700 }}>sürpriz</span>{' '}
        hazırlandı...
      </p>
      <p
        style={{
          fontSize: 'var(--font-size-sm)',
          color: 'var(--color-text-soft)',
          marginBottom: 'var(--space-2xl)',
          opacity: 0.6,
        }}
      >
        🌸 Açmak için butona tıkla
      </p>

      {/* Open button */}
      <button
        className="btn btn-primary btn-large"
        onClick={onOpen}
        aria-label="Sürprizi aç"
        style={{
          animation: 'pulseGlow 2s ease-in-out infinite',
          fontSize: 'var(--font-size-md)',
        }}
      >
        🌸 Sürprizi Aç
      </button>
    </div>
  );
};

export default EnvelopeIntro;
