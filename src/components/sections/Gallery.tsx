import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useRef } from 'react';
import { gallery } from '../../content/site';
import { Img } from '../ui/Img';
import { ClipReveal, Reveal, SectionHeading } from '../ui/primitives';

type Item = (typeof gallery)[number];

// Different aspect ratios keep the grid editorial rather than uniform
const aspects = ['aspect-[3/4]', 'aspect-[4/5]', 'aspect-[3/4]', 'aspect-square'];

function Column({ items, y, offset, col }: { items: Item[]; y: MotionValue<string>; offset: string; col: number }) {
  return (
    <motion.div style={{ y }} className={`flex flex-col gap-4 sm:gap-6 ${offset}`}>
      {items.map((item, i) => (
        <figure key={item.key} className="group relative">
          <ClipReveal delay={i * 0.08} className="relative overflow-hidden">
            <Img
              image={item.key}
              alt={item.alt}
              sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw"
              className={`${aspects[(i + col) % aspects.length]} w-full`}
              imgClassName="transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.07]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </ClipReveal>
          <figcaption className="pointer-events-none absolute bottom-3 left-4 translate-y-2 font-hand text-xl text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            {item.caption}
          </figcaption>
        </figure>
      ))}
    </motion.div>
  );
}

export function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const speeds = [40, -40, 70, -20];
  const ys = [
    useTransform(scrollYProgress, [0, 1], ['0px', reduce ? '0px' : `${speeds[0]}px`]),
    useTransform(scrollYProgress, [0, 1], ['0px', reduce ? '0px' : `${speeds[1]}px`]),
    useTransform(scrollYProgress, [0, 1], ['0px', reduce ? '0px' : `${speeds[2]}px`]),
    useTransform(scrollYProgress, [0, 1], ['0px', reduce ? '0px' : `${speeds[3]}px`]),
  ];
  // 4 columns on desktop, 2 on mobile (columns 3–4 merge into 1–2)
  const cols = [0, 1, 2, 3].map((c) => gallery.filter((_, i) => i % 4 === c));
  const offsets = ['', 'lg:mt-24', 'lg:mt-10', 'lg:mt-36'];

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative overflow-hidden bg-cream py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <SectionHeading
            id="gallery-title"
            eyebrow="The Huna experience"
            title={['Come for the coffee,', <span key="t" className="display-italic font-normal text-burgundy">stay for the feeling.</span>]}
            className="lg:col-span-9"
          />
          <Reveal delay={0.2} className="lg:col-span-3">
            <p className="font-hand text-2xl leading-snug text-burgundy lg:text-right">
              burgundy zellige, steel stools, walnut tables… and you ♡
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="mx-auto mt-16 max-w-[1220px] sm:mt-24">
          {/* Mobile / tablet: two or three simple columns */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:hidden">
            {gallery.map((item, i) => (
              <figure key={item.key} className={`relative ${i % 2 ? 'mt-8 sm:mt-0' : ''} ${i % 3 === 1 ? 'sm:mt-10' : ''}`}>
                <ClipReveal className="overflow-hidden">
                  <Img
                    image={item.key}
                    alt={item.alt}
                    sizes="(min-width: 640px) 33vw, 50vw"
                    className={`${aspects[i % aspects.length]} w-full`}
                  />
                </ClipReveal>
                <figcaption className="mt-2 font-hand text-lg leading-none text-burgundy">{item.caption}</figcaption>
              </figure>
            ))}
          </div>
          {/* Desktop: four parallax columns */}
          <div className="hidden grid-cols-4 gap-6 lg:grid">
            {cols.map((items, c) => (
              <Column key={c} col={c} items={items} y={ys[c]} offset={offsets[c]} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
