/* ─── URL Helpers ─── */

export interface SurpriseParams {
  from: string;
  theme: string;
  message: string;
  music: boolean;
  intensity: number;
}

const DEFAULTS: SurpriseParams = {
  from: 'Senin Çocuğun',
  theme: 'pink',
  message: 'İyi ki varsın, seni çok seviyorum! 💐',
  music: true,
  intensity: 3,
};

/**
 * Parses URL search params into a SurpriseParams object.
 * Falls back to defaults for missing values.
 */
export function parseSurpriseParams(search: string): SurpriseParams {
  const params = new URLSearchParams(search);
  return {
    from: params.get('from') || DEFAULTS.from,
    theme: params.get('theme') || DEFAULTS.theme,
    message: params.get('message') || DEFAULTS.message,
    music: params.get('music') !== 'false',
    intensity: Number(params.get('intensity')) || DEFAULTS.intensity,
  };
}

/**
 * Builds a shareable surprise URL from the given params.
 */
export function buildSurpriseUrl(params: SurpriseParams): string {
  const base = window.location.origin + window.location.pathname.replace(/\/$/, '');
  const query = new URLSearchParams({
    from: params.from,
    theme: params.theme,
    message: params.message,
    music: String(params.music),
    intensity: String(params.intensity),
  });
  return `${base}/surprise?${query.toString()}`;
}

/**
 * Copies text to clipboard. Returns true on success.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
