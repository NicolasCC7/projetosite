import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import { useRef } from 'react';
import type { TimelineBlock } from '@/content/types';
import { Reveal, SectionHeader } from '@/components/ui/motion';
import { spotlightHandler } from '@/lib/hooks';

export function Timeline({ block }: { block: TimelineBlock }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id={block.id} className="relative py-24 md:py-32">
      <div className="container-site">
        <SectionHeader label={block.label} title={block.title} />

        <ol ref={ref} className="relative ml-3 md:ml-[220px]">
          {/* trilho + preenchimento conforme a rolagem */}
          <span aria-hidden className="absolute left-0 top-2 h-[calc(100%-8px)] w-px bg-line" />
          <motion.span aria-hidden style={{ scaleY: fill }} className="absolute left-0 top-2 h-[calc(100%-8px)] w-px origin-top bg-accent shadow-[0_0_12px_rgb(var(--accent))]" />

          {block.items.map((it, i) => {
            const Icon = it.type === 'education' ? GraduationCap : Briefcase;
            const big = i === 0;
            return (
              <li key={it.org + it.role} className="relative pb-12 pl-10 last:pb-0 md:pl-14">
                {/* marcador */}
                <span aria-hidden className="absolute left-0 top-2 -translate-x-1/2">
                  <span className={`relative grid h-4 w-4 place-items-center rounded-full border ${it.current ? 'border-accent bg-bg' : 'border-line bg-bg'}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${it.current ? 'bg-accent' : 'bg-muted'}`} />
                    {it.current && <span className="pulse-ring absolute inset-0 rounded-full border border-accent" />}
                  </span>
                </span>
                {/* período à esquerda no desktop */}
                {it.period && (
                  <span className="mb-3 block font-mono text-[12px] uppercase tracking-[0.18em] text-muted md:absolute md:-left-[220px] md:top-1 md:mb-0 md:w-[180px] md:text-right">
                    {it.period}
                  </span>
                )}

                <Reveal>
                  <article onPointerMove={spotlightHandler} className={`card spotlight ${big ? 'p-7 md:p-10' : 'p-6 md:p-7'}`}>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className={`font-display font-bold tracking-[-0.03em] ${big ? 'text-[clamp(2rem,5vw,3.5rem)] leading-none' : 'text-[24px] leading-tight'}`}>
                          {it.org}
                        </h3>
                        <p className={`mt-3 font-display font-medium ${big ? 'text-[19px] text-accent' : 'text-[16px] text-muted'}`}>{it.role}</p>
                      </div>
                      <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[12px] text-muted">
                        <Icon aria-hidden className="h-3.5 w-3.5" />
                        {it.type === 'education' ? 'Formação' : 'Experiência'}
                        {it.current && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                      </span>
                    </div>
                    {it.description && (
                      <div className="mt-6 max-w-3xl space-y-4 text-[16px] leading-[1.75] text-muted">
                        {it.description.map((d, k) => (
                          <p key={k}>{d}</p>
                        ))}
                      </div>
                    )}
                    {it.tags && (
                      <ul className="mt-7 flex flex-wrap gap-2">
                        {it.tags.map((t) => (
                          <li key={t} className="rounded-full border border-line bg-white/[0.02] px-3 py-1.5 text-[13px] text-ink/80">
                            {t}
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
