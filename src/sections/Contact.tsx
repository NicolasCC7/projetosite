import { ArrowUpRight, Link as LinkIcon, Mail, MessageCircle } from 'lucide-react';
import { siGithub } from 'simple-icons';
import type { ContactBlock } from '@/content/types';
import { site } from '@/content/site.config';
import { Reveal, RevealText } from '@/components/ui/motion';
import { spotlightHandler } from '@/lib/hooks';

function ChannelIcon({ kind }: { kind: ContactBlock['channels'][number]['icon'] }) {
  const cls = 'h-5 w-5';
  switch (kind) {
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="currentColor" aria-hidden>
          <path d={siGithub.path} />
        </svg>
      );
    case 'linkedin':
      return <span className="font-display text-[17px] font-bold leading-none tracking-tighter" aria-hidden>in</span>;
    case 'email':
      return <Mail aria-hidden className={cls} />;
    case 'whatsapp':
      return <MessageCircle aria-hidden className={cls} />;
    default:
      return <LinkIcon aria-hidden className={cls} />;
  }
}

export function Contact({ block }: { block: ContactBlock }) {
  const channels = block.channels.filter((c) => c.href || site.showPlaceholders);
  return (
    <section id={block.id} className="relative overflow-hidden pb-16 pt-28 md:pt-40">
      <div aria-hidden className="absolute bottom-[-30%] left-1/2 h-[70vmin] w-[110vmin] -translate-x-1/2 rounded-full bg-accent/25 blur-[140px]" />
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,#000_40%,#000_70%,transparent)]" />

      <div className="container-site relative">
        <Reveal>
          <span className="label">{block.label}</span>
        </Reveal>
        <RevealText
          text={block.title}
          highlight={block.highlight}
          className="mt-8 max-w-[14ch] font-display text-[clamp(2.75rem,8.5vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
        />

        <ul className="mt-16 grid gap-3 md:grid-cols-3">
          {channels.map((c, i) => {
            const ready = !!c.href;
            const ext = c.href?.startsWith('http');
            const inner = (
              <>
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line transition-all duration-500 ${ready ? 'group-hover:border-accent group-hover:bg-accent group-hover:text-white' : ''}`}>
                  <ChannelIcon kind={c.icon} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-[19px] font-medium tracking-tight">{c.label}</span>
                  <span className="block truncate text-[14px] text-muted">{ready ? c.handle || c.href?.replace(/^mailto:/, '') : 'Em breve'}</span>
                </span>
                {ready && <ArrowUpRight aria-hidden className="h-5 w-5 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />}
              </>
            );
            return (
              <Reveal as="li" key={c.label} delay={0.08 * i}>
                {ready ? (
                  <a
                    href={c.href}
                    onPointerMove={spotlightHandler}
                    {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="card spotlight group flex min-h-[88px] items-center gap-4 p-5 transition-transform duration-300 hover:-translate-y-1"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="flex min-h-[88px] items-center gap-4 rounded-2xl border border-dashed border-line p-5 opacity-60">{inner}</div>
                )}
              </Reveal>
            );
          })}
        </ul>

        <footer className="mt-28 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-[13px] text-muted sm:flex-row sm:items-center">
          <span className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgb(var(--accent))]" />
            {site.footer.signature}
          </span>
          <span>
            {site.footer.note ?? `© ${new Date().getFullYear()} ${site.brand.name}`}
            <a href="#top" className="ml-6 hover:text-ink">
              ↑ Topo
            </a>
          </span>
        </footer>
      </div>
    </section>
  );
}
