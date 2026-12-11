import { ArrowUpRight, Clock, MapPin, Navigation } from 'lucide-react';
import { brand } from '../../content/site';
import { InstagramIcon, OpenBadge, Reveal, SectionHeading } from '../ui/primitives';

export function Location() {
  const { address, hours } = brand;

  return (
    <section id="visit" aria-labelledby="visit-title" className="bg-offwhite py-24 sm:py-32 lg:py-40">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            id="visit-title"
            eyebrow="Find us"
            title={['Your next', <span key="t" className="display-italic font-normal text-burgundy">coffee stop.</span>]}
          />

          <Reveal delay={0.15}>
            <address className="mt-12 not-italic">
              <p className="flex items-start gap-4">
                <MapPin className="mt-1 size-5 shrink-0 text-burgundy" aria-hidden="true" />
                <span className="text-lg leading-relaxed">
                  <strong className="block font-display text-2xl font-medium text-burgundy-deep">HUNA Marrakech</strong>
                  {address.street}
                  <br />
                  {address.neighbourhood}, {address.city}, {address.country}
                </span>
              </p>
              <div className="mt-8 flex items-start gap-4">
                <Clock className="mt-1 size-5 shrink-0 text-burgundy" aria-hidden="true" />
                <div className="text-lg">
                  <p className="font-display text-2xl text-burgundy-deep">
                    {hours.open} – {hours.close}
                  </p>
                  <p className="text-charcoal/70">{hours.days}</p>
                  <OpenBadge className="mt-3 text-xs font-semibold tracking-[0.15em] text-charcoal/70 uppercase" />
                </div>
              </div>
            </address>
          </Reveal>

          <Reveal delay={0.25} className="mt-12 flex flex-col gap-3 sm:flex-row">
            <a href={brand.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-burgundy group">
              <Navigation className="size-4" aria-hidden="true" /> Get directions
              <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
            </a>
            <a href={brand.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-burgundy">
              <InstagramIcon className="size-4" /> Message us
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="relative h-[420px] overflow-hidden bg-beige sm:h-[520px] lg:h-full lg:min-h-[600px]">
            <iframe
              title={`Map: HUNA, ${address.street}, ${address.city}`}
              src={brand.mapsEmbed}
              className="absolute inset-0 h-full w-full border-0 [filter:grayscale(0.35)_sepia(0.12)] transition-[filter] duration-700 hover:[filter:none]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
