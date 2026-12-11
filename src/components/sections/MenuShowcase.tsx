import { ArrowUpRight } from 'lucide-react';
import { categories, type MenuCategory, type MenuTab } from '../../content/site';
import { Img } from '../ui/Img';
import { ClipReveal, Reveal, SectionHeading } from '../ui/primitives';

export const OPEN_MENU_TAB = 'huna:open-menu-tab';

function openTab(tab: MenuTab) {
  window.dispatchEvent(new CustomEvent<MenuTab>(OPEN_MENU_TAB, { detail: tab }));
}

// Editorial layout: 5 cards with different spans and aspect ratios.
const layout = [
  { col: 'sm:col-span-2 lg:col-span-7', aspect: 'aspect-[4/5] sm:aspect-[16/11]', sizes: '(min-width: 1024px) 56vw, 100vw' },
  { col: 'lg:col-span-5 lg:mt-40', aspect: 'aspect-[4/5]', sizes: '(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw' },
  { col: 'lg:col-span-4', aspect: 'aspect-[4/5]', sizes: '(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw' },
  { col: 'lg:col-span-4 lg:mt-24', aspect: 'aspect-[4/5]', sizes: '(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw' },
  { col: 'sm:col-span-2 lg:col-span-4 lg:mt-48', aspect: 'aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/5]', sizes: '(min-width: 1024px) 32vw, 100vw' },
];

function CategoryCard({ cat, index }: { cat: MenuCategory; index: number }) {
  const l = layout[index % layout.length];
  return (
    <Reveal as="article" delay={(index % 2) * 0.1} className={l.col}>
      <a
        href="#menu-board"
        onClick={() => openTab(cat.tab)}
        className="group block"
        aria-label={`Explore ${cat.title} on the menu`}
      >
        <ClipReveal className="relative overflow-hidden">
          <div className={l.aspect}>
            <Img
              image={cat.image.key}
              alt={cat.image.alt}
              sizes={l.sizes}
              className="h-full w-full"
              imgClassName="transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
            />
          </div>
          <div className="absolute inset-0 bg-burgundy-deep/0 transition-colors duration-700 group-hover:bg-burgundy-deep/25" />
          <span className="absolute top-4 left-4 bg-offwhite px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.25em] text-burgundy">
            {cat.number}
          </span>
          <span className="absolute right-4 bottom-4 grid size-14 translate-y-3 place-items-center rounded-full bg-cream text-burgundy opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 max-lg:translate-y-0 max-lg:opacity-100">
            <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
          </span>
        </ClipReveal>
        <div className="mt-5 flex items-start justify-between gap-6 border-t border-burgundy/15 pt-5">
          <div>
            <h3 className="display text-[clamp(1.8rem,3.2vw,2.8rem)] text-burgundy-deep transition-colors group-hover:text-burgundy">
              {cat.title}
            </h3>
            <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-charcoal/70">{cat.description}</p>
          </div>
        </div>
        <span className="eyebrow mt-4 inline-flex items-center gap-2 text-burgundy">
          <span className="link-draw">Explore</span>
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </span>
      </a>
    </Reveal>
  );
}

export function MenuShowcase() {
  return (
    <section id="menu" aria-labelledby="menu-title" className="relative bg-cream py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <SectionHeading
            eyebrow="Signature menu"
            title={['Made with love,', <span key="i" className="display-italic font-normal text-burgundy">served with style.</span>]}
            className="lg:col-span-8"
            id="menu-title"
          />
          <Reveal delay={0.2} className="lg:col-span-4">
            <p className="max-w-sm text-lg leading-relaxed text-charcoal/75 lg:ml-auto">
              Five little worlds, one counter. Pick a category to jump straight to the full menu and prices.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-x-8 gap-y-16 sm:mt-24 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-24">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.id} cat={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
