/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { TimelineSection } from './components/TimelineSection';
import { VisionSection } from './components/VisionSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#141B24]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-[#C5A059] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#060D17]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <AboutSection />
        <TimelineSection />
        <AchievementsSection />
        <GallerySection />
        <VisionSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
