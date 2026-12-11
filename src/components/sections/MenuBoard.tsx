import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import {
  breakfastCombos,
  brunchSavory,
  brunchSweet,
  coffee,
  extras,
  healthyJuice,
  signatures,
  type Dish,
  type Drink,
} from '../../content/menu';
import { promotions, type MenuTab } from '../../content/site';
import { Logo, Reveal, SectionHeading } from '../ui/primitives';
import { OPEN_MENU_TAB } from './MenuShowcase';

const tabs: { id: MenuTab; label: string }[] = [
  { id: 'coffee', label: 'Coffee' },
  { id: 'signatures', label: 'Signature drinks' },
  { id: 'brunch', label: 'Brunch' },
  { id: 'breakfast', label: 'Breakfast combos' },
  { id: 'sweet', label: 'Sweet' },
];

const BoardTitle = ({ children }: { children: string }) => (
  <h3 className="font-logo text-3xl tracking-wide text-burgundy uppercase sm:text-4xl">{children}</h3>
);
const SubTitle = ({ children }: { children: string }) => (
  <p className="mt-1 font-hand text-2xl text-burgundy/80">{children}</p>
);
const Price = ({ value }: { value?: number }) =>
  value === undefined ? (
    <span className="text-charcoal/30" aria-label="not available">
      –
    </span>
  ) : (
    <span className="tabular-nums">{value}</span>
  );

function DishList({ items }: { items: Dish[] }) {
  return (
    <ul className="divide-y divide-burgundy/10">
      {items.map((d) => (
        <li key={d.name} className="flex items-start justify-between gap-6 py-5">
          <div>
            <p className="font-sans text-[1.05rem] font-bold text-burgundy-deep">{d.name}</p>
            {d.description && <p className="mt-1 max-w-xl font-hand text-[1.15rem] leading-snug text-charcoal/70">{d.description}</p>}
          </div>
          <p className="shrink-0 pt-0.5 font-display text-xl text-burgundy">
            {d.price} <span className="text-xs font-sans tracking-widest text-charcoal/50">MAD</span>
          </p>
        </li>
      ))}
    </ul>
  );
}

