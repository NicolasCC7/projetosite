import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import type { AboutBlock } from '@/content/types';
import { Reveal, RevealText } from '@/components/ui/motion';

export function About({ block }: { block: AboutBlock }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-20%', '25%']);
  const rot = useTransform(scrollYProgress, [0, 1], [-25, 35]);

  return (
    <section ref={ref} id={block.id} className="relative overflow-hidden py-28 md:py-40">
      {/* elemento geométrico com parallax */}
      <motion.div aria-hidden style={{ y, rotate: rot }} className="pointer-events-none absolute -right-24 top-10 hidden h-[460px] w-[460px] md:block">
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <defs>
            <linearGradient id="ab-g" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="rgb(var(--accent))" stopOpacity=".9" />
              <stop offset="1" stopColor="rgb(var(--accent))" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points="100,8 180,54 180,146 100,192 20,146 20,54" fill="none" stroke="url(#ab-g)" strokeWidth=".6" />
          <polygon points="100,38 154,69 154,131 100,162 46,131 46,69" fill="none" stroke="rgb(var(--ink) / .12)" strokeWidth=".5" />
          <path d="M100 8 100 192 M20 54 180 146 M180 54 20 146" stroke="rgb(var(--ink) / .07)" strokeWidth=".4" />
          <circle cx="100" cy="100" r="3" fill="rgb(var(--accent))" />
        </svg>
      </motion.div>

      <div className="container-site relative">
        <Reveal>
          <span className="label">{block.label}</span>
        </Reveal>

        <div className="mt-8 grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <RevealText text={block.title} highlight={block.title.split(' ').pop()} className="h-section text-[clamp(3rem,9vw,7.5rem)]" />
            {block.facts && (
              <dl className="mt-14 grid grid-cols-2 border-t border-line">
                {block.facts.map((f, i) => (
                  <Reveal key={f.label} delay={0.05 * i} className="border-b border-line py-5 pr-4 odd:border-r odd:pr-6 even:pl-6">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{f.label}</dt>
                    <dd className="mt-2 font-display text-[17px] font-medium tracking-tight">{f.value}</dd>
                  </Reveal>
                ))}
              </dl>
            )}
          </div>

          <div className="space-y-7 lg:pt-4">
            {block.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.08 * i} as="p" className={i === 0 ? 'text-[clamp(1.15rem,1.8vw,1.4rem)] leading-relaxed text-ink' : 'text-[17px] leading-[1.75] text-muted'}>
                {p}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
