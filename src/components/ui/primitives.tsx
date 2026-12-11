import { motion, useReducedMotion, type Variants } from 'motion/react';
import type { ReactNode } from 'react';
import { useOpenNow } from '../../lib/useOpenNow';
import { brand } from '../../content/site';

/* ---------- Logo -------------------------------------------------
   Wordmark set in a chunky display face close to HUNA's logo.
   To use the official logo file instead, export it as SVG to
   public/brand/huna-logo.svg and swap the <span> for an <img>. */
export function Logo({ className = '', as: Tag = 'span' }: { className?: string; as?: 'span' | 'p' }) {
  return (
    <Tag className={`font-logo leading-none tracking-[-0.01em] ${className}`} aria-label="Huna">
      Huna
    </Tag>
  );
}

export function InstagramIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Four-point sparkle used as a separator */
export function Sparkle({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 0c.8 6.6 4.9 11 12 12-7.1 1-11.2 5.4-12 12-.8-6.6-4.9-11-12-12 7.1-1 11.2-5.4 12-12Z" />
    </svg>
  );
}

/* ---------- Scroll reveal ---------------------------------------- */
const ease = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 40,
  className = '',
  as = 'div',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: 'div' | 'li' | 'article' | 'figure' | 'p';
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1.1, ease, delay }}
    >
      {children}
    </Comp>
  );
}

/** Headline whose lines slide up from behind a mask. */
const lineVariants: Variants = {
  hidden: { y: '110%' },
  show: (d: number) => ({ y: '0%', transition: { duration: 1.2, ease, delay: d } }),
};

export function MaskLines({
  lines,
  className = '',
  lineClassName = '',
  play,
  delay = 0,
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  /** Controlled playback; when omitted the lines play on scroll into view */
  play?: boolean;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const trigger = play !== undefined ? { animate: play ? 'show' : 'hidden' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } };
  return (
    <motion.span
      className={`block ${className}`}
      initial={reduce ? false : 'hidden'}
      {...trigger}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span className={`block ${lineClassName}`} variants={lineVariants} custom={delay + i * 0.09}>
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Image wrapper that wipes open (clip-path) when it enters the viewport. */
export function ClipReveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.3, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Marquee ---------------------------------------------- */
export function Marquee({ items, className = '' }: { items: string[]; className?: string }) {
  const row = (hidden?: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="px-6 sm:px-10">{t}</span>
          <Sparkle className="size-3.5 opacity-70 sm:size-4" />
        </span>
      ))}
    </div>
  );
  return (
    <div className={`flex overflow-hidden whitespace-nowrap ${className}`}>
      <div className="flex animate-marquee motion-reduce:animate-none">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}

/* ---------- Open now --------------------------------------------- */
export function OpenBadge({ className = '' }: { className?: string }) {
  const open = useOpenNow();
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="relative flex size-2">
        {open && <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />}
        <span className={`relative inline-flex size-2 rounded-full ${open ? 'bg-emerald-400' : 'bg-steel'}`} />
      </span>
      {open ? `Open now · until ${brand.hours.close}` : `Closed now · opens ${brand.hours.open}`}
    </span>
  );
}

/** Section heading pair used across the site */
export function SectionHeading({
  eyebrow,
  title,
  className = '',
  tone = 'dark',
  id,
}: {
  id?: string;
  eyebrow: string;
  title: ReactNode[];
  className?: string;
  tone?: 'dark' | 'light';
}) {
  return (
    <div className={className}>
      <Reveal>
        <p className={`eyebrow mb-5 flex items-center gap-3 ${tone === 'light' ? 'text-cream/70' : 'text-burgundy'}`}>
          <span className="h-px w-8 bg-current" />
          {eyebrow}
        </p>
      </Reveal>
      <h2 id={id} className={`display text-[clamp(2.6rem,7vw,6.5rem)] ${tone === 'light' ? 'text-cream' : 'text-burgundy-deep'}`}>
        <MaskLines lines={title} />
      </h2>
    </div>
  );
}
