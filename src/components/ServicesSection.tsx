import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { SERVICES } from '../config/barbershop';
import type { ServiceItem } from '../config/barbershop';

interface ServicesSectionProps {
  selectedService: string;
  onSelectService: (serviceName: string) => void;
}

type CategoryFilter = 'todos' | 'cabelo' | 'barba-combo';

const CATEGORIES: { id: CategoryFilter; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'cabelo', label: 'Cabelo' },
  { id: 'barba-combo', label: 'Barba e Combos' },
];

const ITEMS_PER_PAGE = 4;

export function ServicesSection({
  selectedService,
  onSelectService,
}: ServicesSectionProps) {
  const [category, setCategory] = useState<CategoryFilter>('todos');
  const [page, setPage] = useState(0);

  const filteredServices =
    category === 'todos'
      ? SERVICES
      : SERVICES.filter((s) => s.category === category);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredServices.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(page, totalPages - 1);

  const visibleServices = filteredServices.slice(
    safePage * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE + ITEMS_PER_PAGE
  );

  const handleCategoryChange = (next: CategoryFilter) => {
    setCategory(next);
    setPage(0);
  };

  const handlePrev = () => {
    setPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleNext = () => {
    setPage((prev) => (prev + 1) % totalPages);
  };

  return (
    <section
      id="servicos"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-[1260px] mx-auto"
    >
      {/* SECTION HEADER + CATEGORY FILTER + CIRCULAR ARROW PAIR */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.15rem] font-extrabold uppercase tracking-[-0.02em] text-ink/90 leading-[0.98]">
            SERVIÇOS DA CASA
          </h2>
          <p className="mt-2 text-[13.5px] sm:text-[14px] text-ink/70 max-w-md leading-relaxed">
            Preços claros, acabamento na navalha e tempo real de cadeira. Clique em qualquer serviço para agendar.
          </p>
        </motion.div>

        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3.5">
          {/* Category Filter Pills */}
          <div className="inline-flex items-center bg-stone p-1 rounded-full border border-line">
            {CATEGORIES.map((cat) => {
              const isActive = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`relative px-3.5 sm:px-4 py-1.5 text-xs font-semibold rounded-full transition-colors duration-300 ${
                    isActive ? 'text-white' : 'text-ink/70 hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="servicesActiveCategory"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-obsidian rounded-full -z-0"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Circular Arrow Pair (only shown when > 1 page) */}
          {totalPages > 1 && (
            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                onClick={handlePrev}
                aria-label="Serviços anteriores"
                className="w-10 h-10 rounded-full border border-line bg-surface hover:bg-obsidian hover:border-obsidian hover:text-white text-ink flex items-center justify-center transition-colors duration-300 ease-out"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={1.8} />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                onClick={handleNext}
                aria-label="Próximos serviços"
                className="w-10 h-10 rounded-full bg-obsidian hover:bg-neutral-700 text-white flex items-center justify-center transition-colors duration-300 ease-out"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
              </motion.button>
            </div>
          )}
        </div>
      </div>

      {/* UNIFIED EDITORIAL CHECKERBOARD CONTAINER WITH FEATURED DARK CONTRAST ANCHOR */}
      <div className="rounded-[26px] sm:rounded-[30px] border border-line bg-surface overflow-hidden shadow-soft">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${category}-${safePage}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-line"
          >
            {visibleServices.map((service: ServiceItem, idx: number) => {
              const isSelected = selectedService === service.name;
              const isFeatured = Boolean(service.featured);
              const photoFirstOnDesktop = idx >= 2;

              return (
                <article
                  key={service.id}
                  onClick={() => onSelectService(service.name)}
                  className={`group grid grid-cols-1 sm:grid-cols-2 cursor-pointer transition-colors duration-300 ${
                    idx >= 2 ? 'lg:border-t lg:border-line' : ''
                  } ${
                    isFeatured
                      ? 'bg-obsidian text-white'
                      : isSelected
                      ? 'bg-stone/75'
                      : 'bg-surface hover:bg-stone/45'
                  }`}
                >
                  {/* TEXT + TAGS + CIRCULAR ARROW CELL */}
                  <div
                    className={`p-6 sm:p-7 flex flex-col justify-between min-h-[260px] ${
                      photoFirstOnDesktop ? 'sm:order-2' : 'sm:order-1'
                    }`}
                  >
                    <div>
                      {/* Top Header: Title + Featured badge / Split R$ Price */}
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div>
                          {isFeatured && (
                            <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/15 text-white/90 mb-2">
                              Mais pedido
                            </span>
                          )}
                          <h3
                            className={`text-sm sm:text-[15px] font-black uppercase tracking-[0.01em] leading-snug transition-colors duration-300 ${
                              isFeatured
                                ? 'text-white/95'
                                : 'text-ink/90 group-hover:text-ink'
                            }`}
                          >
                            {service.name}
                          </h3>
                        </div>

                        <div className="text-right shrink-0">
                          <span
                            className={`text-[11px] font-semibold mr-0.5 ${
                              isFeatured ? 'text-white/60' : 'text-ink/55'
                            }`}
                          >
                            R$
                          </span>
                          <span
                            className={`text-xl sm:text-2xl font-black tracking-[-0.03em] tabular-nums ${
                              isFeatured ? 'text-white' : 'text-ink/90'
                            }`}
                          >
                            {service.price}
                          </span>
                        </div>
                      </div>

                      <p
                        className={`text-[12.5px] sm:text-[13px] leading-[1.6] mb-4 ${
                          isFeatured ? 'text-white/70' : 'text-ink/70'
                        }`}
                      >
                        {service.description}
                      </p>

                      {/* Delicate Pill Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {service.details.map((tag) => (
                          <span
                            key={tag}
                            className={`text-[11px] font-medium px-2.5 py-1 rounded-full border ${
                              isFeatured
                                ? 'bg-white/[0.08] border-white/15 text-white/80'
                                : 'bg-surface border-line text-ink/70'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Action Row */}
                    <div
                      className={`mt-6 pt-4 border-t flex items-center justify-between ${
                        isFeatured ? 'border-white/12' : 'border-line/80'
                      }`}
                    >
                      <span
                        className={`text-[11px] font-semibold transition-colors duration-300 ${
                          isFeatured
                            ? isSelected
                              ? 'text-white'
                              : 'text-white/70 group-hover:text-white'
                            : isSelected
                            ? 'text-ink/90'
                            : 'text-ink/55 group-hover:text-ink'
                        }`}
                      >
                        {isSelected ? 'Selecionado no agendamento' : 'Agendar serviço'}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ease-out group-hover:scale-105 ${
                          isFeatured
                            ? 'bg-white text-obsidian'
                            : 'bg-obsidian text-white group-hover:bg-neutral-700'
                        }`}
                      >
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5"
                          strokeWidth={1.85}
                        />
                      </span>
                    </div>
                  </div>

                  {/* PHOTO CELL — Grayscale to Color on Hover + Frosted Duration Pill */}
                  <div
                    className={`relative min-h-[210px] sm:min-h-[260px] overflow-hidden bg-obsidian ${
                      photoFirstOnDesktop ? 'sm:order-1' : 'sm:order-2'
                    }`}
                  >
                    <img
                      src={service.image}
                      alt={service.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/50 via-transparent to-transparent pointer-events-none" />

                    {/* Frosted Duration Pill */}
                    <span
                      style={{
                        backdropFilter: 'blur(12px)',
                        WebkitBackdropFilter: 'blur(12px)',
                      }}
                      className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-obsidian/55 border border-white/20 text-[11px] font-semibold text-white/90"
                    >
                      <Clock className="w-3 h-3" strokeWidth={2} />
                      {service.duration}
                    </span>
                  </div>
                </article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Editorial Strip */}
        <div className="bg-stone/70 border-t border-line px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-ink/70">
          <span>
            Lavagem e finalização inclusas nos cortes • Atendimento com hora marcada
          </span>
          {totalPages > 1 && (
            <button
              type="button"
              onClick={handleNext}
              className="self-start sm:self-auto font-semibold text-ink/90 hover:text-ink inline-flex items-center gap-1.5 transition-colors duration-300"
            >
              <span>
                {safePage === 0 ? 'Ver mais serviços' : 'Voltar aos principais'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
