import React, { useEffect, useState } from 'react';

/* ─── CodeLoveSnippet: Decorative "code" animation ─── */

interface CodeLoveSnippetProps {
  visible: boolean;
}

const codeLines = [
  { prefix: 'const', variable: 'love', operator: '=', value: '"sonsuz"', color: '#e96f92' },
  { prefix: 'const', variable: 'heart', operator: '=', value: '"❤️"', color: '#f3b33d' },
  { prefix: '', variable: 'bloom', operator: '', value: '', color: '#7bbf8a', isCall: true },
];

const CodeLoveSnippet: React.FC<CodeLoveSnippetProps> = ({ visible }) => {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (!visible) {
      setVisibleLines(0);
      return;
    }

    let line = 0;
    const interval = setInterval(() => {
      line++;
      setVisibleLines(line);
      if (line >= codeLines.length + 1) clearInterval(interval);
    }, 600);

    return () => clearInterval(interval);
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      style={{
        background: 'rgba(255, 255, 255, 0.6)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        borderRadius: 'var(--radius-md)',
        padding: 'var(--space-md) var(--space-lg)',
        fontFamily: '"SF Mono", "Fira Code", "Consolas", monospace',
        fontSize: 'var(--font-size-sm)',
        lineHeight: 2,
        border: '1px solid var(--color-glass-border)',
        maxWidth: '360px',
        margin: '0 auto',
        marginTop: 'var(--space-lg)',
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.5s ease',
      }}
    >
      {codeLines.map((line, i) => {
        if (i >= visibleLines) return null;

        if (line.isCall) {
          return (
            <div
              key={i}
              style={{
                animation: 'codeFadeIn 0.5s ease forwards',
                opacity: 0,
                animationDelay: '0.1s',
                animationFillMode: 'forwards',
              }}
            >
              <span style={{ color: line.color }}>bloom</span>
              <span style={{ color: 'var(--color-text-soft)' }}>(</span>
              <span style={{ color: '#e96f92' }}>"anne"</span>
              <span style={{ color: 'var(--color-text-soft)' }}>)</span>
              <span style={{ color: 'var(--color-text-soft)' }}>;</span>
              <span style={{ marginLeft: '8px', color: '#c0a8b2' }}>{'// 🌸'}</span>
            </div>
          );
        }

        return (
          <div
            key={i}
            style={{
              animation: 'codeFadeIn 0.5s ease forwards',
              opacity: 0,
              animationDelay: '0.1s',
              animationFillMode: 'forwards',
            }}
          >
            <span style={{ color: '#9b7ede' }}>{line.prefix}</span>{' '}
            <span style={{ color: 'var(--color-text)' }}>{line.variable}</span>{' '}
            <span style={{ color: 'var(--color-text-soft)' }}>{line.operator}</span>{' '}
            <span style={{ color: line.color }}>{line.value}</span>
            <span style={{ color: 'var(--color-text-soft)' }}>;</span>
          </div>
        );
      })}

      {/* The final comment line */}
      {visibleLines > codeLines.length && (
        <div
          style={{
            animation: 'codeFadeIn 0.5s ease forwards',
            opacity: 0,
            animationDelay: '0.1s',
            animationFillMode: 'forwards',
            color: '#c0a8b2',
            fontStyle: 'italic',
          }}
        >
          {'// küçük bir kod, büyük bir mutluluk 💐'}
        </div>
      )}
    </div>
  );
};

export default CodeLoveSnippet;
