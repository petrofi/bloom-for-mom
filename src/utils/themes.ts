/* ─── Theme Types & Definitions ─── */

export interface Theme {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  background: string;
  accent: string;
  emoji: string;
}

export const themes: Record<string, Theme> = {
  pink: {
    id: 'pink',
    name: 'Pembe Bahçe',
    primary: '#e96f92',
    secondary: '#ffd6e3',
    background: '#fff7f8',
    accent: '#7bbf8a',
    emoji: '🌷',
  },
  lavender: {
    id: 'lavender',
    name: 'Lavanta Rüyası',
    primary: '#9b7ede',
    secondary: '#e8dcff',
    background: '#fbf8ff',
    accent: '#8fb996',
    emoji: '💜',
  },
  sunny: {
    id: 'sunny',
    name: 'Güneşli Papatya',
    primary: '#f3b33d',
    secondary: '#fff1b8',
    background: '#fffaf0',
    accent: '#7aad62',
    emoji: '🌻',
  },
  night: {
    id: 'night',
    name: 'Gece Yıldızları',
    primary: '#7f8cff',
    secondary: '#dbe1ff',
    background: '#f7f8ff',
    accent: '#ffb6c8',
    emoji: '✨',
  },
};

export const defaultThemeId = 'pink';

export function getTheme(id: string): Theme {
  return themes[id] ?? themes[defaultThemeId];
}

export function applyThemeToDocument(theme: Theme): void {
  const root = document.documentElement;
  root.style.setProperty('--theme-primary', theme.primary);
  root.style.setProperty('--theme-secondary', theme.secondary);
  root.style.setProperty('--theme-background', theme.background);
  root.style.setProperty('--theme-accent', theme.accent);
}
