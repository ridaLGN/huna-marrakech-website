import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Clock } from 'lucide-react';
import { promotions, type Promotion } from '../../content/site';
import { Img } from '../ui/Img';
import { ClipReveal, MaskLines, Reveal, SectionHeading, Sparkle } from '../ui/primitives';

function PriceSticker({ price, oldPrice }: { price: string; oldPrice?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="grid size-32 place-items-center rounded-full bg-cream text-center text-burgundy-deep shadow-[0_20px_40px_-12px_rgb(0_0_0/0.45)] sm:size-40"
      initial={reduce ? false : { scale: 0, rotate: -40 }}
      whileInView={{ scale: 1, rotate: -10 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 160, damping: 14, delay: 0.4 }}
    >
      <div>
        {oldPrice && (
          <s className="block text-xs font-semibold tracking-widest text-charcoal/50">
            <span className="sr-only">Instead of </span>
            {oldPrice}
          </s>
        )}
        <span className="block font-logo text-4xl leading-none sm:text-5xl">{price.split(' ')[0]}</span>
        <span className="eyebrow mt-1 block text-[0.6rem]">{price.split(' ').slice(1).join(' ')} only</span>
      </div>
    </motion.div>
  );
}

/** Big campaign: the 5:30 coffee break */
function FeaturedPromo({ promo }: { promo: Promotion }) {
  return (
    <article className="on-dark grain relative isolate overflow-hidden bg-burgundy text-cream">
      {/* Oversized outlined time in the background */}
      <p
        className="pointer-events-none absolute -bottom-[0.18em] -left-[0.04em] -z-10 font-logo text-[clamp(10rem,34vw,30rem)] leading-none text-transparent select-none [-webkit-text-stroke:1.5px_rgb(248_243_232/0.14)]"
        aria-hidden="true"
      >
        5:30
      </p>
      <div className="grid lg:grid-cols-2">
        <div className="flex flex-col justify-center p-7 py-12 sm:p-12 lg:p-16 xl:p-20">
          <p className="eyebrow flex items-center gap-3 text-cream/70">
            <Sparkle className="size-3" /> {promo.campaign}
          </p>
          <h3 className="mt-6 font-logo text-[clamp(3rem,7vw,6rem)] leading-[0.9] uppercase">
            <MaskLines lines={promo.titleLines ?? [promo.title]} />
          </h3>
          <p className="mt-5 font-hand text-2xl text-beige sm:text-3xl">{promo.subtitle}</p>
          {promo.items && (
            <ul className="mt-8 space-y-3 border-l-2 border-cream/30 pl-5">
              {promo.items.map((it, i) => (
                <li key={it} className={i < 2 ? 'font-display text-2xl' : 'text-cream/75'}>
                  {i === 1 && <span className="mr-2 text-cream/50">+</span>}
                  {it}
                </li>
              ))}
            </ul>
          )}
          <p className="mt-8 max-w-md leading-relaxed text-cream/80">{promo.description}</p>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a href={promo.cta.href} className="btn btn-cream group">
              {promo.cta.label}
              <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
            </a>
            {promo.schedule && (
              <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-cream/80">
                <Clock className="size-4" aria-hidden="true" /> {promo.schedule}
              </span>
            )}
          </div>
        </div>

        <div className="relative min-h-[460px] sm:min-h-[560px]">
          <ClipReveal className="absolute inset-0">
            <Img image={promo.image.key} alt={promo.image.alt} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full" />
          </ClipReveal>
          {promo.price && (
            <div className="absolute top-6 right-6 sm:top-10 sm:right-10">
              <PriceSticker price={promo.price} oldPrice={promo.oldPrice} />
            </div>
          )}
          {promo.stickers?.map((s, i) => (
            <Reveal
              key={s.key}
              delay={0.3 + i * 0.15}
              className={`absolute w-[38%] max-w-[210px] bg-offwhite p-2 pb-8 shadow-[0_25px_50px_-15px_rgb(0_0_0/0.5)] ${
                i === 0 ? 'bottom-8 left-6 -rotate-6 sm:left-10' : 'bottom-20 left-[40%] rotate-[5deg] sm:left-[44%]'
              }`}
            >
              <Img image={s.key} alt={s.alt} sizes="210px" className="aspect-[4/5] w-full" />
              {s.label && (
                <span className="absolute inset-x-0 bottom-1.5 text-center font-hand text-lg text-burgundy">{s.label}</span>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </article>
  );
}

const themes = {
  cream: { card: 'bg-beige text-burgundy-deep', eyebrow: 'text-burgundy', btn: 'btn-burgundy', sub: 'text-burgundy' },
  matcha: { card: 'bg-[#6f7d3c] text-cream on-dark', eyebrow: 'text-cream/75', btn: 'btn-cream', sub: 'text-[#e4ecc4]' },
  burgundy: { card: 'bg-burgundy text-cream on-dark', eyebrow: 'text-cream/75', btn: 'btn-cream', sub: 'text-beige' },
};

function PromoCard({ promo, index }: { promo: Promotion; index: number }) {
  const t = themes[promo.theme];
  return (
    <Reveal as="article" delay={index * 0.12} className={`group relative flex flex-col overflow-hidden ${t.card} ${index % 2 ? 'lg:mt-24' : ''}`}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <Img
          image={promo.image.key}
          alt={promo.image.alt}
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="h-full w-full"
          imgClassName="transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-105"
        />
        {promo.stickers?.slice(0, 1).map((s) => (
          <div key={s.key} className="absolute right-5 -bottom-2 w-[30%] max-w-[170px] rotate-6 bg-offwhite p-1.5 pb-6 shadow-xl">
            <Img image={s.key} alt={s.alt} sizes="170px" className="aspect-[4/5] w-full" />
          </div>
        ))}
      </div>
      <div className="flex flex-1 flex-col p-7 sm:p-10">
        <p className={`eyebrow ${t.eyebrow}`}>{promo.campaign}</p>
        <h3 className="mt-4 font-logo text-[clamp(2.4rem,4.4vw,3.8rem)] leading-[0.92] uppercase">{promo.title}</h3>
        <p className={`mt-3 font-hand text-2xl ${t.sub}`}>{promo.subtitle}</p>
        <p className="mt-5 max-w-md leading-relaxed opacity-85">{promo.description}</p>
        {promo.price && <p className="mt-5 font-display text-3xl">{promo.price}</p>}
        <div className="mt-auto pt-8">
          <a href={promo.cta.href} className={`btn ${t.btn} group/btn`}>
            {promo.cta.label}
            <ArrowRight className="size-4 transition-transform duration-500 group-hover/btn:translate-x-1" aria-hidden="true" />
          </a>
        </div>
      </div>
    </Reveal>
  );
}

export function Promotions() {
  const live = promotions.filter((p) => p.active);
  if (!live.length) return null;
  const [featured, ...rest] = live;
  return (
    <section id="offers" aria-labelledby="offers-title" className="bg-offwhite py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <SectionHeading
          id="offers-title"
          eyebrow="Offers & moments"
          title={['Little rituals,', <span key="t" className="display-italic font-normal text-burgundy">big mood.</span>]}
          className="mb-14 sm:mb-20"
        />
        <FeaturedPromo promo={featured} />
        {rest.length > 0 && (
          <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-2 lg:gap-10">
            {rest.map((p, i) => (
              <PromoCard key={p.id} promo={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
