import type { Tech } from '@/content/types';

/** Ícone oficial (simple-icons) ou monograma quando a marca não está disponível. */
export function TechIcon({ tech, size = 26 }: { tech: Tech; size?: number }) {
  if (tech.icon) {
    const hex = tech.icon.hex;
    // marcas muito escuras ficam invisíveis no fundo preto: usa branco
    const n = parseInt(hex, 16);
    const lum = 0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
    const color = lum < 115 ? '#F4F4F5' : `#${hex}`;
    return (
      <svg role="img" aria-label={tech.name} viewBox="0 0 24 24" width={size} height={size} fill={color}>
        <path d={tech.icon.path} />
      </svg>
    );
  }
  const label = tech.short ?? tech.name.slice(0, 2);
  return (
    <span
      role="img"
      aria-label={tech.name}
      className="grid place-items-center font-display font-bold leading-none tracking-tight"
      style={{
        width: size + 6,
        height: size,
        fontSize: label.length > 2 ? size * 0.46 : size * 0.6,
        color: tech.hex ? `#${tech.hex}` : 'rgb(var(--ink))',
      }}
    >
      {label}
    </span>
  );
}
