import React, { useState, useEffect, useMemo } from 'react';
import { parseSurpriseParams } from '../utils/url';
import { getTheme, applyThemeToDocument } from '../utils/themes';
import { playMelody, stopMelody } from '../utils/audio';
import EnvelopeIntro from '../components/EnvelopeIntro';
import FlowerBloom from '../components/FlowerBloom';
import PetalField from '../components/PetalField';
import MusicToggle from '../components/MusicToggle';
import CodeLoveSnippet from '../components/CodeLoveSnippet';

/* ─── SurprisePage: The animated surprise reveal experience ─── */

const SurprisePage: React.FC = () => {
  const params = useMemo(
    () => parseSurpriseParams(window.location.search),
    []
  );
  const theme = getTheme(params.theme);

  const [opened, setOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [showSnippet, setShowSnippet] = useState(false);

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  const handleOpen = () => {
    setOpened(true);

    // Start music if enabled
    if (params.music) {
      setMusicPlaying(true);
      playMelody();
    }

    // Stagger reveals
    setTimeout(() => setShowMessage(true), 1200);
    setTimeout(() => setShowSnippet(true), 2400);
  };

  const handleReplay = () => {
    setOpened(false);
    setShowMessage(false);
    setShowSnippet(false);
    stopMelody();
    setMusicPlaying(false);
  };

  const handleMusicToggle = () => {
    if (musicPlaying) {
      stopMelody();
      setMusicPlaying(false);
    } else {
      playMelody();
      setMusicPlaying(true);
    }
  };

  const handleCreateOwn = () => {
    window.location.href = window.location.pathname.replace(/\/surprise.*/, '/');
  };

  // Petal count depends on message length
  const petalCount = Math.max(6, Math.min(14, Math.floor((params.message || '').length / 4) + 6));

  // If not opened, show envelope intro
  if (!opened) {
    return (
      <EnvelopeIntro
        color={theme.primary}
        secondaryColor={theme.secondary}
        onOpen={handleOpen}
      />
    );
  }

  return (
    <div
      style={{
        position: 'relative',
        minHeight: '100vh',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-xl)',
      }}
    >
      {/* Background Petal Field */}
      <PetalField
        color={theme.primary}
        secondaryColor={theme.secondary}
        accentColor={theme.accent}
        intensity={params.intensity}
        active={opened}
      />

      {/* Music Toggle */}
      {opened && (
        <MusicToggle isPlaying={musicPlaying} onToggle={handleMusicToggle} />
      )}

      {/* Main Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          maxWidth: '600px',
        }}
      >
        {/* Flower */}
        <div style={{ animation: 'fadeInScale 0.8s ease forwards' }}>
          <FlowerBloom
            petalCount={petalCount}
            size={220}
            color={theme.primary}
            accentColor={theme.accent}
            blooming={opened}
            delay={0.2}
          />
        </div>

        {/* Main Title & Message */}
        {showMessage && (
          <div style={{ animation: 'fadeInUp 0.8s ease forwards', marginTop: 'var(--space-xl)' }}>
            <h1
              style={{
                fontSize: 'var(--font-size-3xl)',
                fontWeight: 700,
                color: theme.primary,
                marginBottom: 'var(--space-lg)',
                lineHeight: 1.2,
              }}
            >
              Anne, iyi ki varsın
            </h1>

            {/* User message */}
            <div
              className="glass-card"
              style={{
                maxWidth: '440px',
                margin: '0 auto',
                marginBottom: 'var(--space-lg)',
              }}
            >
              <p
                style={{
                  fontSize: 'var(--font-size-md)',
                  lineHeight: 1.8,
                  color: 'var(--color-text)',
                }}
              >
                {params.message}
              </p>
            </div>

            {/* Sender */}
            <p
              style={{
                fontSize: 'var(--font-size-md)',
                color: theme.accent,
                fontWeight: 600,
                fontStyle: 'italic',
              }}
            >
              Sevgilerle, {params.from}
            </p>
          </div>
        )}

        {/* Code Love Snippet */}
        <CodeLoveSnippet visible={showSnippet} />

        {/* Action buttons */}
        {showMessage && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 'var(--space-sm)',
              justifyContent: 'center',
              marginTop: 'var(--space-2xl)',
              animation: 'fadeInUp 0.6s ease 0.3s forwards',
              opacity: 0,
              animationFillMode: 'forwards',
            }}
          >
            <button
              className="btn btn-secondary"
              onClick={handleReplay}
              aria-label="Tekrar oynat"
            >
              🔄 Tekrar Oynat
            </button>
          </div>
        )}
      </div>

      {/* Footer watermark */}
      <div
        style={{
          position: 'fixed',
          bottom: 'var(--space-md)',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: '0.7rem',
          color: 'var(--color-text-soft)',
          opacity: 0.5,
          zIndex: 10,
        }}
      >
        🌸 BloomForMom
      </div>
    </div>
  );
};

export default SurprisePage;
