import React from 'react';
import { themes, type Theme } from '../utils/themes';

/* ─── ThemeSelector: Visual theme picker cards ─── */

interface ThemeSelectorProps {
  selectedTheme: string;
  onChange: (themeId: string) => void;
}

const ThemeSelector: React.FC<ThemeSelectorProps> = ({ selectedTheme, onChange }) => {
  const themeEntries = Object.values(themes);

  return (
    <div className="form-group">
      <label className="form-label">Çiçek Teması</label>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 'var(--space-sm)',
        }}
      >
        {themeEntries.map((theme: Theme) => {
          const isSelected = theme.id === selectedTheme;
          return (
            <button
              key={theme.id}
              type="button"
              aria-label={`${theme.name} teması seç`}
              onClick={() => onChange(theme.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-sm)',
                padding: '0.75rem 1rem',
                border: `2px solid ${isSelected ? theme.primary : theme.secondary}`,
                borderRadius: 'var(--radius-md)',
                background: isSelected
                  ? `linear-gradient(135deg, ${theme.secondary}40, ${theme.background})`
                  : 'var(--color-white)',
                cursor: 'pointer',
                fontFamily: 'var(--font-family)',
                fontSize: 'var(--font-size-sm)',
                fontWeight: isSelected ? 600 : 400,
                color: 'var(--color-text)',
                transition: 'all var(--transition-fast)',
                boxShadow: isSelected
                  ? `0 2px 12px ${theme.primary}30`
                  : 'none',
                transform: isSelected ? 'scale(1.02)' : 'scale(1)',
                outline: 'none',
              }}
            >
              {/* Color swatch */}
              <span
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`,
                  flexShrink: 0,
                  border: `2px solid ${isSelected ? theme.primary : 'transparent'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '14px',
                }}
              >
                {theme.emoji}
              </span>
              <span>{theme.name}</span>
              {isSelected && (
                <span style={{ marginLeft: 'auto', fontSize: '16px' }}>✓</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ThemeSelector;
