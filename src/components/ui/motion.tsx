import { motion, useReducedMotion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';

const ease = [0.22, 1, 0.36, 1] as const;

/** Aparece ao entrar na tela (fade + leve subida). */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = 'div',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: 'div' | 'li' | 'article' | 'p';
}) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </M>
  );
}

const wordsParent: Variants = { show: { transition: { staggerChildren: 0.05 } } };
const word: Variants = {
  hidden: { y: '110%', opacity: 0 },
  show: { y: '0%', opacity: 1, transition: { duration: 0.85, ease } },
};

/** Revela o texto palavra por palavra (máscara). `highlight` pinta um trecho de vermelho. */
export function RevealText({
  text,
  className,
  highlight,
  as = 'h2',
  delay = 0,
  immediate = false,
}: {
  text: string;
  className?: string;
  highlight?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  delay?: number;
  /** anima ao montar (para a Hero), em vez de ao rolar */
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const M = motion[as];
  const hlStart = highlight ? text.lastIndexOf(highlight) : -1;
  let pos = 0;
  const parts = text.split(' ');
  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '-10% 0px' } };
  return (
    <M
      className={className}
      aria-label={text}
      initial={reduce ? false : 'hidden'}
      {...trigger}
      variants={wordsParent}
      transition={{ delayChildren: delay }}
    >
      {parts.map((w, i) => {
        const start = pos;
        pos += w.length + 1;
        const hl = hlStart >= 0 && start >= hlStart;
        return (
          <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span variants={word} className={`inline-block ${hl ? 'text-accent' : ''}`}>
              {w}
              {i < parts.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        );
      })}
    </M>
  );
}

export function SectionHeader({ label, title, intro, highlight }: { label: string; title: string; intro?: string; highlight?: string }) {
  return (
    <header className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-end">
      <div>
        <Reveal>
          <span className="label">{label}</span>
        </Reveal>
        <RevealText text={title} highlight={highlight} className="h-section mt-5" />
      </div>
      {intro && (
        <Reveal delay={0.15}>
          <p className="max-w-md text-[17px] leading-relaxed text-muted md:justify-self-end">{intro}</p>
        </Reveal>
      )}
    </header>
  );
}
