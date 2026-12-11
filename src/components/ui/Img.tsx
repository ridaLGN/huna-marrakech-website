import { useState, type CSSProperties } from 'react';
import manifest from '../../data/images.generated.json';

type Entry = { src: string; width: number; height: number; widths: number[]; blur: string };
const images = manifest as Record<string, Entry>;

type Props = {
  /** Key from images-src, e.g. "huna/storefront" */
  image: string;
  alt: string;
  /** The `sizes` attribute: how wide the image is displayed */
  sizes?: string;
  className?: string;
  imgClassName?: string;
  style?: CSSProperties;
  /** Above-the-fold images: load eagerly with high priority */
  priority?: boolean;
};

/** Responsive AVIF/WebP picture with a blurred preview while loading. */
export function Img({ image, alt, sizes = '100vw', className = '', imgClassName = '', style, priority }: Props) {
  const entry = images[image];
  const [loaded, setLoaded] = useState(false);
  if (!entry) {
    if (import.meta.env.DEV) console.warn(`[Img] Unknown image "${image}". Did you run npm run images?`);
    return <div className={`bg-beige ${className}`} role="img" aria-label={alt} />;
  }
  const set = (ext: string) => entry.widths.map((w) => `${entry.src}-${w}.${ext} ${w}w`).join(', ');
  const fallback = `${entry.src}-${entry.widths[Math.min(1, entry.widths.length - 1)]}.webp`;

  return (
    <div
      className={`relative overflow-hidden bg-beige ${className}`}
      style={{ backgroundImage: `url(${entry.blur})`, backgroundSize: 'cover', backgroundPosition: 'center', ...style }}
    >
      <picture>
        <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
        <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
        <img
          src={fallback}
          alt={alt}
          width={entry.width}
          height={entry.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setLoaded(true)}
          ref={(el) => {
            if (el?.complete && el.naturalWidth) setLoaded(true);
          }}
          className={`h-full w-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      </picture>
    </div>
  );
}
