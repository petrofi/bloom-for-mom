import React, { useState } from 'react';
import { type SurpriseParams, buildSurpriseUrl, copyToClipboard } from '../utils/url';

/* ─── ShareCard: Link display, copy & preview ─── */

interface ShareCardProps {
  params: SurpriseParams;
  onPreview: () => void;
}

const ShareCard: React.FC<ShareCardProps> = ({ params, onPreview }) => {
  const [copied, setCopied] = useState(false);
  const [showFallback, setShowFallback] = useState(false);
  const url = buildSurpriseUrl(params);

  const handleCopy = async () => {
    const success = await copyToClipboard(url);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } else {
      setShowFallback(true);
    }
  };

  return (
    <div
      className="glass-card"
      style={{
        animation: 'fadeInUp 0.5s ease forwards',
        marginTop: 'var(--space-lg)',
      }}
    >
      <h3
        style={{
          fontSize: 'var(--font-size-md)',
          marginBottom: 'var(--space-md)',
          color: 'var(--theme-primary)',
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-sm)',
        }}
      >
        🎁 Sürpriz linkin hazır!
      </h3>

      {/* URL Display */}
      <div
        style={{
          background: 'var(--theme-background)',
          border: '1px solid var(--theme-secondary)',
          borderRadius: 'var(--radius-sm)',
          padding: '0.75rem 1rem',
          fontSize: 'var(--font-size-sm)',
          wordBreak: 'break-all',
          color: 'var(--color-text-soft)',
          marginBottom: 'var(--space-md)',
          lineHeight: 1.5,
          maxHeight: '80px',
          overflow: 'auto',
        }}
      >
        {url}
      </div>

      {/* Fallback input when clipboard fails */}
      {showFallback && (
        <div style={{ marginBottom: 'var(--space-md)' }}>
          <input
            type="text"
            className="form-input"
            readOnly
            value={url}
            onFocus={(e) => e.target.select()}
            aria-label="Sürpriz linki"
          />
          <p
            style={{
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-text-soft)',
              marginTop: 'var(--space-xs)',
            }}
          >
            Linki seçip kopyalayabilirsiniz.
          </p>
        </div>
      )}

      {/* Actions */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 'var(--space-sm)',
        }}
      >
        <button
          className="btn btn-primary"
          onClick={handleCopy}
          aria-label="Linki kopyala"
        >
          {copied ? '✓ Kopyalandı!' : '📋 Linki Kopyala'}
        </button>
        <button
          className="btn btn-secondary"
          onClick={onPreview}
          aria-label="Sürprizi önizle"
        >
          👁️ Önizle
        </button>
      </div>
    </div>
  );
};

export default ShareCard;
