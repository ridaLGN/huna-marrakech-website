import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { brand, intro } from '../../content/site';
import { Img } from '../ui/Img';
import { ClipReveal, Marquee, MaskLines, Reveal } from '../ui/primitives';

export function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bigY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-8%', '8%']);
  const smallY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['30%', '-30%']);

  return (
    <section id="story" aria-labelledby="story-title" className="relative bg-offwhite">
      <Marquee
        items={['Specialty coffee', 'Brunch', 'A little something sweet', 'Matcha', 'Homemade cakes', 'Marrakech']}
        className="on-dark bg-burgundy py-4 font-display text-xl text-cream italic sm:py-5 sm:text-2xl"
      />

      <div ref={ref} className="container-x grid gap-16 py-24 sm:py-32 lg:grid-cols-12 lg:gap-12 lg:py-44">
        {/* Images */}
        <div className="relative lg:col-span-6 lg:col-start-1">
          <ClipReveal className="relative aspect-[4/5] w-[88%] overflow-hidden sm:w-[78%] lg:w-[86%]">
            <motion.div style={{ y: bigY }} className="absolute -inset-y-[10%] inset-x-0">
              <Img image={intro.image.key} alt={intro.image.alt} sizes="(min-width: 1024px) 42vw, 85vw" className="h-full w-full" />
            </motion.div>
          </ClipReveal>
          <motion.figure
            style={{ y: smallY }}
            className="absolute right-0 -bottom-10 w-[46%] max-w-[260px] border-[6px] border-offwhite shadow-[0_30px_60px_-20px_rgb(67_18_29/0.45)] sm:-bottom-6 sm:right-[4%] lg:right-0"
          >
            <ClipReveal delay={0.25}>
              <Img image={intro.detail.key} alt={intro.detail.alt} sizes="260px" className="aspect-[3/4] w-full" />
            </ClipReveal>
            <figcaption className="bg-offwhite pt-2 font-hand text-lg leading-none text-burgundy">inside Huna ♡</figcaption>
          </motion.figure>
        </div>

        {/* Copy */}
        <div className="flex flex-col justify-center lg:col-span-5 lg:col-start-8">
          <Reveal>
            <p className="eyebrow mb-6 flex items-center gap-3 text-burgundy">
              <span className="h-px w-8 bg-current" />
              {intro.eyebrow}
            </p>
          </Reveal>
          <h2 id="story-title" className="display text-[clamp(2.8rem,7vw,6.2rem)] text-burgundy-deep">
            <MaskLines
              lines={[
                'A little more',
                <span key="t" className="display-italic font-normal text-burgundy">
                  than coffee.
                </span>,
              ]}
            />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-charcoal/80 sm:text-xl">{intro.text}</p>
          </Reveal>

          <Reveal delay={0.25}>
            <dl className="mt-12 grid grid-cols-3 border-y border-burgundy/15">
              {intro.facts.map((f, i) => (
                <div key={f.label} className={`py-5 ${i ? 'border-l border-burgundy/15 pl-4 sm:pl-6' : ''}`}>
                  <dt className="eyebrow text-[0.6rem] text-charcoal/55">{f.label}</dt>
                  <dd className="mt-2 font-display text-xl text-burgundy-deep sm:text-2xl">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.35}>
            <p className="mt-10 font-hand text-2xl text-burgundy sm:text-3xl">{brand.slogan}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
