/**
 * REGISTRO DE SEÇÕES
 * Liga cada `kind` do site.config.ts ao componente que o desenha.
 *
 * Para criar um tipo novo (ex.: "testimonials", "blog", "gallery"):
 *   1. Declare o tipo em src/content/types.ts e inclua no union `Block`.
 *   2. Crie o componente em src/sections/SeuBloco.tsx  ({ block }) => JSX
 *   3. Adicione aqui:  seuKind: SeuBloco
 *   4. Use no array `sections` do site.config.ts.
 */
import type { ComponentType } from 'react';
import type { Block } from '@/content/types';
import { Hero } from './Hero';
import { About } from './About';
import { Cards } from './Cards';
import { Stack } from './Stack';
import { Timeline } from './Timeline';
import { Projects } from './Projects';
import { Contact } from './Contact';

type Registry = { [K in Block['kind']]: ComponentType<{ block: Extract<Block, { kind: K }> }> };

export const registry: Registry = {
  hero: Hero,
  about: About,
  cards: Cards,
  stack: Stack,
  timeline: Timeline,
  projects: Projects,
  contact: Contact,
};

export function RenderBlock({ block }: { block: Block }) {
  const C = registry[block.kind] as ComponentType<{ block: Block }>;
  return <C block={block} />;
}
