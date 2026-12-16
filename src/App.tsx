import { MotionConfig } from 'framer-motion';
import { site } from '@/content/site.config';
import { Nav } from '@/components/ui/Nav';
import { Cursor } from '@/components/ui/Cursor';
import { RenderBlock } from '@/sections/registry';

export default function App() {
  const blocks = site.sections.filter((b) => b.enabled !== false);
  const heroIdx = blocks.findIndex((b) => b.kind === 'hero');
  const hero = heroIdx >= 0 ? blocks[heroIdx] : null;
  const rest = blocks.filter((_, i) => i !== heroIdx);

  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      {site.effects.customCursor && <Cursor />}
      {site.effects.grain && <div aria-hidden className="grain" />}
      {hero && <RenderBlock block={hero} />}
      <main id="main">
        {rest.map((b) => (
          <RenderBlock key={b.id} block={b} />
        ))}
      </main>
    </MotionConfig>
  );
}
