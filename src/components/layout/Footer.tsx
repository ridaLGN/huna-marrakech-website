import { brand, nav } from '../../content/site';
import { InstagramIcon, Logo, MaskLines, Sparkle } from '../ui/primitives';

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="on-dark grain relative overflow-hidden bg-burgundy-deep text-cream">
      <div className="container-x pt-24 sm:pt-32">
        <p className="display text-center text-[clamp(2.2rem,7vw,6.5rem)] text-cream">
          <MaskLines
            lines={[
              <span key="a" className="display-italic font-normal">You'll understand</span>,
              'when you taste it.',
            ]}
          />
        </p>

        <div className="mt-20 grid gap-12 border-t border-cream/15 pt-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo as="p" className="text-6xl" />
            <p className="mt-5 max-w-xs leading-relaxed text-cream/75">
              {brand.tagline} {brand.slogan}
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <p className="eyebrow mb-5 text-cream/55">Explore</p>
            <ul className="space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="link-draw">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="eyebrow mb-5 text-cream/55">Visit</p>
            <address className="not-italic leading-relaxed text-cream/85">
              {brand.address.street}
              <br />
              {brand.address.neighbourhood}, {brand.address.city}
              <br />
              {brand.address.country}
            </address>
            <a href={brand.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-draw mt-3 inline-block text-sm font-semibold tracking-wider uppercase">
              Directions ↗
            </a>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow mb-5 text-cream/55">Hours</p>
            <p className="font-display text-2xl">
              {brand.hours.open} – {brand.hours.close}
            </p>
            <p className="text-cream/75">{brand.hours.days}</p>
            <a
              href={brand.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-3 border border-cream/30 px-4 py-3 text-sm transition-colors hover:bg-cream hover:text-burgundy-deep"
            >
              <InstagramIcon className="size-4" /> {brand.instagramHandle}
            </a>
          </div>
        </div>
      </div>

      {/* Giant wordmark */}
      <div className="pointer-events-none mt-16 select-none" aria-hidden="true">
        <p className="text-center font-logo text-[30vw] leading-[0.75] text-burgundy">Huna</p>
      </div>

      <div className="relative border-t border-cream/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs tracking-wider text-cream/55 sm:flex-row">
          <p>© {year} HUNA Marrakech. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Specialty coffee <Sparkle className="size-2.5" /> Brunch <Sparkle className="size-2.5" /> Sweets
          </p>
        </div>
      </div>
    </footer>
  );
}
