import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowDown, Star, Clock } from 'lucide-react';
import { BARBERSHOP_CONFIG, HERO_SPECS, NAV_LINKS } from '../config/barbershop';

interface HeroProps {
  onBookClick: () => void;
  onNavigate: (href: string) => void;
}

export function Hero({ onBookClick, onNavigate }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.35]);

  const handleAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <section
      id="inicio"
      className="pt-[80px] px-3 sm:pt-[84px] sm:px-5 lg:pt-5 lg:px-6 max-w-[1440px] mx-auto"
    >
      {/* FRAMED ARCHITECTURAL HERO — Starts cleanly below mobile/tablet header */}
      <div
        ref={containerRef}
        className="relative min-h-[76vh] sm:min-h-[82vh] lg:min-h-[88vh] flex flex-col justify-between"
      >
        {/* Dark Photo Container */}
        <div className="absolute inset-0 z-0 rounded-[32px] sm:rounded-[40px] lg:rounded-b-[48px] lg:rounded-t-none overflow-hidden bg-obsidian">
          <motion.div
            style={{ y: imageY, scale: imageScale }}
            className="absolute inset-0 pointer-events-none"
          >
            <img
              src="/images/hero-barber.jpg"
              alt="Interior contemporâneo da Barbearia Rei de Espada em Santa Maria"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-obsidian/45 to-obsidian/85" />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian/70 via-transparent to-obsidian/35" />
          </motion.div>
        </div>

        {/* DESKTOP SCULPTURAL NOTCHED TOP BAR — Seamless white canvas + bold rounded cutouts */}
        <div className="hidden lg:flex relative z-20 items-start justify-between">
          {/* Left Carved Brand Tab with Official Heraldic Logo */}
          <motion.div
            initial={{ y: -14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative -top-px -left-px bg-canvas pr-8 pl-5 pt-2.5 pb-4 rounded-br-[38px] flex items-center gap-3"
          >
            <a
              href="#inicio"
              onClick={(e) => handleAnchor(e, '#inicio')}
              className="group inline-flex items-center gap-3"
            >
              <img
                src={BARBERSHOP_CONFIG.logo}
                alt={BARBERSHOP_CONFIG.fullName}
                className="w-14 h-14 rounded-full object-cover mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-105 shrink-0"
              />
              <div className="leading-none">
                <span className="block text-ink/90 group-hover:text-ink font-black text-lg tracking-[-0.03em] uppercase transition-colors duration-300">
                  REI DE ESPADA
                </span>
                <span className="block text-[10.5px] font-semibold text-ink/70 tracking-wide mt-1">
                  Desde {BARBERSHOP_CONFIG.since} • Santa Maria, RS
                </span>
              </div>
            </a>

            {/* Concave Fillet Right of Left Tab */}
            <svg
              aria-hidden="true"
              className="absolute top-0 -right-[35px] w-[36px] h-[36px] text-canvas fill-current pointer-events-none"
              viewBox="0 0 36 36"
            >
              <path d="M0 0H36C16.118 0 0 16.118 0 36V0Z" />
            </svg>
            {/* Concave Fillet Bottom of Left Tab */}
            <svg
              aria-hidden="true"
              className="absolute -bottom-[35px] left-0 w-[36px] h-[36px] text-canvas fill-current pointer-events-none"
              viewBox="0 0 36 36"
            >
              <path d="M0 0H36C16.118 0 0 16.118 0 36V0Z" />
            </svg>
          </motion.div>

          {/* Centered Clean Navigation inside Dark Hero */}
          <motion.nav
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Navegação principal"
            className="pt-6"
          >
            <ul className="flex items-center gap-8 bg-obsidian/50 backdrop-blur-md border border-white/15 rounded-full px-7 py-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleAnchor(e, link.href)}
                    className="text-sm font-medium text-white/85 hover:text-white transition-colors duration-300 relative py-1.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-white after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Right Carved CTA Tab — Single pill with arrow inside bg-white/90 */}
          <motion.div
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative -top-px -right-px bg-canvas pl-7 pr-3 pt-2.5 pb-4 rounded-bl-[38px] flex items-center"
          >
            {/* Concave Fillet Left of Right Tab */}
            <svg
              aria-hidden="true"
              className="absolute top-0 -left-[35px] w-[36px] h-[36px] text-canvas fill-current pointer-events-none"
              viewBox="0 0 36 36"
            >
              <path d="M36 0H0C19.882 0 36 16.118 36 36V0Z" />
            </svg>
            {/* Concave Fillet Bottom of Right Tab */}
            <svg
              aria-hidden="true"
              className="absolute -bottom-[35px] right-0 w-[36px] h-[36px] text-canvas fill-current pointer-events-none"
              viewBox="0 0 36 36"
            >
              <path d="M36 0H0C19.882 0 36 16.118 36 36V0Z" />
            </svg>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={onBookClick}
              className="group inline-flex items-center gap-3.5 bg-obsidian hover:bg-neutral-700 text-white pl-6 pr-1.5 py-1.5 rounded-full text-sm font-semibold transition-colors duration-300 ease-out"
            >
              <span>Agendar horário</span>
              <span className="w-9 h-9 rounded-full bg-white/90 text-obsidian flex items-center justify-center">
                <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5" />
              </span>
            </motion.button>
          </motion.div>
        </div>

        {/* HERO MAIN CONTENT + RESPONSIVE FLOATING PROOF CARD */}
        <div className="relative z-10 px-5 sm:px-10 lg:px-16 pt-10 sm:pt-12 lg:pt-8 pb-10 sm:pb-14 lg:pb-20 my-auto flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <motion.div
            style={{ y: contentY, opacity: contentOpacity }}
            className="max-w-3xl"
          >
            <h1 className="font-display text-[3.1rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] font-extrabold uppercase text-white/90 tracking-[-0.02em] leading-[0.95] text-balance">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  CORTE PRECISO.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                >
                  CONVERSA <span className="text-white/60">SEM PRESSA.</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.28, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-[13.5px] sm:text-[14.5px] text-white/70 max-w-lg leading-relaxed font-normal"
            >
              Degradê na régua, barba na navalha com toalha quente e atendimento com hora marcada no centro de Santa Maria.
            </motion.p>

            {/* CTA BUTTONS — Internal directional arrows (→ and ↓) */}
            <motion.div
              initial={{ y: 26, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                onClick={onBookClick}
                className="group relative overflow-hidden inline-flex items-center justify-between sm:justify-start gap-4 bg-white/95 hover:bg-white text-obsidian pl-6 pr-1.5 py-1.5 rounded-full text-sm sm:text-[15px] font-medium transition-colors duration-300 ease-out"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-black/10 to-transparent"
                />
                <span className="relative z-10">Agendar meu horário</span>
                <span className="relative z-10 w-10 h-10 rounded-full bg-obsidian text-white flex items-center justify-center">
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5"
                    strokeWidth={1.85}
                  />
                </span>
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                href="#servicos"
                onClick={(e) => handleAnchor(e, '#servicos')}
                className="group inline-flex items-center justify-between sm:justify-start gap-4 bg-obsidian/80 hover:bg-obsidian backdrop-blur-sm border border-white/20 hover:border-white/35 text-white pl-6 pr-1.5 py-1.5 rounded-full text-sm sm:text-[15px] font-medium transition-colors duration-300 ease-out"
              >
                <span>Ver serviços e valores</span>
                <span className="w-10 h-10 rounded-full bg-white/90 text-obsidian flex items-center justify-center">
                  <ArrowDown
                    className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-y-0.5"
                    strokeWidth={1.85}
                  />
                </span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* FLOATING PROOF CARD — True frosted glass blur over Hero image */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            style={{
              backdropFilter: 'blur(20px) saturate(140%)',
              WebkitBackdropFilter: 'blur(20px) saturate(140%)',
            }}
            className="hidden md:flex flex-col gap-3 w-full max-w-[270px] bg-white/12 border border-white/25 text-white rounded-[24px] p-4 shrink-0"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/15">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wide text-white/90">
                  Clientes satisfeitos
                </p>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Avaliação em Santa Maria
                </p>
              </div>
              <div className="flex items-center gap-0.5 text-white/90">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-3 h-3 fill-current" strokeWidth={0} />
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="flex -space-x-2">
                {['LF', 'GM', 'HS', 'RC'].map((initials, idx) => (
                  <span
                    key={initials}
                    className={`w-8 h-8 rounded-full text-[10px] font-extrabold flex items-center justify-center border-2 border-obsidian/80 ${
                      idx === 3
                        ? 'bg-white text-obsidian'
                        : 'bg-charcoal text-white'
                    }`}
                  >
                    {initials}
                  </span>
                ))}
              </div>
              <div className="text-right">
                <p className="text-base font-black text-white/90 leading-none tabular-nums">
                  350+
                </p>
                <p className="text-[11px] text-white/70 mt-0.5">atendimentos/mês</p>
              </div>
            </div>

            <div className="pt-2.5 border-t border-white/15 flex items-center gap-2 text-[11px] font-medium text-white/75">
              <Clock className="w-3.5 h-3.5 text-white/90 shrink-0" />
              <span>Terça a Sábado • 09h às 20h</span>
            </div>
          </motion.div>
        </div>

        {/* Bottom Subtle Metadata inside Hero */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 px-6 sm:px-10 lg:px-16 pb-6 sm:pb-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs sm:text-sm text-white/70"
        >
          <span>
            {BARBERSHOP_CONFIG.address.street} — {BARBERSHOP_CONFIG.address.neighborhood}, {BARBERSHOP_CONFIG.city}
          </span>
          <a
            href="#barbearia"
            onClick={(e) => handleAnchor(e, '#barbearia')}
            className="text-white/80 hover:text-white transition-colors duration-300 font-medium inline-flex items-center gap-1.5 group"
          >
            <span>Conhecer o espaço</span>
            <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </motion.div>
      </div>

      {/* SYMMETRICAL HORIZONTAL SPECS BAR — Center elevated logo card + 4 equal-sized side cards */}
      <motion.div
        initial={{ y: 28, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-5 sm:mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.35fr_1fr_1fr] items-stretch gap-3 lg:gap-0"
      >
        {/* Left 2 equal cards */}
        {HERO_SPECS.slice(0, 2).map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              delay: 0.06 * idx,
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`order-2 lg:order-none bg-surface border border-line px-6 py-5 flex flex-col justify-center min-h-[112px] transition-colors duration-300 hover:bg-stone/60 ${
              idx === 0
                ? 'rounded-2xl lg:rounded-none lg:rounded-l-3xl lg:border-r-0'
                : 'rounded-2xl lg:rounded-none lg:border-r-0'
            }`}
          >
            <span className="text-xs font-medium text-ink/70">{item.label}</span>
            <span className="mt-1 text-base font-bold text-ink/90 tracking-tight">
              {item.value}
            </span>
            <span className="mt-0.5 text-xs text-ink/70">{item.sub}</span>
          </motion.div>
        ))}

        {/* CENTER ELEVATED LOGO CARD (larger logo + taller spotlight block) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.14, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 sm:col-span-2 lg:order-none lg:col-span-1 relative z-10 lg:-my-5 bg-obsidian text-white rounded-3xl px-6 py-7 lg:py-8 shadow-elevated flex flex-col items-center justify-center text-center gap-3.5 border border-white/10"
        >
          <img
            src={BARBERSHOP_CONFIG.logo}
            alt={BARBERSHOP_CONFIG.fullName}
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover bg-white p-1.5 border border-white/20 shrink-0"
          />
          <div>
            <span className="block font-black text-sm tracking-[-0.02em] uppercase text-white/90">
              {BARBERSHOP_CONFIG.fullName}
            </span>
            <span className="block text-xs text-white/70 font-medium mt-1">
              Desde {BARBERSHOP_CONFIG.since} • {BARBERSHOP_CONFIG.city}
            </span>
          </div>
        </motion.div>

        {/* Right 2 equal cards */}
        {HERO_SPECS.slice(2, 4).map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              delay: 0.06 * (idx + 3),
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`order-3 lg:order-none bg-surface border border-line px-6 py-5 flex flex-col justify-center min-h-[112px] transition-colors duration-300 hover:bg-stone/60 ${
              idx === 0
                ? 'rounded-2xl lg:rounded-none lg:border-l-0 lg:border-r-0'
                : 'rounded-2xl lg:rounded-none lg:rounded-r-3xl'
            }`}
          >
            <span className="text-xs font-medium text-ink/70">{item.label}</span>
            <span className="mt-1 text-base font-bold text-ink/90 tracking-tight">
              {item.value}
            </span>
            <span className="mt-0.5 text-xs text-ink/70">{item.sub}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
