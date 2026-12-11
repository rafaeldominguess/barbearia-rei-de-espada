import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BARBERSHOP_CONFIG, NAV_LINKS } from '../config/barbershop';

interface HeaderProps {
  onBookClick: () => void;
  onNavigate: (href: string) => void;
}

export function Header({ onBookClick, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 110);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(href);
  };

  return (
    <>
      {/* TOP BAR MOBILE & TABLET (< lg) — Clean dedicated bar outside Hero rounded border */}
      <header
        className={`lg:hidden fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          mobileMenuOpen
            ? 'bg-obsidian border-b border-white/10'
            : scrolled
            ? 'bg-white/85 backdrop-blur-md border-b border-black/10 shadow-soft'
            : 'bg-canvas border-b border-black/[0.06]'
        }`}
      >
        <div className="px-4 sm:px-6 h-[68px] flex items-center justify-between">
          <a
            href="#inicio"
            onClick={(e) => handleAnchorClick(e, '#inicio')}
            className={`inline-flex items-center gap-2.5 font-extrabold text-base sm:text-lg tracking-[-0.03em] transition-colors duration-300 ${
              mobileMenuOpen ? 'text-white/95' : 'text-ink/90'
            }`}
          >
            <img
              src={BARBERSHOP_CONFIG.logo}
              alt={BARBERSHOP_CONFIG.fullName}
              className={`w-10 h-10 rounded-full object-cover bg-white p-0.5 border shrink-0 ${
                mobileMenuOpen ? 'border-white/20' : 'border-black/10'
              }`}
            />
            <span className="uppercase">REI DE ESPADA</span>
          </a>

          <div className="flex items-center gap-2.5">
            {!mobileMenuOpen && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookClick();
                }}
                className="hidden sm:inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full text-xs font-semibold tracking-tight bg-obsidian text-white hover:bg-neutral-700 transition-colors duration-300 ease-out"
              >
                <span>Agendar horário</span>
                <span className="w-7 h-7 rounded-full bg-white/90 text-obsidian flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
              className={`w-10 h-10 rounded-full flex flex-col items-center justify-center gap-1.5 transition-colors duration-300 ${
                mobileMenuOpen
                  ? 'bg-white text-obsidian'
                  : 'bg-stone text-ink hover:bg-obsidian hover:text-white border border-black/[0.06]'
              }`}
            >
              <motion.span
                animate={
                  mobileMenuOpen
                    ? { rotate: 45, y: 3.5 }
                    : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="w-4 h-[1.8px] bg-current block origin-center"
              />
              <motion.span
                animate={
                  mobileMenuOpen
                    ? { rotate: -45, y: -3.5 }
                    : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="w-4 h-[1.8px] bg-current block origin-center"
              />
            </button>
          </div>
        </div>
      </header>

      {/* STICKY FLOATING HEADER DESKTOP (lg+, subtle frosted glass blur) */}
      <AnimatePresence>
        {scrolled && (
          <motion.header
            initial={{ y: -88, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -88, opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block fixed top-4 inset-x-0 z-50 px-6 pointer-events-none"
          >
            <div className="max-w-5xl mx-auto pointer-events-auto bg-white/75 backdrop-blur-md border border-black/10 shadow-soft rounded-full pl-3.5 pr-2 h-16 flex items-center justify-between">
              <a
                href="#inicio"
                onClick={(e) => handleAnchorClick(e, '#inicio')}
                className="group inline-flex items-center gap-2.5 font-black text-base tracking-[-0.03em] text-ink/90 hover:text-ink transition-colors duration-300"
              >
                <img
                  src={BARBERSHOP_CONFIG.logo}
                  alt={BARBERSHOP_CONFIG.fullName}
                  className="w-11 h-11 rounded-full object-cover mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span className="uppercase">REI DE ESPADA</span>
              </a>

              <nav aria-label="Navegação principal">
                <ul className="flex items-center gap-7">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(e) => handleAnchorClick(e, link.href)}
                        className="text-sm font-semibold text-ink/90 hover:text-ink transition-colors duration-300 relative py-1.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-obsidian after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.22,1,0.36,1)]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                onClick={onBookClick}
                className="group inline-flex items-center gap-3 bg-obsidian hover:bg-neutral-700 text-white pl-5 pr-1.5 py-1.5 rounded-full text-sm font-semibold transition-colors duration-300 ease-out"
              >
                <span>Agendar horário</span>
                <span className="w-9 h-9 rounded-full bg-white/90 text-obsidian flex items-center justify-center">
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5" />
                </span>
              </motion.button>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* MOBILE & TABLET FULLSCREEN DRAWER — CTA button strictly last at the bottom */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-0 z-40 bg-obsidian text-white pt-[84px] pb-6 px-5 sm:px-8 flex flex-col justify-between overflow-y-auto"
          >
            <nav aria-label="Menu mobile">
              <ul className="flex flex-col divide-y divide-white/10">
                {NAV_LINKS.map((link, idx) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.06 + idx * 0.05,
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleAnchorClick(e, link.href)}
                      className="group py-3.5 sm:py-4 flex items-baseline justify-between"
                    >
                      <span className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-white/90 group-hover:text-white transition-colors duration-300">
                        {link.label}
                      </span>
                      <span className="text-xs font-medium text-white/40 group-hover:text-white/90 transition-colors duration-300 tabular-nums">
                        0{idx + 1}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.38 }}
              className="mt-6 pt-5 border-t border-white/10"
            >
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookClick();
                }}
                className="w-full bg-white hover:bg-white/90 text-obsidian font-semibold text-sm sm:text-base py-2 pl-6 pr-2 rounded-full flex items-center justify-between transition-colors duration-300 ease-out"
              >
                <span>Agendar horário agora</span>
                <span className="w-10 h-10 rounded-full bg-obsidian text-white flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
