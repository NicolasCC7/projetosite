import { meta } from '@/content/meta';

const hexToRgb = (hex: string) => {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};

/** Aplica a paleta e as fontes de meta.ts como variáveis CSS. */
export function applyTheme() {
  const root = document.documentElement;
  Object.entries(meta.theme).forEach(([k, v]) => root.style.setProperty(`--${k}`, hexToRgb(v)));
  root.style.setProperty('--font-display', meta.fonts.display);
  root.style.setProperty('--font-body', meta.fonts.body);
  root.style.setProperty('--font-mono', meta.fonts.mono);
}

/** Cor de destaque como string HEX (usada pela cena 3D). */
export const accentHex = meta.theme.accent;
