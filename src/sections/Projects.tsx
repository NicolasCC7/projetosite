import { ArrowUpRight, Plus } from 'lucide-react';
import type { ProjectItem, ProjectsBlock } from '@/content/types';
import { site } from '@/content/site.config';
import { Reveal, SectionHeader } from '@/components/ui/motion';
import { spotlightHandler } from '@/lib/hooks';

/** Arte gerada para projetos sem imagem: malha de nós derivada do título (sempre igual para o mesmo título). */
function GeneratedArt({ seed }: { seed: string }) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const rnd = () => ((h = (h * 1664525 + 1013904223) >>> 0) / 2 ** 32);
  const pts = Array.from({ length: 14 }, () => [20 + rnd() * 360, 20 + rnd() * 180] as const);
  const lines: string[] = [];
  pts.forEach((p, i) => {
    const near = pts
      .map((q, j) => ({ j, d: (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    near.forEach(({ j }) => j > i && lines.push(`M${p[0]} ${p[1]}L${pts[j][0]} ${pts[j][1]}`));
  });
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`pg-${seed.length}`} cx="70%" cy="30%" r="80%">
          <stop offset="0" stopColor="rgb(var(--accent))" stopOpacity=".35" />
          <stop offset="1" stopColor="rgb(var(--accent))" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="220" fill={`url(#pg-${seed.length})`} />
      <path d={lines.join('')} stroke="rgb(var(--accent))" strokeOpacity=".45" strokeWidth="1" fill="none" />
      {pts.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={i % 4 === 0 ? 3.5 : 2} fill={i % 4 === 0 ? 'rgb(var(--accent))' : 'rgb(var(--ink) / .6)'} />
      ))}
    </svg>
  );
}

function ProjectCard({ p, i }: { p: ProjectItem; i: number }) {
  if (p.placeholder) {
    return (
      <Reveal delay={0.08 * i} className="h-full">
        <article className="grid h-full min-h-[380px] place-items-center rounded-2xl border border-dashed border-line p-8 text-center">
          <div>
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-line text-muted">
              <Plus aria-hidden className="h-5 w-5" />
            </span>
            <p className="mt-5 font-display text-[19px] font-medium tracking-tight">{p.title}</p>
            <p className="mx-auto mt-2 max-w-[26ch] text-[14px] leading-relaxed text-muted">{p.description}</p>
          </div>
        </article>
      </Reveal>
    );
  }
  const links = (p.links ?? []).filter((l) => l.href);
  return (
    <Reveal delay={0.08 * i} className="h-full">
      <article onPointerMove={spotlightHandler} className="card spotlight group flex h-full flex-col transition-transform duration-500 hover:-translate-y-1.5">
        <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-bg">
          {p.image ? (
            <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          ) : (
            <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
              <GeneratedArt seed={p.title} />
            </div>
          )}
          {p.category && (
            <span className="absolute left-4 top-4 rounded-full border border-line bg-bg/70 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.15em] text-muted backdrop-blur">
              {p.category}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-6 md:p-7">
          <h3 className="font-display text-[23px] font-semibold tracking-[-0.02em]">{p.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.description}</p>
          {p.tech.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {p.tech.map((t) => (
                <li key={t} className="rounded-md bg-white/[0.04] px-2.5 py-1 font-mono text-[12px] text-ink/75">
                  {t}
                </li>
              ))}
            </ul>
          )}
          {links.length > 0 && (
            <div className="mt-auto flex flex-wrap gap-5 pt-6">
              {links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="group/l inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-medium hover:text-accent">
                  {l.label}
                  <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5" />
                </a>
              ))}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export function Projects({ block }: { block: ProjectsBlock }) {
  const items = block.items.filter((p) => site.showPlaceholders || !p.placeholder);
  return (
    <section id={block.id} className="relative py-24 md:py-32">
      <div className="container-site">
        <SectionHeader label={block.label} title={block.title} intro={block.intro} />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((p, i) => (
            <ProjectCard key={i} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
