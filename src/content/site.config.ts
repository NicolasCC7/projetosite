/**
 * ═════════════════════════════════════════════════════════════
 *   CONTEÚDO DO SITE — o único arquivo que você precisa editar
 * ═════════════════════════════════════════════════════════════
 *
 *  • Textos, links, tecnologias, experiências e projetos ficam aqui.
 *  • A ORDEM das seções na página = a ordem do array `sections`.
 *  • Para esconder uma seção sem apagar: `enabled: false`.
 *  • Para repetir um formato (ex.: mais um bloco de cards), copie um
 *    bloco, troque o `id` e o conteúdo.
 *  • Cores, fontes e título da aba ficam em ./meta.ts.
 *  • Para criar um tipo de seção novo, veja src/sections/registry.tsx.
 *
 *  Ícones de tecnologia: importe de 'simple-icons' (ícones oficiais).
 *  Busque o nome em https://simpleicons.org — ex.: "Python" → siPython.
 *  Se a marca não existir lá (ex.: AWS), use `short: 'AWS'`.
 */

import { Cloud, BrainCircuit, Workflow, CodeXml } from 'lucide-react';
import {
  siGooglecloud,
  siVmware,
  siFortinet,
  siLinux,
  siC,
  siTypescript,
  siReact,
  siThreedotjs,
  siTailwindcss,
  siClaude,
  siN8n,
  siGit,
  siGithub,
  siDocker,
  siNotion,
} from 'simple-icons';
import type { SiteConfig } from './types';

