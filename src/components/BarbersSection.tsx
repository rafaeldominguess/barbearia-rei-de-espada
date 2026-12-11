import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BARBERS } from '../config/barbershop';

interface BarbersSectionProps {
  onSelectBarber: (barberName: string) => void;
  onBookClick: () => void;
}

export function BarbersSection({
  onSelectBarber,
  onBookClick,
}: BarbersSectionProps) {
  return (
    <section
      id="barbeiros"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-[1260px] mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* LEFT COLUMN — EDITORIAL HEADING + BOTTOM LINK */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-3 flex flex-col justify-between gap-6 py-1"
        >
          <div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.15rem] font-extrabold uppercase tracking-[-0.02em] leading-[0.98] text-ink/90">
              NOSSOS BARBEIROS
            </h2>
            <p className="mt-3 text-[13.5px] sm:text-[14px] text-ink/70 leading-relaxed">
              Quem comanda as cadeiras da Rei de Espada em Santa Maria. Escolha o profissional para agendar direto.
            </p>
          </div>

          <button
            type="button"
            onClick={onBookClick}
            className="group self-start inline-flex items-center gap-2.5 text-sm font-semibold text-ink/90 hover:text-ink transition-colors duration-300 ease-out"
          >
            <span>Agendar com a equipe</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
              strokeWidth={1.85}
            />
          </button>
        </motion.div>

        {/* RIGHT 3 PORTRAIT CARDS — Zero text truncation, symmetrical layout */}
        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {BARBERS.map((barber, idx) => (
            <motion.article
              key={barber.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                delay: idx * 0.08,
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              onClick={() => onSelectBarber(barber.name)}
              className="group relative rounded-[26px] overflow-hidden bg-obsidian aspect-[3/4.05] cursor-pointer shadow-soft"
            >
              <img
                src={barber.image}
                alt={`${barber.name} — ${barber.role}`}
                loading="lazy"
                className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />

              {/* Subtle Bottom Readability Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/25 to-transparent pointer-events-none" />

              {/* Top-left Frosted Experience Pill (prevents bottom truncation!) */}
              <span
                style={{
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                }}
                className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-obsidian/55 border border-white/20 text-[11px] font-semibold text-white/90 tabular-nums"
              >
                {barber.experience}
              </span>

              {/* Bottom Info Bar + Crisp White Circular Arrow */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-white/95 text-obsidian text-[11px] font-black flex items-center justify-center shrink-0 border border-white/40">
                    {barber.initials}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-white/95 leading-tight">
                      {barber.name}
                    </h3>
                    <p className="text-xs text-white/75 leading-snug mt-0.5">
                      {barber.role}
                    </p>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="w-9 h-9 rounded-full bg-white text-obsidian flex items-center justify-center shrink-0 transition-transform duration-300 ease-out group-hover:scale-105"
                >
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5"
                    strokeWidth={1.9}
                  />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
