import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { brand, nav } from '../../content/site';
import { InstagramIcon, Logo, OpenBadge } from '../ui/primitives';

const ease = [0.76, 0, 0.24, 1] as const;

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 600 && y > prev && !open);
  });

  // Lock scroll and close on Escape while the mobile menu is open
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const solid = scrolled && !open;

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow,padding] duration-500 ${
          solid ? 'bg-offwhite/90 py-3 text-burgundy shadow-[0_1px_0_rgb(100_29_43/0.12)] backdrop-blur-md' : 'py-5 text-cream sm:py-7'
        }`}
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.5, ease }}
      >
        <div className="container-x flex items-center justify-between gap-6">
          <a href="#top" className="relative z-10 -my-1 py-1" aria-label="Huna, back to top" onClick={() => setOpen(false)}>
            <Logo className={`transition-[font-size] duration-500 ${solid ? 'text-[2rem]' : 'text-[2.3rem] sm:text-[2.6rem]'}`} />
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-9 text-[0.72rem] font-semibold tracking-[0.22em] uppercase">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="link-draw py-1">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-10 flex items-center gap-2 sm:gap-4">
            <a
              href={brand.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="HUNA on Instagram (opens in a new tab)"
              className="grid size-11 place-items-center transition-transform duration-300 hover:-rotate-6 hover:scale-110"
            >
              <InstagramIcon />
            </a>
            <a
              href="#visit"
              className={`btn hidden min-h-11 px-5 sm:inline-flex ${solid ? 'btn-burgundy' : 'btn-cream'}`}
            >
              <MapPin className="size-4" strokeWidth={1.8} aria-hidden="true" />
              Find us
            </a>
            <button
              type="button"
              className="grid size-11 place-items-center lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-7">
                <span
                  className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-500 ${
                    open ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'
                  }`}
                />
                <span
                  className={`absolute left-0 h-[1.5px] bg-current transition-all duration-500 ${
                    open ? 'top-1/2 w-full -translate-y-1/2 -rotate-45' : 'bottom-0 w-4/6'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="on-dark grain fixed inset-0 z-40 flex flex-col overflow-y-auto bg-burgundy-deep text-cream lg:hidden"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.8, ease }}
          >
            <div className="zellige zellige-offset pointer-events-none absolute inset-y-0 right-0 w-10 opacity-60" aria-hidden="true" />
            <nav aria-label="Mobile" className="container-x flex flex-1 flex-col justify-center pt-28 pb-10">
              <ul className="space-y-1">
                {nav.map((item, i) => (
                  <li key={item.href} className="overflow-hidden">
                    <motion.a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="display group flex items-baseline gap-4 py-1.5 text-[clamp(2.8rem,12vw,4.5rem)]"
                      initial={{ y: '100%' }}
                      animate={{ y: '0%' }}
                      exit={{ y: '100%', transition: { duration: 0.3 } }}
                      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.25 + i * 0.06 }}
                    >
                      <span className="font-sans text-xs font-semibold tracking-widest text-cream/50">0{i + 1}</span>
                      <span className="transition-[font-style] group-hover:italic">{item.label}</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="container-x space-y-6 border-t border-cream/15 py-8 pr-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.6 } }}
              exit={{ opacity: 0 }}
            >
              <OpenBadge className="text-xs font-medium tracking-[0.15em] uppercase" />
              <p className="text-sm leading-relaxed text-cream/75">
                {brand.address.street}, {brand.address.neighbourhood}
                <br />
                {brand.address.city}, {brand.address.country}
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={brand.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-cream">
                  Directions <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <a href={brand.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-cream">
                  <InstagramIcon className="size-4" /> {brand.instagramHandle}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
