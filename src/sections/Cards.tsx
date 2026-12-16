import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import type { CardsBlock } from '@/content/types';
import { Reveal, SectionHeader } from '@/components/ui/motion';
import { spotlightHandler } from '@/lib/hooks';

type Item = CardsBlock['items'][number];

/** Ícone "3D": hexágono em perspectiva, gira e acende no hover. */
function IconCore({ Icon }: { Icon: Item['icon'] }) {
  return (
    <div className="relative h-16 w-16 [perspective:400px]">
      <div className="absolute inset-0 rounded-2xl border border-line bg-gradient-to-br from-white/[0.06] to-transparent transition-all duration-700 [transform-style:preserve-3d] group-hover:border-accent/70 group-hover:[transform:rotateX(18deg)_rotateY(-24deg)]">
        <div className="absolute inset-2 rounded-xl border border-white/[0.05] [transform:translateZ(12px)]" />
      </div>
      <div className="absolute inset-0 rounded-2xl bg-accent/0 blur-xl transition-all duration-500 group-hover:bg-accent/40" />
      <Icon aria-hidden className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 text-ink transition-colors duration-500 group-hover:text-accent" strokeWidth={1.5} />
    </div>
  );
}

function TiltCard({ item, index }: { item: Item; index: number }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 });

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    spotlightHandler(e);
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <Reveal delay={0.08 * index} className="h-full [perspective:1200px]">
      <motion.article
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry }}
        className="card spotlight group flex h-full flex-col p-7 transition-colors duration-500 hover:bg-surface md:p-9"
      >
        <div className="flex items-start justify-between">
          <IconCore Icon={item.icon} />
          <span className="font-mono text-[13px] text-muted transition-colors group-hover:text-accent">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <h3 className="mt-10 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.05] tracking-[-0.025em]">{item.title}</h3>
        <ul className="mt-6 space-y-2.5">
          {item.points.map((p) => (
            <li key={p} className="flex gap-3 text-[15px] leading-snug text-muted">
              <span aria-hidden className="mt-[0.55em] h-px w-3 shrink-0 bg-accent/70 transition-all duration-500 group-hover:w-5" />
              {p}
            </li>
          ))}
        </ul>
      </motion.article>
    </Reveal>
  );
}

export function Cards({ block }: { block: CardsBlock }) {
  return (
    <section id={block.id} className="relative py-24 md:py-32">
      <div className="container-site">
        <SectionHeader label={block.label} title={block.title} intro={block.intro} />
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          {block.items.map((it, i) => (
            <TiltCard key={it.title} item={it} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
