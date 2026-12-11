import { ArrowUpRight } from 'lucide-react';
import { brand, instagramPosts } from '../../content/site';
import { Img } from '../ui/Img';
import { ClipReveal, InstagramIcon, MaskLines, Reveal } from '../ui/primitives';

export function InstagramWall() {
  return (
    <section aria-labelledby="ig-title" className="on-dark relative overflow-hidden bg-burgundy text-cream">
      <div className="zellige absolute inset-0 opacity-[0.22]" aria-hidden="true" />
      <div className="grain absolute inset-0" aria-hidden="true" />
      <div className="container-x relative grid gap-14 py-24 sm:py-32 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-36">
        <div className="lg:col-span-4">
          <Reveal>
            <a
              href={brand.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow inline-flex items-center gap-3 text-cream/80 hover:text-cream"
            >
              <InstagramIcon className="size-4" /> {brand.instagramHandle}
            </a>
          </Reveal>
          <h2 id="ig-title" className="display mt-6 text-[clamp(2.8rem,6vw,5.4rem)]">
            <MaskLines lines={['Follow the', <span key="t" className="font-logo text-[1.08em] tracking-normal">Huna</span>, 'moment.']} />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-cream/80">
              New drinks, today's cake, little rituals. Tag us in your HUNA moment.
            </p>
            <a href={brand.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-cream group mt-9">
              Follow us on Instagram
              <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:col-span-8">
          {instagramPosts.map((post, i) => (
            <li key={post.key} className={i % 2 ? 'sm:translate-y-8' : ''}>
              <ClipReveal delay={(i % 4) * 0.08}>
                <a
                  href={post.permalink ?? brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block overflow-hidden bg-burgundy-deep"
                  aria-label={`${post.alt}. View on Instagram (opens in a new tab)`}
                >
                  <Img
                    image={post.key}
                    alt=""
                    sizes="(min-width: 1024px) 200px, (min-width: 640px) 25vw, 50vw"
                    className="aspect-square w-full"
                    imgClassName="transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute inset-0 grid place-items-center bg-burgundy-deep/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <InstagramIcon className="size-8 scale-75 transition-transform duration-500 group-hover:scale-100" />
                  </span>
                </a>
              </ClipReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
