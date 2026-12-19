import { useEffect, useRef, useState } from 'react';
import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BarbersSection } from './components/BarbersSection';
import { GallerySection } from './components/GallerySection';
import { ServicesSection } from './components/ServicesSection';
import { WhatsAppFormSection } from './components/WhatsAppFormSection';
import { Footer } from './components/Footer';
import { SERVICES } from './config/barbershop';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[1].name);
  const [preferredBarber, setPreferredBarber] = useState<string>('');
  const lenisRef = useRef<Lenis | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.35,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const navigateSmooth = (href: string) => {
    const id = href.replace(/^#/, '');
    if (!id || id === 'inicio') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.2 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -84, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToBooking = () => {
    navigateSmooth('#agendar');
  };

  const handleSelectServiceFromCard = (serviceName: string) => {
    setSelectedService(serviceName);
    scrollToBooking();
  };

  const handleSelectBarberFromCard = (barberName: string) => {
    setPreferredBarber(barberName);
    scrollToBooking();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink font-sans">
        {/* Top Smooth Scroll Progress Bar */}
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[3px] bg-obsidian origin-left z-[60] pointer-events-none"
        />

        <Header onBookClick={scrollToBooking} onNavigate={navigateSmooth} />

        <main>
          <Hero onBookClick={scrollToBooking} onNavigate={navigateSmooth} />
          <AboutSection />
          <TestimonialsSection />
          <BarbersSection
            onSelectBarber={handleSelectBarberFromCard}
            onBookClick={scrollToBooking}
          />
          <GallerySection />
          <ServicesSection
            selectedService={selectedService}
            onSelectService={handleSelectServiceFromCard}
          />
          <WhatsAppFormSection
            selectedService={selectedService}
            onChangeService={setSelectedService}
            preferredBarber={preferredBarber}
          />
        </main>

        <Footer onNavigate={navigateSmooth} />
        <SpeedInsights />
      </div>
    </MotionConfig>
  );
}
