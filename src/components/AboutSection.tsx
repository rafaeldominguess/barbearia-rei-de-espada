import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Scissors,
  Droplets,
  Coffee,
  TrendingUp,
  Star,
  ArrowRight,
} from 'lucide-react';
import { BARBERSHOP_CONFIG } from '../config/barbershop';

gsap.registerPlugin(ScrollTrigger);

const REASONS = [
  {
    id: 'acabamento',
    index: '01',
    icon: Scissors,
    title: 'ACABAMENTO DE PRECISÃO',
    tag: 'Tesoura, máquina e navalha',
    image: '/images/about-craft.jpg',
    imageAlt: 'Barbeiro da Rei de Espada trabalhando com tesoura e pente',
    description:
      'Tesoura, máquina e navalha ajustadas ao formato do rosto e ao caimento natural do seu cabelo, para o corte permanecer alinhado por semanas.',
  },
  {
    id: 'ambiente',
    index: '02',
    icon: Coffee,
    title: 'AMBIENTE E RESENHA DE VERDADE',
    tag: 'Sem pressa na cadeira',
    image: '/images/space-lounge.jpg',
    imageAlt: 'Área de espera e café da Barbearia Rei de Espada',
    description:
      'Espaço pensado para chegar sem correria, tomar um café passado na hora e aproveitar um atendimento tranquilo no centro de Santa Maria.',
  },
  {
    id: 'ritual',
    index: '03',
    icon: Droplets,
    title: 'TOALHA QUENTE E CUIDADO',
    tag: 'Ritual completo de barba',
    image: '/images/work-beard.jpg',
    imageAlt: 'Barba desenhada na navalha com toalha quente',
    description:
      'Preparação completa na barba com toalha quente, alinhamento limpo na navalha e óleos selecionados que hidratam e protegem a pele.',
  },
];

