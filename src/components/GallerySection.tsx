import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../config/barbershop';
import type { GalleryItem } from '../config/barbershop';

type FilterType = 'todos' | 'espaco' | 'trabalhos';

const FILTERS: { id: FilterType; label: string }[] = [
  { id: 'todos', label: 'Tudo' },
  { id: 'espaco', label: 'O Espaço' },
  { id: 'trabalhos', label: 'Cortes e Barba' },
];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('todos');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems: GalleryItem[] =
    activeFilter === 'todos'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const openLightbox = (idx: number) => setSelectedIndex(idx);
  const closeLightbox = () => setSelectedIndex(null);

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % filteredItems.length);
  };

  const cycleFilter = (direction: -1 | 1) => {
    const currentIdx = FILTERS.findIndex((f) => f.id === activeFilter);
    const nextIdx = (currentIdx + direction + FILTERS.length) % FILTERS.length;
    setActiveFilter(FILTERS[nextIdx].id);
    setSelectedIndex(null);
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const total = filteredItems.length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + total) % total
        );
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % total
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, filteredItems.length]);

  const getSpanClass = (item: GalleryItem, idx: number) => {
    if (activeFilter !== 'todos') {
      return idx === 0
        ? 'sm:col-span-2 lg:col-span-7 aspect-[4/3] sm:aspect-[16/11]'
        : 'sm:col-span-1 lg:col-span-5 aspect-[4/3] lg:aspect-auto';
    }
    if (item.span === 'large') return 'sm:col-span-2 lg:col-span-6 lg:row-span-2 aspect-[4/3] sm:aspect-auto sm:min-h-[340px] lg:min-h-[500px]';
    if (item.span === 'wide') return 'sm:col-span-2 lg:col-span-6 aspect-[4/3] sm:aspect-[16/10]';
    return 'sm:col-span-1 lg:col-span-3 aspect-[4/3] sm:aspect-[4/5]';
  };

  return (
    <section
      id="barbearia"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-[1260px] mx-auto"
    >
      {/* HEADER + FILTERS + CIRCULAR ARROWS */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.15rem] font-extrabold uppercase tracking-[-0.02em] text-ink/90 leading-[0.98]">
            A BARBEARIA
          </h2>
          <p className="mt-2 text-[13.5px] sm:text-[14px] text-ink/70 max-w-md leading-relaxed">
            Nosso espaço no centro de Santa Maria e alguns dos cortes e barbas feitos por aqui.
          </p>
        </motion.div>

        <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
          <div className="inline-flex items-center bg-stone p-1 rounded-full border border-line">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter.id);
                    setSelectedIndex(null);
                  }}
                  className={`relative px-4 py-1.5 text-xs font-semibold rounded-full transition-colors duration-300 ${
                    isActive ? 'text-white' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="galleryActiveFilter"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-obsidian rounded-full -z-0"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => cycleFilter(-1)}
              aria-label="Categoria anterior"
              className="w-10 h-10 rounded-full border border-line bg-surface hover:bg-obsidian hover:border-obsidian hover:text-white text-ink flex items-center justify-center transition-colors duration-300 ease-out"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.8} />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => cycleFilter(1)}
              aria-label="Próxima categoria"
              className="w-10 h-10 rounded-full bg-obsidian hover:bg-neutral-700 text-white flex items-center justify-center transition-colors duration-300 ease-out"
            >
              <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
            </motion.button>
          </div>
        </div>
      </div>

      {/* EDITORIAL PHOTO GRID */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <motion.figure
              layout
              key={item.id}
              initial={{ opacity: 0, y: 24, clipPath: 'inset(8% 0% 0% 0% round 22px)' }}
              whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 22px)' }}
              exit={{ opacity: 0, scale: 0.95 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: Math.min(idx * 0.06, 0.3),
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              onClick={() => openLightbox(idx)}
              className={`group relative rounded-[22px] overflow-hidden bg-obsidian cursor-pointer shadow-soft ${getSpanClass(
                item,
                idx
              )}`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />

              {/* Caption + Circular Arrow Action */}
              <figcaption className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                <div>
                  <span className="inline-block text-[10.5px] font-bold uppercase tracking-wider text-white/70 mb-1">
                    {item.category === 'espaco' ? 'O Espaço' : 'Trabalho'}
                  </span>
                  <h3 className="text-white/90 font-extrabold uppercase text-sm sm:text-base leading-tight tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-white/70 text-xs mt-1 line-clamp-2 max-w-sm">
                    {item.subtitle}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="w-9 h-9 rounded-full bg-white/90 text-obsidian group-hover:bg-obsidian group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-300 ease-out"
                >
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5"
                    strokeWidth={1.8}
                  />
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedIndex !== null && filteredItems[selectedIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-obsidian/92 backdrop-blur-lg p-4 sm:p-8 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-charcoal rounded-[26px] overflow-hidden border border-white/10 shadow-elevated"
            >
              <div className="relative max-h-[72vh] overflow-hidden bg-obsidian flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={filteredItems[selectedIndex].id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    src={filteredItems[selectedIndex].image}
                    alt={filteredItems[selectedIndex].title}
                    className="w-full max-h-[72vh] object-contain"
                  />
                </AnimatePresence>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Fechar foto"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-obsidian/80 hover:bg-white hover:text-obsidian text-white flex items-center justify-center transition-colors duration-300"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <h3 className="text-white/90 font-extrabold uppercase text-base tracking-tight">
                    {filteredItems[selectedIndex].title}
                  </h3>
                  <p className="text-white/70 text-xs sm:text-sm mt-0.5">
                    {filteredItems[selectedIndex].subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="text-xs font-semibold text-white/50 tabular-nums mr-1">
                    0{selectedIndex + 1} / 0{filteredItems.length}
                  </span>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Foto anterior"
                    className="w-10 h-10 rounded-full border border-white/15 hover:bg-white hover:text-obsidian text-white flex items-center justify-center transition-colors duration-300"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Próxima foto"
                    className="w-10 h-10 rounded-full bg-white hover:bg-white/90 text-obsidian flex items-center justify-center transition-colors duration-300"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
