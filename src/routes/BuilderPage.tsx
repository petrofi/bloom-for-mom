import React, { useState, useEffect } from 'react';
import ThemeSelector from '../components/ThemeSelector';
import ShareCard from '../components/ShareCard';
import FlowerBloom from '../components/FlowerBloom';
import { getTheme, applyThemeToDocument } from '../utils/themes';
import { buildSurpriseUrl, type SurpriseParams } from '../utils/url';

/* ─── BuilderPage: Form to create a personalized surprise ─── */

const defaultParams: SurpriseParams = {
  from: '',
  theme: 'pink',
  message: '',
  music: true,
  intensity: 3,
};

const BuilderPage: React.FC = () => {
  const [params, setParams] = useState<SurpriseParams>(defaultParams);
  const [generated, setGenerated] = useState(false);

  const theme = getTheme(params.theme);

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  const update = (field: keyof SurpriseParams, value: string | boolean | number) => {
    setParams((prev) => ({ ...prev, [field]: value }));
    setGenerated(false);
  };

  const handleGenerate = () => {
    setGenerated(true);
  };

  const handleReset = () => {
    setParams(defaultParams);
    setGenerated(false);
  };

  const handlePreview = () => {
    const query = new URLSearchParams({
      from: params.from || 'Senin Çocuğun',
      theme: params.theme,
      message: params.message || 'İyi ki varsın, seni çok seviyorum! 💐',
      music: String(params.music),
      intensity: String(params.intensity),
    });
    window.open(
      buildSurpriseUrl({
        ...params,
        from: query.get('from') || params.from,
        message: query.get('message') || params.message,
      }),
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <div className="page-container">
      {/* Header */}
      <header
        style={{
          textAlign: 'center',
          marginBottom: 'var(--space-3xl)',
          animation: 'fadeInUp 0.6s ease forwards',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 'var(--space-sm)',
            padding: 'var(--space-xs) var(--space-md)',
            background: theme.secondary + '60',
            borderRadius: 'var(--radius-xl)',
            fontSize: 'var(--font-size-sm)',
            color: theme.primary,
            fontWeight: 600,
            marginBottom: 'var(--space-md)',
          }}
        >
          🌸 BloomForMom
        </div>
        <h1
          style={{
            background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: 'var(--space-md)',
          }}
        >
          Anneler Günü için tek tıkla açan dijital çiçek
        </h1>
        <p
          style={{
            color: 'var(--color-text-soft)',
            maxWidth: '560px',
            margin: '0 auto',
            fontSize: 'var(--font-size-md)',
          }}
        >
          Annen için kişisel bir mesaj yaz, çiçeğini seç, linkini paylaş.
          Sürpriz açıldığında sevgi animasyonla çiçek açsın.
        </p>
      </header>

      {/* Main Content: Two columns on desktop */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 'var(--space-xl)',
          alignItems: 'start',
        }}
      >
        {/* Form Column */}
        <div
          className="glass-card"
          style={{ animation: 'fadeInUp 0.6s ease 0.1s forwards', opacity: 0, animationFillMode: 'forwards' }}
        >
          <h2
            style={{
              fontSize: 'var(--font-size-lg)',
              marginBottom: 'var(--space-lg)',
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-sm)',
            }}
          >
            🎨 Sürprizini Hazırla
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
            {/* Sender name */}
            <div className="form-group">
              <label className="form-label" htmlFor="from-name">
                Gönderen
              </label>
              <input
                id="from-name"
                className="form-input"
                type="text"
                placeholder="örn: Emir"
                value={params.from}
                onChange={(e) => update('from', e.target.value)}
                maxLength={50}
              />
            </div>

            {/* Message */}
            <div className="form-group">
              <label className="form-label" htmlFor="message">
                Özel Mesajın
              </label>
              <textarea
                id="message"
                className="form-textarea"
                placeholder="örn: İyi ki varsın, seni çok seviyorum!"
                value={params.message}
                onChange={(e) => update('message', e.target.value)}
                maxLength={200}
                rows={3}
              />
              <span
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--color-text-soft)',
                  textAlign: 'right',
                }}
              >
                {params.message.length}/200
              </span>
            </div>

            {/* Theme selector */}
            <ThemeSelector
              selectedTheme={params.theme}
              onChange={(id) => update('theme', id)}
            />

            {/* Intensity */}
            <div className="form-group">
              <label className="form-label" htmlFor="intensity">
                Kalp/Petal Yoğunluğu: {params.intensity}
              </label>
              <input
                id="intensity"
                type="range"
                min={1}
                max={5}
                value={params.intensity}
                onChange={(e) => update('intensity', Number(e.target.value))}
                style={{
                  width: '100%',
                  accentColor: theme.primary,
                }}
                aria-label="Petal yoğunluğu ayarla"
              />
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.75rem',
                  color: 'var(--color-text-soft)',
                }}
              >
                <span>Az</span>
                <span>Çok</span>
              </div>
            </div>

            {/* Music toggle */}
            <div className="form-group">
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-sm)',
                  cursor: 'pointer',
                  fontSize: 'var(--font-size-sm)',
                  fontWeight: 600,
                  color: 'var(--color-text-soft)',
                }}
              >
                <input
                  type="checkbox"
                  checked={params.music}
                  onChange={(e) => update('music', e.target.checked)}
                  style={{
                    width: '18px',
                    height: '18px',
                    accentColor: theme.primary,
                  }}
                />
                🎵 Müzik açık olsun
              </label>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)' }}>
              <button
                className="btn btn-primary btn-large"
                onClick={handleGenerate}
                aria-label="Sürprizi oluştur"
                style={{ flex: '1 1 auto' }}
              >
                🌸 Sürprizi Oluştur
              </button>
              <button
                className="btn btn-ghost"
                onClick={handleReset}
                aria-label="Formu sıfırla"
              >
                🔄 Sıfırla
              </button>
            </div>
          </div>

          {/* Share Card */}
          {generated && (
            <ShareCard params={params} onPreview={handlePreview} />
          )}

          {/* Deploy Info */}
          {generated && (
            <div
              style={{
                marginTop: 'var(--space-md)',
                padding: 'var(--space-md) var(--space-lg)',
                background: theme.secondary + '40',
                borderRadius: 'var(--radius-md)',
                border: `1px solid ${theme.primary}30`,
                borderLeft: `4px solid ${theme.primary}`,
              }}
            >
              <p
                style={{
                  fontSize: 'var(--font-size-sm)',
                  fontWeight: 600,
                  color: theme.primary,
                  marginBottom: 'var(--space-xs)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-xs)',
                }}
              >
                💡 Linki annene nasıl gönderirsin?
              </p>
              <p
                style={{
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--color-text-soft)',
                  lineHeight: 1.6,
                }}
              >
                Bu proje şu an yerel bilgisayarında çalışıyor. Linki telefondan
                açılabilecek şekilde paylaşmak için projeyi internete deploy etmen
                gerekiyor:
              </p>
              <div
                style={{
                  marginTop: 'var(--space-sm)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <a
                  href="https://vercel.com/new"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: 'var(--font-size-sm)',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-xs)',
                  }}
                >
                  ▲ Vercel — ücretsiz, 1 dakikada deploy
                </a>
                <a
                  href="https://app.netlify.com/start"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: 'var(--font-size-sm)',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-xs)',
                  }}
                >
                  ◆ Netlify — ücretsiz, GitHub ile bağla
                </a>
              </div>
              <p
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--color-text-soft)',
                  marginTop: 'var(--space-sm)',
                  opacity: 0.7,
                }}
              >
                Deploy ettikten sonra linkler gerçek URL olacak ve annene gönderebileceksin!
              </p>
            </div>
          )}
        </div>

        {/* Preview Column */}
        <div
          className="glass-card"
          style={{
            animation: 'fadeInUp 0.6s ease 0.2s forwards',
            opacity: 0,
            animationFillMode: 'forwards',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '400px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <h3
            style={{
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-text-soft)',
              fontWeight: 600,
              marginBottom: 'var(--space-xl)',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}
          >
            Önizleme
          </h3>

          {/* Mini flower preview */}
          <FlowerBloom
            petalCount={Math.max(6, Math.min(12, (params.message || '').length / 3 + 6))}
            size={160}
            color={theme.primary}
            accentColor={theme.accent}
            blooming={true}
          />

          <div style={{ marginTop: 'var(--space-xl)' }}>
            <p
              style={{
                fontSize: 'var(--font-size-xl)',
                fontWeight: 700,
                color: theme.primary,
                marginBottom: 'var(--space-sm)',
              }}
            >
              Anne, iyi ki varsın
            </p>
            {params.message && (
              <p
                style={{
                  color: 'var(--color-text-soft)',
                  fontSize: 'var(--font-size-base)',
                  maxWidth: '300px',
                  margin: '0 auto',
                  marginBottom: 'var(--space-sm)',
                }}
              >
                {params.message}
              </p>
            )}
            {params.from && (
              <p
                style={{
                  fontSize: 'var(--font-size-sm)',
                  color: theme.accent,
                  fontWeight: 600,
                  fontStyle: 'italic',
                }}
              >
                Sevgilerle, {params.from}
              </p>
            )}
          </div>

          {/* Theme label */}
          <div
            style={{
              marginTop: 'var(--space-lg)',
              padding: 'var(--space-xs) var(--space-md)',
              background: theme.secondary + '80',
              borderRadius: 'var(--radius-xl)',
              fontSize: 'var(--font-size-sm)',
              color: theme.primary,
            }}
          >
            {theme.emoji} {theme.name}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer
        style={{
          textAlign: 'center',
          marginTop: 'var(--space-3xl)',
          padding: 'var(--space-xl) 0',
          color: 'var(--color-text-soft)',
          fontSize: 'var(--font-size-sm)',
        }}
      >
        <p>
          🌸 <strong>BloomForMom</strong> — Küçük bir kod, büyük bir mutluluk.
        </p>
        <p style={{ marginTop: 'var(--space-xs)', opacity: 0.7 }}>
          Açık kaynak · MIT Lisans
        </p>
      </footer>
    </div>
  );
};

export default BuilderPage;
