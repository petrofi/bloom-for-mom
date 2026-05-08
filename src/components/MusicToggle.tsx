import React from 'react';

/* ─── MusicToggle: Floating music on/off button ─── */

interface MusicToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
}

const MusicToggle: React.FC<MusicToggleProps> = ({ isPlaying, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className="btn"
      aria-label={isPlaying ? 'Müziği kapat' : 'Müziği aç'}
      title={isPlaying ? 'Müziği kapat' : 'Müziği aç'}
      style={{
        position: 'fixed',
        top: 'var(--space-lg)',
        right: 'var(--space-lg)',
        zIndex: 100,
        width: '48px',
        height: '48px',
        borderRadius: 'var(--radius-full)',
        background: 'var(--color-overlay)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid var(--color-glass-border)',
        boxShadow: '0 4px 16px var(--color-shadow)',
        padding: 0,
        fontSize: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        transition: 'all var(--transition-normal)',
      }}
    >
      {isPlaying ? (
        <span role="img" aria-hidden="true" style={{ animation: 'sway 1s ease-in-out infinite' }}>
          🎵
        </span>
      ) : (
        <span role="img" aria-hidden="true" style={{ opacity: 0.5 }}>
          🔇
        </span>
      )}
    </button>
  );
};

export default MusicToggle;