function DrinkTable({ items, caption }: { items: Drink[]; caption: string }) {
  return (
    <table className="w-full text-left">
      <caption className="sr-only">{caption}, prices in MAD</caption>
      <thead>
        <tr className="eyebrow text-[0.62rem] text-charcoal/50">
          <th scope="col" className="pb-3 font-semibold">
            Drink
          </th>
          <th scope="col" className="w-16 pb-3 text-right font-semibold sm:w-20">
            Hot
          </th>
          <th scope="col" className="w-16 pb-3 text-right font-semibold sm:w-20">
            Iced
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-burgundy/10 border-t border-burgundy/15">
        {items.map((d) => (
          <tr key={d.name}>
            <th scope="row" className="py-3.5 pr-3 font-sans text-[1.02rem] font-semibold text-burgundy-deep">
              {d.name}
              {d.note && <span className="ml-2 font-hand text-base font-normal text-charcoal/60">({d.note})</span>}
            </th>
            <td className="py-3.5 text-right font-display text-lg text-burgundy">
              <Price value={d.hot} />
            </td>
            <td className="py-3.5 text-right font-display text-lg text-burgundy">
              <Price value={d.iced} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Panel({ tab }: { tab: MenuTab }) {
  const coffeeBreak = promotions.find((p) => p.id === 'coffee-break-530' && p.active);
  switch (tab) {
    case 'coffee':
      return (
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <BoardTitle>Drinks</BoardTitle>
            <SubTitle>Coffee</SubTitle>
            <div className="mt-6">
              <DrinkTable items={coffee} caption="Coffee" />
            </div>
          </div>
          <div>
            <BoardTitle>Extras</BoardTitle>
            <SubTitle>Make it yours</SubTitle>
            <div className="mt-3">
              <DishList items={extras} />
            </div>
          </div>
        </div>
      );
    case 'signatures':
      return (
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <BoardTitle>Drinks</BoardTitle>
            <SubTitle>Matcha & signatures</SubTitle>
            <div className="mt-6">
              <DrinkTable items={signatures} caption="Matcha and signature drinks" />
            </div>
          </div>
          <div>
            <BoardTitle>Healthy jus</BoardTitle>
            <SubTitle>Fresh & fruity</SubTitle>
            <div className="mt-3">
              <DishList items={healthyJuice} />
            </div>
          </div>
        </div>
      );
    case 'brunch':
      return (
        <div>
          <BoardTitle>Brunch</BoardTitle>
          <SubTitle>Savory</SubTitle>
          <div className="mt-3">
            <DishList items={brunchSavory} />
          </div>
        </div>
      );
    case 'breakfast':
      return (
        <div>
          <BoardTitle>Brunch</BoardTitle>
          <SubTitle>Breakfast combos</SubTitle>
          <div className="mt-3">
            <DishList items={breakfastCombos} />
          </div>
        </div>
      );
    case 'sweet':
      return (
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <BoardTitle>Brunch</BoardTitle>
            <SubTitle>Sweet</SubTitle>
            <div className="mt-3">
              <DishList items={brunchSweet} />
            </div>
          </div>
          {coffeeBreak && (
            <div className="self-start bg-burgundy p-7 text-cream sm:p-9">
              <p className="font-hand text-2xl text-cream/80">{coffeeBreak.schedule}</p>
              <p className="mt-1 font-logo text-3xl uppercase">{coffeeBreak.title}</p>
              <p className="mt-4 font-display text-xl leading-snug">{coffeeBreak.items?.slice(0, 2).join(' + ')}</p>
              {coffeeBreak.items?.[2] && <p className="mt-2 text-sm text-cream/75">{coffeeBreak.items[2]}</p>}
              <p className="mt-6 font-display text-4xl">
                {coffeeBreak.price}
                {coffeeBreak.oldPrice && (
                  <s className="ml-3 align-middle font-sans text-base text-cream/50">{coffeeBreak.oldPrice}</s>
                )}
              </p>
            </div>
          )}
        </div>
      );
  }
}

export function MenuBoard() {
  const [active, setActive] = useState<MenuTab>('coffee');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const onOpen = (e: Event) => setActive((e as CustomEvent<MenuTab>).detail);
    window.addEventListener(OPEN_MENU_TAB, onOpen);
    return () => window.removeEventListener(OPEN_MENU_TAB, onOpen);
  }, []);

  // Keep the selected tab visible in the horizontally scrolling tab bar (mobile)
  useEffect(() => {
    const el = tabRefs.current[tabs.findIndex((t) => t.id === active)];
    const bar = el?.parentElement;
    if (el && bar && bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({ left: el.offsetLeft - (bar.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
    }
  }, [active]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = tabs.findIndex((t) => t.id === active);
    const next = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const n = (next + tabs.length) % tabs.length;
    setActive(tabs[n].id);
    tabRefs.current[n]?.focus();
  };

  return (
    <section
      id="menu-board"
      aria-labelledby="menu-board-title"
      className="on-dark grain relative overflow-hidden bg-burgundy-deep py-24 sm:py-32 lg:py-40"
    >
      <div className="zellige zellige-offset pointer-events-none absolute inset-x-0 top-0 h-24 opacity-40" aria-hidden="true" />
      <div className="container-x relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="menu-board-title"
            tone="light"
            eyebrow="The full menu"
            title={['On the menu', <span key="t" className="display-italic font-normal text-beige">today.</span>]}
            className="lg:col-span-7"
          />
          <Reveal delay={0.2} className="lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-cream/75 lg:ml-auto">
              Coffee, matcha, brunch and homemade sweets. All prices in Moroccan dirhams (MAD).
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} y={60}>
          <div className="relative mt-14 bg-offwhite text-charcoal shadow-[0_50px_100px_-30px_rgb(0_0_0/0.55)] sm:mt-20">
            {/* Menu card header, like HUNA's printed menu */}
            <div className="flex flex-col items-center border-b-2 border-burgundy-deep/80 px-5 pt-10 pb-6 sm:pt-12">
              <Logo className="text-6xl text-burgundy-deep sm:text-7xl" />
            </div>

            <div
              role="tablist"
              aria-label="Menu categories"
              onKeyDown={onKeyDown}
              className="flex gap-1 overflow-x-auto border-b border-burgundy/15 px-3 [scrollbar-width:none] sm:justify-center sm:px-6"
            >
              {tabs.map((t, i) => {
                const selected = t.id === active;
                return (
                  <button
                    key={t.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    role="tab"
                    id={`tab-${t.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${t.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(t.id)}
                    className={`relative min-h-12 shrink-0 px-4 py-4 text-[0.7rem] font-semibold tracking-[0.2em] whitespace-nowrap uppercase transition-colors sm:px-5 ${
                      selected ? 'text-burgundy' : 'text-charcoal/55 hover:text-burgundy'
                    }`}
                  >
                    {t.label}
                    {selected && (
                      <motion.span layoutId="menu-tab-underline" className="absolute inset-x-3 bottom-0 h-[3px] bg-burgundy" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="min-h-[420px] px-5 py-10 sm:px-10 sm:py-14 lg:px-16">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  role="tabpanel"
                  id={`panel-${active}`}
                  aria-labelledby={`tab-${active}`}
                  tabIndex={0}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Panel tab={active} />
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="border-t border-burgundy/15 px-5 py-5 text-center font-hand text-lg text-charcoal/60">
              All drinks are made with love ♡ · Allergies or dietary needs? Just ask our team.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
