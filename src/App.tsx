import { MotionConfig } from 'motion/react';
import { useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Loader } from './components/layout/Loader';
import { Navbar } from './components/layout/Navbar';
import { Gallery } from './components/sections/Gallery';
import { Hero } from './components/sections/Hero';
import { InstagramWall } from './components/sections/InstagramWall';
import { Intro } from './components/sections/Intro';
import { Location } from './components/sections/Location';
import { MenuBoard } from './components/sections/MenuBoard';
import { MenuShowcase } from './components/sections/MenuShowcase';
import { Promotions } from './components/sections/Promotions';

export default function App() {
  const [ready, setReady] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-cream focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-burgundy"
      >
        Skip to content
      </a>
      <Loader onDone={() => setReady(true)} />
      <Navbar />
      <main id="main">
        <Hero ready={ready} />
        <Intro />
        <MenuShowcase />
        <MenuBoard />
        <Promotions />
        <Gallery />
        <InstagramWall />
        <Location />
      </main>
      <Footer />
    </MotionConfig>
  );
}
