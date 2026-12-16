import { lazy, Suspense } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { HeroBlock } from '@/content/types';
import { site } from '@/content/site.config';
import { MagneticButton } from '@/components/ui/Button';
import { RevealText } from '@/components/ui/motion';

const HeroScene = lazy(() => import('@/components/three/HeroScene'));
const ease = [0.22, 1, 0.36, 1] as const;

export function Hero({ block }: { block: HeroBlock }) {
  const reduce = useReducedMotion() ?? false;
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease, delay },
  });
  const [first, ...rest] = block.name.split(' ');

  return (
    <section id={block.id} className="relative flex min-h-[100svh] items-center overflow-hidden pt-[68px]">
      {/* fundo: grade + brilho vermelho + cena 3D */}
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_45%,#000_30%,transparent_75%)]" />
      <div aria-hidden className="absolute right-[-10%] top-[10%] h-[70vmin] w-[70vmin] rounded-full bg-accent/20 blur-[120px] lg:right-[5%]" />
      {site.effects.hero3d && (
        <Suspense fallback={null}>
          <HeroScene reduced={reduce} />
        </Suspense>
      )}
      {/* véus para legibilidade */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bg via-bg/70 to-transparent max-lg:via-bg/40 max-lg:from-bg/80" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />

      <div className="container-site relative z-10 pointer-events-none">
        <div className="max-w-[760px] pointer-events-auto">
          {block.eyebrow && (
            <motion.div {...fade(0.1)} className="mb-7 inline-flex items-center gap-3 rounded-full border border-line bg-surface/60 px-4 py-2 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-accent" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="font-mono text-[11px] tracking-[0.06em] text-muted sm:text-[12px] sm:tracking-[0.14em]">{block.eyebrow}</span>
            </motion.div>
          )}

          <h1 className="font-display font-bold leading-[0.86] tracking-[-0.055em]">
            <RevealText as="p" immediate delay={0.2} text={first} className="text-[clamp(3.6rem,13vw,9.5rem)]" />
            <RevealText
              as="p"
              immediate
              delay={0.35}
              text={rest.join(' ')}
              className="text-[clamp(3.6rem,13vw,9.5rem)] text-transparent [-webkit-text-stroke:1.5px_rgb(var(--ink))]"
            />
            <span className="sr-only">{block.name}</span>
          </h1>

          <motion.p {...fade(0.7)} className="mt-8 max-w-xl font-display text-[clamp(1.35rem,2.6vw,2rem)] font-medium leading-tight tracking-tight">
            {block.headline.split(' ').map((w, i, arr) =>
              i >= arr.length - 2 ? (
                <span key={i} className="text-accent">
                  {w}{' '}
                </span>
              ) : (
                w + ' '
              ),
            )}
          </motion.p>

          <motion.ul {...fade(0.85)} className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px] text-muted">
            {block.roles.map((r, i) => (
              <li key={r} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden className="h-1 w-1 rotate-45 bg-accent" />}
                {r}
              </li>
            ))}
          </motion.ul>

          <motion.div {...fade(1)} className="mt-10 flex flex-wrap gap-3">
            <MagneticButton href={block.primaryCta.href}>{block.primaryCta.label}</MagneticButton>
            <MagneticButton href={block.secondaryCta.href} variant="ghost">
              {block.secondaryCta.label}
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {block.scrollHint && (
        <motion.a
          href="#main"
          {...fade(1.3)}
          className="absolute bottom-8 left-1/2 z-10 hidden sm:flex -translate-x-1/2 flex-col items-center gap-3 text-muted transition-colors hover:text-ink"
          aria-label="Rolar para o conteúdo"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.3em]">{block.scrollHint}</span>
          <span className="flex h-10 w-6 justify-center rounded-full border border-line pt-2">
            <span className="scroll-dot h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
        </motion.a>
      )}
    </section>
  );
}
