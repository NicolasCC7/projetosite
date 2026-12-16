import { AnimatePresence, motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { site } from '@/content/site.config';

const links = site.sections.filter((s) => s.enabled !== false && s.nav).map((s) => ({ id: s.id, label: s.nav! }));

export function Nav() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('');

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 24));

  // Destaca o link da seção visível
  useEffect(() => {
    const els = links.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2">
        Pular para o conteúdo
      </a>
      <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[55] h-[2px] origin-left bg-accent" style={{ scaleX: progress }} />
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'border-b border-line/70 bg-bg/70 backdrop-blur-xl' : 'border-b border-transparent'
        }`}
      >
        <nav className="container-site flex h-[68px] items-center justify-between" aria-label="Principal">
          <a href="#top" className="group flex items-center gap-3" aria-label={`${site.brand.name} — início`}>
            <span className="relative grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface font-display text-[13px] font-bold tracking-tight transition-colors group-hover:border-accent">
              {site.brand.monogram}
              <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgb(var(--accent))]" />
            </span>
            <span className="hidden font-display text-[15px] font-medium tracking-tight sm:block">{site.brand.name}</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className={`relative rounded-full px-4 py-2 text-[14px] transition-colors ${active === l.id ? 'text-ink' : 'text-muted hover:text-ink'}`}
                >
                  {active === l.id && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/[0.06]" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
                  )}
                  <span className="relative">{l.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            {site.nav.cta && (
              <a
                href={site.nav.cta.href}
                className="hidden min-h-[40px] items-center rounded-full border border-accent/60 px-5 text-[14px] font-medium transition-all hover:bg-accent hover:shadow-[0_0_30px_-5px_rgb(var(--accent))] sm:inline-flex"
              >
                {site.nav.cta.label}
              </a>
            )}
            <button
              onClick={() => setOpen((o) => !o)}
              className="grid h-11 w-11 place-items-center rounded-full border border-line md:hidden"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-center bg-bg/95 px-8 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ul className="space-y-2">
              {links.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                  <a href={`#${l.id}`} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-2 font-display text-4xl font-semibold tracking-tight">
                    <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
