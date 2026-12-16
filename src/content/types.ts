import type { LucideIcon } from 'lucide-react';
import type { SimpleIcon } from 'simple-icons';

/**
 * Tipos do conteúdo. O site é montado a partir de uma lista de
 * "blocos" (sections). Cada bloco tem um `kind` que define qual
 * componente o renderiza. Você pode repetir kinds (ex.: dois blocos
 * "cards"), reordenar, desligar com `enabled: false` ou criar kinds
 * novos registrando-os em src/sections/registry.tsx.
 */

export type LinkItem = { label: string; href: string };

/** Ícone de tecnologia: um ícone oficial do pacote `simple-icons` ou só uma sigla. */
export type Tech = {
  name: string;
  /** Ícone oficial (import { siPython } from 'simple-icons'). Se não existir, usa `short`. */
  icon?: SimpleIcon;
  /** Sigla exibida quando não há ícone oficial (ex.: "AWS"). */
  short?: string;
  /** Cor da marca opcional (HEX sem #) para o monograma. */
  hex?: string;
};

type Base = {
  /** Âncora da seção (#id) — usada no menu e nos botões. */
  id: string;
  /** Texto no menu de navegação. Omita para não aparecer no menu. */
  nav?: string;
  /** false = seção escondida, sem apagar o conteúdo. */
  enabled?: boolean;
};

export type HeroBlock = Base & {
  kind: 'hero';
  eyebrow?: string;
  name: string;
  headline: string;
  roles: string[];
  primaryCta: LinkItem;
  secondaryCta: LinkItem;
  scrollHint?: string;
};

export type AboutBlock = Base & {
  kind: 'about';
  label: string;
  title: string;
  paragraphs: string[];
  /** Destaques laterais (curtos, factuais). */
  facts?: { label: string; value: string }[];
};

export type CardsBlock = Base & {
  kind: 'cards';
  label: string;
  title: string;
  intro?: string;
  items: { title: string; icon: LucideIcon; points: string[] }[];
};

export type StackBlock = Base & {
  kind: 'stack';
  label: string;
  title: string;
  intro?: string;
  groups: { title: string; items: Tech[] }[];
};

export type TimelineBlock = Base & {
  kind: 'timeline';
  label: string;
  title: string;
  items: {
    org: string;
    role: string;
    period?: string;
    /** "work" | "education" — muda o selo exibido. */
    type?: 'work' | 'education';
    current?: boolean;
    description?: string[];
    tags?: string[];
  }[];
};

export type ProjectItem = {
  title: string;
  description: string;
  tech: string[];
  /** Imagem (import de src/assets ou URL). Sem imagem, o card gera uma arte própria. */
  image?: string;
  links?: LinkItem[];
  /** "Pessoal" | "Acadêmico" | "Experimental" ... */
  category?: string;
  /** Marca o card como espaço reservado (não é um projeto real ainda). */
  placeholder?: boolean;
};

export type ProjectsBlock = Base & {
  kind: 'projects';
  label: string;
  title: string;
  intro?: string;
  items: ProjectItem[];
};

export type ContactBlock = Base & {
  kind: 'contact';
  label: string;
  title: string;
  /** Trecho do título que ganha destaque em vermelho. */
  highlight?: string;
  channels: {
    label: string;
    /** Texto exibido (ex.: @usuario). */
    handle?: string;
    href?: string;
    icon: 'linkedin' | 'github' | 'email' | 'whatsapp' | 'link';
  }[];
};

export type Block =
  | HeroBlock
  | AboutBlock
  | CardsBlock
  | StackBlock
  | TimelineBlock
  | ProjectsBlock
  | ContactBlock;

export type SiteConfig = {
  brand: { monogram: string; name: string };
  nav: { cta?: LinkItem };
  effects: {
    /** Cena 3D no fundo da Hero. */
    hero3d: boolean;
    /** Cursor personalizado (só em mouse/desktop). */
    customCursor: boolean;
    /** Granulado sutil sobre a página. */
    grain: boolean;
  };
  /** Mostrar cards/contatos marcados como espaço reservado. */
  showPlaceholders: boolean;
  sections: Block[];
  footer: { signature: string; note?: string };
};
