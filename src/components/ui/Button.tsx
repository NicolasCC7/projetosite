import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

/** Botão "magnético": acompanha levemente o mouse e brilha em vermelho. */
export function MagneticButton({
  href,
  children,
  variant = 'primary',
  icon = true,
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  icon?: boolean;
  external?: boolean;
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 });
  const sy = useSpring(y, { stiffness: 220, damping: 16 });

  const move = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.25);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    'group relative inline-flex min-h-[48px] items-center gap-2 overflow-hidden rounded-full px-6 text-[15px] font-medium transition-colors duration-300';
  const styles =
    variant === 'primary'
      ? 'bg-accent text-white shadow-[0_0_0_1px_rgb(var(--accent)/.6),0_10px_40px_-10px_rgb(var(--accent)/.8)] hover:shadow-[0_0_0_1px_rgb(var(--accent)),0_14px_60px_-8px_rgb(var(--accent))]'
      : 'border border-line bg-white/[0.03] text-ink backdrop-blur hover:border-accent/70 hover:bg-accent/10';

  return (
    <motion.a
      href={href}
      onPointerMove={move}
      onPointerLeave={leave}
      style={{ x: sx, y: sy }}
      className={`${base} ${styles}`}
      data-cursor="hover"
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {variant === 'primary' && (
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      )}
      <span className="relative">{children}</span>
      {icon && (
        <ArrowUpRight
          aria-hidden
          className="relative h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </motion.a>
  );
}