export const site: SiteConfig = {
  brand: { monogram: 'NS', name: 'Nicolas Souza' },
  nav: { cta: { label: 'Get In Touch', href: '#contact' } },

  effects: {
    hero3d: true,
    customCursor: true,
    grain: true,
  },

  /** true = mostra os espaços reservados ("Em breve"). Mude para false antes de publicar, se preferir. */
  showPlaceholders: true,

  sections: [
    /* ───────────────────────── HERO ───────────────────────── */
    {
      kind: 'hero',
      id: 'top',
      eyebrow: 'Cloud · AI · Automation · Software',
      name: 'NICOLAS SOUZA',
      headline: 'Transformando tecnologia em soluções inteligentes.',
      roles: [
        'Estudante de Ciência da Computação',
        'Cloud Solutions',
        'AI & Automation',
        'Software Development',
      ],
      primaryCta: { label: 'Explore My Work', href: '#expertise' },
      secondaryCta: { label: 'Get In Touch', href: '#contact' },
      scrollHint: 'Scroll',
    },

    /* ───────────────────────── ABOUT ──────────────────────── */
    {
      kind: 'about',
      id: 'about',
      nav: 'About',
      label: 'About me',
      title: 'Beyond the Code.',
      paragraphs: [
        'Olá, sou Nicolas Souza, tenho 21 anos e sou estudante de Ciência da Computação. Atualmente, atuo na área de Arquitetura de Soluções Cloud, com foco em Pré-Vendas, participando da análise de necessidades de negócio e da construção de propostas técnicas para ambientes de infraestrutura e computação em nuvem.',
        'Tenho interesse em explorar a tecnologia de diferentes perspectivas, desde a arquitetura de soluções e infraestrutura até o desenvolvimento de sistemas, inteligência artificial e automações.',
        'Gosto de entender problemas complexos, conectar diferentes tecnologias e transformar necessidades em soluções eficientes, escaláveis e inteligentes. Estou constantemente aprendendo, desenvolvendo projetos e expandindo minha visão sobre o universo da tecnologia.',
      ],
      facts: [
        { label: 'Atuação', value: 'Cloud Solutions · Pre-Sales' },
        { label: 'Empresa', value: 'T-Systems' },
        { label: 'Formação', value: 'Ciência da Computação' },
        { label: 'Base', value: 'São Paulo, Brasil' },
      ],
    },

    /* ─────────────────────── EXPERTISE ────────────────────── */
    {
      kind: 'cards',
      id: 'expertise',
      nav: 'Expertise',
      label: 'Areas of expertise',
      title: 'Onde eu atuo.',
      intro: 'Quatro frentes que se conectam: da arquitetura da infraestrutura ao código que roda nela.',
      items: [
        {
          title: 'Cloud Solutions & Architecture',
          icon: Cloud,
          points: [
            'Arquitetura de soluções em nuvem',
            'Análise de requisitos técnicos',
            'Infraestrutura Cloud',
            'Ambientes de nuvem privada e pública',
            'Dimensionamento de soluções',
            'Pré-Vendas e elaboração de propostas técnicas',
          ],
        },
        {
          title: 'Artificial Intelligence',
          icon: BrainCircuit,
          points: [
            'Inteligência Artificial aplicada',
            'Integração de modelos de IA',
            'Engenharia de prompts',
            'Aplicações inteligentes',
            'Exploração de novas tecnologias',
          ],
        },
        {
          title: 'Automation',
          icon: Workflow,
          points: [
            'Automação de processos',
            'Integração entre sistemas',
            'Otimização de fluxos de trabalho',
            'Automação de tarefas repetitivas',
          ],
        },
        {
          title: 'Software Development',
          icon: CodeXml,
          points: [
            'Desenvolvimento de sistemas',
            'Lógica de programação',
            'Construção de aplicações',
            'Desenvolvimento de soluções digitais',
          ],
        },
      ],
    },

    /* ───────────────────────── STACK ──────────────────────── */
    // REVISE: lista inicial. Remova o que não usa e acrescente o que faltar.
    {
      kind: 'stack',
      id: 'stack',
      nav: 'Stack',
      label: 'Technology stack',
      title: 'Ferramentas do dia a dia.',
      intro: 'Tecnologias com as quais trabalho e estudo.',
      groups: [
        {
          title: 'Cloud & Infrastructure',
          items: [
            { name: 'AWS', short: 'AWS', hex: 'FF9900' },
            { name: 'Google Cloud', icon: siGooglecloud },
            { name: 'VMware', icon: siVmware },
            { name: 'Fortinet', icon: siFortinet },
            { name: 'Linux', icon: siLinux },
          ],
        },
        {
          title: 'Programming & Development',
          items: [
            { name: 'C', icon: siC },
            { name: 'TypeScript', icon: siTypescript },
            { name: 'React', icon: siReact },
            { name: 'Three.js', icon: siThreedotjs },
            { name: 'Tailwind CSS', icon: siTailwindcss },
          ],
        },
        {
          title: 'Artificial Intelligence',
          items: [
            { name: 'Claude', icon: siClaude },
            { name: 'Prompt Engineering', short: '</>' },
          ],
        },
        {
          title: 'Automation & Integration',
          items: [
            { name: 'n8n', icon: siN8n },
            { name: 'REST APIs', short: 'API' },
            { name: 'Webhooks', short: 'WH' },
          ],
        },
        {
          title: 'Tools & Platforms',
          items: [
            { name: 'Git', icon: siGit },
            { name: 'GitHub', icon: siGithub },
            { name: 'Docker', icon: siDocker },
            { name: 'Notion', icon: siNotion },
            { name: 'Polarion ALM', short: 'PL' },
          ],
        },
      ],
    },

    /* ─────────────────────── EXPERIENCE ───────────────────── */
    {
      kind: 'timeline',
      id: 'experience',
      nav: 'Experience',
      label: 'Experience',
      title: 'Trajetória.',
      items: [
        {
          org: 'T-SYSTEMS',
          role: 'Cloud Solutions | Pre-Sales',
          period: 'Atual', // ex.: 'Dez 2025 — Atual'
          type: 'work',
          current: true,
          description: [
            'Atuação na área de Pré-Vendas de soluções Cloud, participando da análise de RFPs, levantamento de requisitos, avaliação de arquiteturas e elaboração de propostas técnicas para clientes corporativos.',
            'Experiência com diferentes modelos de infraestrutura, incluindo ambientes de nuvem privada e pública, buscando identificar soluções adequadas às necessidades técnicas e operacionais de cada projeto.',
          ],
          tags: ['RFPs', 'Requisitos', 'Arquitetura', 'Propostas técnicas', 'Nuvem pública', 'Nuvem privada'],
        },
        {
          org: 'FMU',
          role: 'Bacharelado em Ciência da Computação',
          period: 'Em andamento',
          type: 'education',
          current: true,
        },
        // Exemplo para acrescentar depois (descomente e ajuste):
        // {
        //   org: 'Exército Brasileiro',
        //   role: 'Setor Administrativo',
        //   period: '20XX — 20XX',
        //   type: 'work',
        //   description: ['Controle de material e gestão documental (SISCOFIS).'],
        // },
      ],
    },

    /* ──────────────────────── PROJECTS ────────────────────── */
    {
      kind: 'projects',
      id: 'projects',
      nav: 'Projects',
      label: 'Projects',
      title: 'Laboratório.',
      intro: 'Projetos pessoais, acadêmicos e experimentais.',
      items: [
        {
          title: 'Este portfólio',
          category: 'Pessoal',
          description:
            'Identidade digital construída do zero: cena 3D em tempo real, animações de rolagem e todo o conteúdo dirigido por um único arquivo de configuração.',
          tech: ['React', 'TypeScript', 'Three.js', 'Framer Motion', 'Tailwind CSS'],
          links: [{ label: 'GitHub', href: '' }], // cole o link do repositório
        },
        {
          title: 'Próximo projeto',
          category: 'Em breve',
          description: 'Espaço reservado. Adicione título, descrição, tecnologias e links em site.config.ts.',
          tech: [],
          placeholder: true,
        },
        {
          title: 'Próximo projeto',
          category: 'Em breve',
          description: 'Espaço reservado. Adicione título, descrição, tecnologias e links em site.config.ts.',
          tech: [],
          placeholder: true,
        },
      ],
    },

    /* ──────────────────────── CONTACT ─────────────────────── */
    {
      kind: 'contact',
      id: 'contact',
      nav: 'Contact',
      label: 'Contact',
      title: "Have an idea? Let's build something extraordinary.",
      highlight: 'extraordinary.',
      channels: [
        {
          label: 'LinkedIn',
          handle: '/in/nicolasmacielsouza',
          href: 'https://www.linkedin.com/in/nicolasmacielsouza/',
          icon: 'linkedin',
        },
        { label: 'GitHub', handle: '', href: '', icon: 'github' }, // ex.: https://github.com/seu-usuario
        { label: 'E-mail', handle: '', href: '', icon: 'email' }, // ex.: mailto:voce@email.com
      ],
    },
  ],

  footer: {
    signature: 'Designed & Developed by Nicolas Souza.',
  },
};