function AnimatedMetric({
  target,
  decimals = 0,
  prefix = '',
  suffix = '',
}: {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1100;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplayValue(target * eased);
      if (elapsed < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString('pt-BR');

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function AboutSection() {
  const collageRef = useRef<HTMLDivElement>(null);
  const whyWrapperRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: collageRef,
    offset: ['start end', 'end start'],
  });

  const leftColY = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const rightColY = useTransform(scrollYProgress, [0, 1], [-12, 16]);

  // GSAP ScrollTrigger — on desktop (lg+), pins the dark stage dead-center in viewport
  // so no card is ever clipped on any screen height, smoothly stepping 01 -> 02 -> 03.
  useEffect(() => {
    if (!whyWrapperRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const trigger = ScrollTrigger.create({
        trigger: whyWrapperRef.current,
        start: 'center center',
        end: '+=145%',
        pin: true,
        pinSpacing: true,
        scrub: 0.45,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          const nextIdx = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
          setActiveIndex((prev) => (prev !== nextIdx ? nextIdx : prev));

          if (progressBarRef.current) {
            gsap.set(progressBarRef.current, {
              scaleY: Math.max(0.06, p),
            });
          }

          if (sealRef.current) {
            gsap.set(sealRef.current, {
              rotate: -6 + p * 18,
            });
          }
        },
      });

      return () => {
        trigger.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  const scrollToGallery = () => {
    const el = document.getElementById('barbearia');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="sobre"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-[1260px] mx-auto space-y-20 sm:space-y-28"
    >
      {/* BLOCK 1 — ASYMMETRIC STAGGERED COLLAGE + CLEAN EDITORIAL STORY */}
      <div
        ref={collageRef}
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center"
      >
        {/* LEFT — STAGGERED 2-COLUMN PHOTO + METRIC CARDS COLLAGE */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
          {/* Sub-column 1: Offset Photo + Rating Card below */}
          <motion.div
            style={{ y: leftColY }}
            className="flex flex-col gap-5 sm:mt-14"
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group relative rounded-[24px] overflow-hidden bg-obsidian aspect-[4/4.6] shadow-elevated"
            >
              <img
                src="/images/space-chairs.jpg"
                alt="Bancadas e cadeiras da Barbearia Rei de Espada em Santa Maria"
                loading="lazy"
                className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
            </motion.div>

            {/* Compact Floating Rating Card — subtle light gray for crisp contrast on white */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="sm:ml-auto sm:w-[88%] bg-stone border border-black/[0.08] rounded-[20px] p-4 sm:p-5 shadow-soft"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-extrabold uppercase tracking-wide text-ink/90">
                  Avaliação local
                </span>
                <span className="text-sm font-black text-ink/90 tabular-nums">
                  4.9 / 5
                </span>
              </div>
              <p className="text-[11.5px] text-ink/70 mt-1">
                Reconhecida pelos clientes em Santa Maria
              </p>
              <div className="mt-3 pt-3 border-t border-black/[0.08] flex items-center justify-between">
                <div className="flex items-center gap-1 text-obsidian">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-current" strokeWidth={0} />
                  ))}
                </div>
                <span className="text-[11px] font-semibold text-ink/70">
                  Desde {BARBERSHOP_CONFIG.since}
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Sub-column 2: Floating Stats Card on top + Photo below */}
          <motion.div style={{ y: rightColY }} className="flex flex-col gap-5">
            {/* Floating Stats Card — subtle light gray for crisp contrast on white */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="bg-stone border border-black/[0.08] rounded-[22px] p-5 sm:p-6 shadow-soft"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-2xl sm:text-[1.75rem] font-black tracking-[-0.03em] text-ink/90 tabular-nums leading-none">
                  <AnimatedMetric target={12000} prefix="+" />
                </p>
                <span className="w-8 h-8 rounded-full bg-surface border border-black/[0.08] text-obsidian flex items-center justify-center shrink-0">
                  <TrendingUp className="w-4 h-4" strokeWidth={2} />
                </span>
              </div>

              <p className="mt-2 text-xs text-ink/70 leading-relaxed">
                Cortes e barbas realizados com padrão consistente desde 2017 em Santa Maria.
              </p>

              <div className="mt-4 pt-4 border-t border-black/[0.08] flex items-center justify-between gap-3">
                <div className="flex -space-x-2">
                  {['LF', 'GM', 'HS', 'RC', 'MA'].map((initials, idx) => (
                    <span
                      key={initials}
                      className={`w-7 h-7 rounded-full text-[9.5px] font-extrabold flex items-center justify-center border-2 border-stone ${
                        idx % 2 === 0
                          ? 'bg-obsidian text-white'
                          : 'bg-stone-deep text-ink/90'
                      }`}
                    >
                      {initials}
                    </span>
                  ))}
                </div>
                <img
                  src={BARBERSHOP_CONFIG.logo}
                  alt={BARBERSHOP_CONFIG.fullName}
                  className="w-8 h-8 rounded-full object-cover mix-blend-multiply shrink-0"
                />
              </div>
            </motion.div>

            {/* Second Editorial Photo */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="group relative rounded-[24px] overflow-hidden bg-obsidian aspect-[4/4.8] shadow-elevated"
            >
              <img
                src="/images/work-beard.jpg"
                alt="Acabamento de barba na navalha na Barbearia Rei de Espada"
                loading="lazy"
                className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* RIGHT — CLEAN EDITORIAL STORY + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 space-y-5"
        >
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold uppercase tracking-[-0.02em] leading-[0.98] text-ink/90">
            SOBRE A REI DE ESPADA
          </h2>

          <div className="space-y-4 text-[13.5px] sm:text-[14px] text-ink/70 leading-[1.72]">
            <p>
              A Barbearia Rei de Espada nasceu em 2017 em Santa Maria com uma proposta direta: unir o respeito pela barbearia clássica a um ambiente contemporâneo, organizado e sem correria.
            </p>
            <p>
              Cada horário é reservado com calma para ouvir o que você procura, acertar o degradê na régua, desenhar a barba na navalha com toalha quente e entregar um acabamento que continua alinhado nos dias seguintes.
            </p>
          </div>

          <div className="pt-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={scrollToGallery}
              className="group relative overflow-hidden inline-flex items-center gap-3.5 bg-obsidian hover:bg-neutral-700 text-white pl-6 pr-2 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ease-out"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/15 to-transparent"
              />
              <span className="relative z-10">Conhecer a barbearia</span>
              <span className="relative z-10 w-9 h-9 rounded-full bg-white/90 text-obsidian flex items-center justify-center">
                <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5" />
              </span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* BLOCK 2 — CLEAN WHITE + BLACK GSAP SCROLL-DRIVEN "POR QUE A REI DE ESPADA?" */}
      <div ref={whyWrapperRef} className="py-4">
        <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.15rem] font-extrabold uppercase tracking-[-0.02em] text-ink/90 leading-[0.98]">
            POR QUE A REI DE ESPADA?
          </h2>
          <p className="mt-2.5 text-[13.5px] sm:text-[14px] text-ink/70 leading-relaxed">
            Técnica consistente desde 2017, respeito ao seu horário e um espaço pensado para você voltar sempre.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT — CROSSFADING PHOTOGRAPH SYNCED WITH ACTIVE SCROLL CARD */}
          <div className="lg:col-span-5 relative">
            <div className="group relative rounded-[26px] overflow-hidden bg-obsidian h-[320px] sm:h-[380px] lg:h-[400px] max-w-md mx-auto shadow-elevated">
              {REASONS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <motion.img
                    key={item.id}
                    src={item.image}
                    alt={item.imageAlt}
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: isActive ? 1 : 1.06,
                    }}
                    transition={{
                      duration: 0.65,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-0 w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-[filter] duration-700"
                  />
                );
              })}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/45 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Official Logo Seal */}
            <div
              ref={sealRef}
              className="hidden sm:flex absolute -top-6 -right-2 lg:-right-5 w-28 h-28 rounded-full bg-surface border border-line shadow-elevated p-1.5 items-center justify-center will-change-transform"
            >
              <img
                src={BARBERSHOP_CONFIG.logo}
                alt="Brasão Barbearia Rei de Espada Desde 2017"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </div>

          {/* RIGHT — VERTICAL PROGRESS LINE + 3 CLEAN MONOCHROME CARDS (CENTERED, NO NUMBERS) */}
          <div className="lg:col-span-7 flex items-stretch gap-5">
            {/* Subtle Vertical Progress Rail (desktop) */}
            <div className="hidden lg:block relative w-[2px] bg-line rounded-full my-3 shrink-0 overflow-hidden">
              <div
                ref={progressBarRef}
                style={{ transform: 'scaleY(0.08)', transformOrigin: 'top' }}
                className="absolute inset-0 bg-obsidian rounded-full will-change-transform"
              />
            </div>

            <div className="flex-1 flex flex-col justify-center space-y-4">
              {REASONS.map((item, idx) => {
                const Icon = item.icon;
                const isActive = idx === activeIndex;

                return (
                  <motion.div
                    key={item.id}
                    animate={{
                      opacity: isActive ? 1 : 0.72,
                      scale: isActive ? 1.02 : 0.98,
                    }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative rounded-[26px] cursor-pointer origin-left transition-[padding,margin] duration-400 ${
                      isActive
                        ? 'px-5 py-5 sm:px-7 sm:py-7 lg:-ml-2'
                        : 'px-4 py-3.5 sm:px-5 sm:py-4 lg:ml-6'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeReasonCard"
                        transition={{
                          type: 'spring',
                          stiffness: 280,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-[26px] bg-stone-deep/75 border border-black/[0.06] shadow-soft -z-0"
                      />
                    )}

                    <div className="relative z-10 flex items-center gap-5 sm:gap-6">
                      <div
                        className={`rounded-full flex items-center justify-center shrink-0 transition-all duration-400 ${
                          isActive
                            ? 'w-16 h-16 bg-gradient-to-b from-neutral-600 via-obsidian to-black text-white shadow-elevated'
                            : 'w-14 h-14 bg-stone text-ink/80 border border-black/[0.05]'
                        }`}
                      >
                        <Icon
                          className={isActive ? 'w-6 h-6' : 'w-5 h-5'}
                          strokeWidth={1.75}
                        />
                      </div>

                      <div className="flex-1">
                        <h3
                          className={`font-black uppercase tracking-[0.01em] text-ink/90 transition-all duration-300 ${
                            isActive
                              ? 'text-[15px] sm:text-base'
                              : 'text-sm sm:text-[15px]'
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-[12.5px] sm:text-[13px] text-ink/70 leading-[1.6]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
