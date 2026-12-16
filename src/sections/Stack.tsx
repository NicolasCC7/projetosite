import { motion } from 'framer-motion';
import { useState } from 'react';
import type { StackBlock } from '@/content/types';
import { Reveal, SectionHeader } from '@/components/ui/motion';
import { TechIcon } from '@/components/ui/TechIcon';
import { spotlightHandler } from '@/lib/hooks';

export function Stack({ block }: { block: StackBlock }) {
  const [tab, setTab] = useState<number | 'all'>('all');
  const groups = tab === 'all' ? block.groups : [block.groups[tab]];
  const all = block.groups.flatMap((g) => g.items);

  return (
    <section id={block.id} className="relative overflow-hidden py-24 md:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />

      {/* faixa infinita com todas as tecnologias */}
      <div aria-hidden className="relative mb-20 overflow-hidden border-y border-line/60 py-5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <motion.div className="flex w-max gap-14" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 40, ease: 'linear', repeat: Infinity }}>
          {[...all, ...all].map((t, i) => (
            <span key={i} className="flex items-center gap-3 opacity-60">
              <TechIcon tech={t} size={22} />
              <span className="font-display text-[18px] font-medium tracking-tight">{t.name}</span>
            </span>
          ))}
        </motion.div>
      </div>

      <div className="container-site">
        <SectionHeader label={block.label} title={block.title} intro={block.intro} />

        <Reveal>
          <div role="tablist" aria-label="Categorias" className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
            {[{ t: 'Todas', v: 'all' as const }, ...block.groups.map((g, i) => ({ t: g.title, v: i }))].map((o) => (
              <button
                key={String(o.v)}
                role="tab"
                aria-selected={tab === o.v}
                onClick={() => setTab(o.v)}
                className={`relative min-h-[44px] shrink-0 rounded-full border px-5 text-[14px] transition-colors ${
                  tab === o.v ? 'border-accent text-ink' : 'border-line text-muted hover:border-ink/30 hover:text-ink'
                }`}
              >
                {tab === o.v && <motion.span layoutId="stack-tab" className="absolute inset-0 rounded-full bg-accent/15" />}
                <span className="relative">{o.t}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="space-y-12">
          {groups.map((g) => (
            <div key={g.title} className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
              <Reveal>
                <h3 className="flex items-center gap-3 font-display text-[19px] font-medium tracking-tight lg:pt-6">
                  <span aria-hidden className="h-2 w-2 rotate-45 border border-accent" />
                  {g.title}
                </h3>
              </Reveal>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                {g.items.map((t, i) => (
                  <Reveal key={t.name} as="li" delay={0.04 * i} y={16}>
                    <div
                      onPointerMove={spotlightHandler}
                      className="card spotlight group flex h-[76px] items-center gap-4 px-5 transition-all duration-300 hover:-translate-y-1 hover:bg-surface"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center transition-transform duration-500 group-hover:scale-110 group-hover:[filter:drop-shadow(0_0_10px_rgb(var(--accent)/.6))]">
                        <TechIcon tech={t} />
                      </span>
                      <span className="text-[15px] font-medium leading-tight">{t.name}</span>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
