/**
 * ─────────────────────────────────────────────────────────────
 *  META + TEMA — identidade do site
 * ─────────────────────────────────────────────────────────────
 *  Dados "puros" (sem componentes React) usados tanto pelo app
 *  quanto pelo build (SEO no <head>). Para mudar cores, fontes
 *  ou o título da aba, edite só aqui.
 */

export const meta = {
  lang: 'pt-BR',
  title: 'Nicolas Souza — Cloud Solutions, AI & Automation',
  description:
    'Portfólio de Nicolas Souza, estudante de Ciência da Computação atuando em Arquitetura de Soluções Cloud, Pré-Vendas, Inteligência Artificial, Automações e Desenvolvimento de Sistemas.',
  /** Resumo curto usado pela busca interna do Claude (pode ignorar se hospedar em outro lugar). */
  searchSummary:
    'Portfólio pessoal escuro e futurista com núcleo 3D interativo em vermelho. Mostra perfil, áreas de atuação em cloud, IA, automação e desenvolvimento, tecnologias, experiência, projetos e contato. Estilo landing page de tecnologia, one-page com animações de rolagem.',
  /** URL final do site (ex.: https://nicolassouza.dev). Deixe vazio até publicar. */
  siteUrl: '',
  person: {
    fullName: 'Nicolas Souza',
    jobTitle: 'Cloud Solutions | AI & Automation | Software Development',
  },
  /** Perfis públicos para o SEO (JSON-LD). */
  sameAs: ['https://www.linkedin.com/in/nicolasmacielsouza/'],

  /** Paleta em HEX. O app converte para variáveis CSS usadas pelo Tailwind. */
  theme: {
    bg: '#050505', // preto profundo — cor predominante
    surface: '#0E0E10', // grafite para cards
    line: '#232326', // bordas e divisórias
    ink: '#F4F4F5', // texto principal
    muted: '#9A9AA2', // texto secundário
    accent: '#E50914', // vermelho de destaque
  },

  fonts: {
    display: '"Space Grotesk"',
    body: '"Inter"',
    mono: '"JetBrains Mono"',
    /** Troque a URL se mudar as fontes (Google Fonts). Deixe '' para usar fontes do sistema. */
    googleFontsUrl:
      'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap',
  },
} as const;

export type Meta = typeof meta;
