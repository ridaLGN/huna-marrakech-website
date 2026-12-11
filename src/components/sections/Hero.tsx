import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { brand, hero } from '../../content/site';
import { Img } from '../ui/Img';
import { MaskLines, OpenBadge, Sparkle } from '../ui/primitives';

const ease = [0.16, 1, 0.3, 1] as const;

function RotatingBadge() {
  const text = 'SPECIALTY COFFEE ✦ BRUNCH ✦ SWEETS ✦ MARRAKECH ✦';
  return (
    <div className="relative size-24 sm:size-32 lg:size-40" aria-hidden="true">
      <svg viewBox="0 0 200 200" className="absolute inset-0 animate-spin-slow motion-reduce:animate-none">
        <defs>
          <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <circle cx="100" cy="100" r="99" fill="var(--color-cream)" />
        <text fill="var(--color-burgundy)" fontSize="14" fontWeight="600" fontFamily="DM Sans Variable, sans-serif">
          {/* textLength = circumference (2π·78), so the phrase wraps the circle exactly */}
          <textPath href="#badge-circle" textLength="488" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center text-burgundy">
        <span className="font-logo text-3xl sm:text-4xl">h</span>
      </div>
    </div>
  );
}

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-30%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);

  const appear = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1, ease, delay },
  });

  return (
    <section
      id="top"
      ref={ref}
      aria-label="Welcome to Huna"
      className="on-dark grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-burgundy-deep text-cream lg:min-h-[max(100svh,760px)]"
    >
      {/* Photo: full-bleed on mobile, right panel on desktop */}
      <div className="absolute inset-0 -z-10 lg:left-[44%]">
        <motion.div className="absolute inset-0" style={{ y: imgY }}>
          <motion.div
            className="h-full w-full"
            initial={reduce ? false : { scale: 1.18 }}
            animate={ready ? { scale: 1 } : undefined}
            transition={{ duration: 2.2, ease }}
          >
            <Img
              image={hero.image.key}
              alt={hero.image.alt}
              priority
              sizes="(min-width: 1024px) 56vw, 100vw"
              className="h-full w-full"
              imgClassName="object-[60%_center]"
            />
          </motion.div>
        </motion.div>
        {/* Legibility on mobile; soft vignette on desktop */}
        <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep via-burgundy-deep/75 to-burgundy-deep/20 lg:bg-gradient-to-r lg:from-burgundy-deep/40 lg:via-transparent lg:to-transparent" />
        {/* Burgundy zellige strip, like the bar wall at HUNA */}
        <div className="zellige zellige-offset absolute inset-y-0 left-0 hidden w-[34px] lg:block" aria-hidden="true" />
      </div>

      <motion.div style={{ y: textY, opacity: fade }} className="container-x relative flex flex-1 flex-col justify-end pt-32 pb-10 lg:justify-center lg:pt-36 lg:pb-28">
        <motion.p {...appear(0.15)} className="eyebrow mb-6 flex items-center gap-3 text-cream/80 lg:mb-8">
          <Sparkle className="size-3" />
          Specialty coffee · Brunch · {brand.address.city}
        </motion.p>

        <h1 className="display text-[clamp(3.6rem,15vw,7.2rem)] lg:text-[clamp(5rem,8.6vw,9.6rem)]">
          <MaskLines
            play={ready}
            delay={0.2}
            lines={[
              hero.headline[0],
              <span key="mood" className="display-italic font-normal text-beige">
                {hero.headline[1]}
              </span>,
              <span key="huna" className="font-logo text-[1.08em] tracking-normal text-cream">
                {hero.headline[2]}
              </span>,
            ]}
          />
        </h1>

        <motion.p {...appear(0.7)} className="mt-7 max-w-md text-base leading-relaxed text-cream/85 sm:text-lg lg:mt-9">
          {hero.text}
        </motion.p>

        <motion.div {...appear(0.85)} className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-10">
          <a href={hero.primaryCta.href} className="btn btn-cream group">
            {hero.primaryCta.label}
            <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
          </a>
          <a href={hero.secondaryCta.href} className="btn btn-outline-cream">
            {hero.secondaryCta.label}
          </a>
        </motion.div>
      </motion.div>

      {/* Bottom bar */}
      <motion.div
        {...appear(1.05)}
        className="container-x relative hidden items-end justify-between pb-8 text-[0.7rem] font-medium tracking-[0.2em] uppercase text-cream/80 sm:flex"
      >
        <OpenBadge />
        <a href="#story" className="flex items-center gap-3 hover:text-cream" aria-label="Scroll to our story">
          Scroll
          <motion.span
            animate={reduce ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="size-4" aria-hidden="true" />
          </motion.span>
        </a>
      </motion.div>

      <motion.div
        className="absolute right-5 top-28 sm:right-8 lg:top-auto lg:right-auto lg:bottom-16 lg:left-[44%] lg:-translate-x-1/2"
        initial={reduce ? false : { opacity: 0, scale: 0.6, rotate: -30 }}
        animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
        transition={{ duration: 1.4, ease, delay: 0.9 }}
      >
        <RotatingBadge />
      </motion.div>
    </section>
  );
}
