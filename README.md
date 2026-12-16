# Portfólio — Nicolas Souza

React + TypeScript + Tailwind CSS + Framer Motion + Three.js (React Three Fiber), com Vite.

## Rodar

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # gera /dist para publicar (Vercel, Netlify, GitHub Pages…)
```

## Onde editar (90% das mudanças)

| O que mudar | Arquivo |
|---|---|
| Textos, seções, ordem, tecnologias, experiência, projetos, contatos | `src/content/site.config.ts` |
| Cores, fontes, título da aba, descrição para o Google | `src/content/meta.ts` |
| Ligar/desligar cena 3D, cursor, granulado | `site.config.ts` → `effects` |

### Receitas rápidas

- **Novo projeto:** em `sections` → bloco `projects` → `items`, copie um item e preencha `title`, `description`, `tech`, `links` e (opcional) `image`. Imagens: coloque em `src/assets/` e faça `import capa from '@/assets/capa.png'`.
- **Nova tecnologia:** procure a marca em https://simpleicons.org, importe (`siPython`) e adicione `{ name: 'Python', icon: siPython }`. Sem ícone oficial: `{ name: 'AWS', short: 'AWS', hex: 'FF9900' }`.
- **Nova experiência:** copie um item do bloco `timeline`.
- **Esconder uma seção:** `enabled: false`.
- **Reordenar a página:** mude a ordem dos blocos em `sections`.
- **Mais uma seção no mesmo formato** (ex.: "Certificações" como cards): copie um bloco, troque `id`, `nav` e o conteúdo.
- **Remover os espaços reservados ("Em breve"):** `showPlaceholders: false`.

### Mudar o propósito do site

O site é só uma lista de blocos. Para virar outra coisa (freelance, agência, currículo, produto):
1. Troque nome/cores em `meta.ts` e o `brand` em `site.config.ts`.
2. Reescreva, reordene ou remova blocos.
3. Precisa de um formato que não existe (depoimentos, preços, blog)? Veja `src/sections/registry.tsx` — são 4 passos para registrar um tipo novo.

## Estrutura

```
src/
  content/        ← conteúdo e tema (edite aqui)
  sections/       ← um componente por tipo de bloco + registry
  components/
    three/        ← cena 3D da Hero
    ui/           ← botões, cursor, navegação, animações
  lib/            ← tema e hooks
```

## Desempenho e acessibilidade

- A cena 3D carrega em paralelo (code-splitting), pausa fora da tela e reduz partículas no celular.
- Respeita "reduzir movimento" do sistema; cursor personalizado só aparece com mouse.
- SEO: título, descrição, Open Graph e JSON-LD gerados de `meta.ts` no build. Preencha `siteUrl` quando tiver o domínio.
