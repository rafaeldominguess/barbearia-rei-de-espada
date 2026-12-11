import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../config/barbershop';

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const current = TESTIMONIALS[index];

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      aria-label="Avaliações de clientes"
      className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-[1260px] mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-[26px] sm:rounded-[32px] bg-stone border border-line/80 p-6 sm:p-10 lg:p-12 overflow-hidden"
      >
        {/* Subtle Editorial Radial Accent (clipped safely inside card, never overflows) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 200 200"
          className="hidden md:block absolute -right-16 -bottom-16 w-52 h-52 text-stone-deep opacity-70 pointer-events-none"
        >
          {Array.from({ length: 18 }).map((_, i) => (
            <line
              key={i}
              x1="100"
              y1="100"
              x2="100"
              y2="12"
              stroke="currentColor"
              strokeWidth="1.5"
              transform={`rotate(${i * 20} 100 100)`}
            />
          ))}
        </svg>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT COLUMN — TITLE + ARROWS + EDITORIAL CURVED ARROW */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.1rem] font-extrabold uppercase tracking-[-0.02em] leading-[0.98] text-ink/90">
                QUEM CORTA NA REI DE ESPADA
              </h2>
              <p className="mt-2.5 text-[13px] sm:text-[13.5px] text-ink/70 leading-relaxed max-w-sm">
                Opinião real de quem passa pelas nossas cadeiras no dia a dia em Santa Maria.
              </p>
            </div>

            <div className="flex items-center justify-between sm:justify-start gap-5">
              <div className="flex items-center gap-2.5">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  onClick={handlePrev}
                  aria-label="Depoimento anterior"
                  className="w-10 h-10 rounded-full border border-ink/20 bg-transparent hover:bg-obsidian hover:border-obsidian hover:text-white text-ink flex items-center justify-center transition-colors duration-300 ease-out"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.8} />
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  onClick={handleNext}
                  aria-label="Próximo depoimento"
                  className="w-10 h-10 rounded-full bg-obsidian hover:bg-neutral-700 text-white flex items-center justify-center transition-colors duration-300 ease-out"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
                </motion.button>
                <span className="text-xs font-semibold text-ink-subtle tabular-nums ml-1">
                  0{index + 1} / 0{TESTIMONIALS.length}
                </span>
              </div>

              {/* Hand-drawn editorial curved arrow (CONNECT signature detail) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 92 44"
                fill="none"
                className="hidden lg:block w-20 h-10 text-ink/45 ml-auto"
              >
                <path
                  d="M4 10C18 32 42 36 58 24C66 18 62 8 53 12C45 16 52 30 84 26"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M77 20L85 26L78 33"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* RIGHT COLUMN — ANIMATED TESTIMONIAL QUOTE */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: direction * 22 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -22 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="w-9 h-9 rounded-full bg-surface border border-line text-obsidian flex items-center justify-center">
                    <Quote className="w-4 h-4" strokeWidth={2} />
                  </span>

                  <div
                    className="flex items-center gap-1 text-obsidian"
                    aria-label="Avaliação 5 de 5 estrelas"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className="w-3.5 h-3.5 fill-current"
                        strokeWidth={0}
                      />
                    ))}
                  </div>
                </div>

                <blockquote className="text-[14px] sm:text-[15px] lg:text-[16px] text-ink/70 font-medium leading-[1.7]">
                  “{current.quote}”
                </blockquote>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-obsidian text-white text-xs font-extrabold flex items-center justify-center tracking-tight shrink-0">
                      {current.initials}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-ink/90 leading-tight">
                        {current.name}
                      </p>
                      <p className="text-xs text-ink/70 mt-0.5">
                        {current.context}
                      </p>
                    </div>
                  </div>

                  <span className="text-[11px] font-semibold uppercase tracking-wide px-3 py-1.5 rounded-full bg-surface border border-line text-ink-muted">
                    {current.service}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
