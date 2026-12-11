import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { BARBERSHOP_CONFIG, NAV_LINKS } from '../config/barbershop';

interface FooterProps {
  onNavigate: (href: string) => void;
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    onNavigate('#inicio');
  };

  const handleAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer
      id="contato"
      className="mt-12 sm:mt-20 bg-obsidian text-white rounded-t-[28px] sm:rounded-t-[44px] overflow-hidden"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10 pt-14 sm:pt-20 pb-10">
        {/* TOP BRAND ROW */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-white/10"
        >
          <div className="flex items-center gap-4 sm:gap-5">
            <motion.img
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.35 }}
              src={BARBERSHOP_CONFIG.logo}
              alt={BARBERSHOP_CONFIG.fullName}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover bg-white p-1 border border-white/20 shrink-0"
            />
            <div>
              <a
                href="#inicio"
                onClick={(e) => handleAnchor(e, '#inicio')}
                className="inline-flex items-baseline font-black text-2xl sm:text-4xl tracking-[-0.04em] text-white/90 hover:text-white transition-colors duration-300 uppercase"
              >
                REI DE ESPADA
              </a>
              <p className="mt-1.5 text-[13px] sm:text-[14px] text-white/70">
                Desde {BARBERSHOP_CONFIG.since} no centro de Santa Maria, Rio Grande do Sul.
              </p>
            </div>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={scrollToTop}
            aria-label="Voltar ao topo"
            className="self-start sm:self-auto group inline-flex items-center gap-3 text-xs font-semibold text-white/80 hover:text-white transition-colors duration-300 ease-out"
          >
            <span>Voltar ao topo</span>
            <span className="w-11 h-11 rounded-full bg-white/10 group-hover:bg-white group-hover:text-obsidian text-white flex items-center justify-center transition-colors duration-300">
              <ArrowUp className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </span>
          </motion.button>
        </motion.div>

        {/* MAIN FOOTER GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-12">
          {/* MAP COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-charcoal h-64 sm:h-72 group">
              <iframe
                title="Mapa da Barbearia Rei de Espada em Santa Maria - RS"
                src={BARBERSHOP_CONFIG.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 grayscale contrast-125 opacity-85 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
              />
              <a
                href={BARBERSHOP_CONFIG.mapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 left-3 inline-flex items-center gap-2 bg-obsidian/90 hover:bg-white hover:text-obsidian text-white text-xs font-semibold px-4 py-2.5 rounded-full backdrop-blur-md border border-white/15 transition-colors duration-300"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Abrir no Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* LOCATION & HOURS */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 space-y-8"
          >
            <div>
              <h3 className="text-sm font-bold text-white/90 mb-3">Localização</h3>
              <address className="not-italic text-sm text-white/70 leading-relaxed space-y-1">
                <p>{BARBERSHOP_CONFIG.address.street}</p>
                <p>
                  {BARBERSHOP_CONFIG.address.neighborhood} — {BARBERSHOP_CONFIG.address.cityState}
                </p>
                <p className="text-white/70 text-xs">CEP {BARBERSHOP_CONFIG.address.zip}</p>
              </address>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/90 mb-3">Horários</h3>
              <ul className="space-y-2 text-sm">
                {BARBERSHOP_CONFIG.hours.map((item) => (
                  <li
                    key={item.days}
                    className="flex items-center justify-between gap-4 border-b border-white/8 pb-2 last:border-b-0"
                  >
                    <span className="text-white/60">{item.days}</span>
                    <span
                      className={`font-medium ${
                        item.time === 'Fechado' ? 'text-white/45' : 'text-white/90'
                      }`}
                    >
                      {item.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* NAVIGATION ON TOP + CONTACT BELOW (Full column width so nothing wraps awkwardly) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex flex-col gap-8"
          >
            <div>
              <h3 className="text-sm font-bold text-white/90 mb-3.5">Navegação</h3>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => handleAnchor(e, link.href)}
                      className="text-white/65 hover:text-white transition-colors duration-300 inline-flex items-center gap-1.5"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#agendar"
                    onClick={(e) => handleAnchor(e, '#agendar')}
                    className="text-white hover:text-white/75 transition-colors duration-300 font-semibold inline-flex items-center gap-1"
                  >
                    Agendar horário
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-white/10">
              <h3 className="text-sm font-bold text-white/90 mb-3.5">Contato</h3>
              <ul className="space-y-3 text-sm text-white/70">
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-white/90 shrink-0" />
                  <span>{BARBERSHOP_CONFIG.phoneDisplay}</span>
                </li>
                <li>
                  <a
                    href={`mailto:${BARBERSHOP_CONFIG.email}`}
                    className="flex items-center gap-3 hover:text-white transition-colors duration-300"
                  >
                    <Mail className="w-4 h-4 text-white/90 shrink-0" />
                    <span className="truncate">{BARBERSHOP_CONFIG.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={BARBERSHOP_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:text-white transition-colors duration-300"
                  >
                    <InstagramIcon className="w-4 h-4 text-white/90 shrink-0" />
                    <span>{BARBERSHOP_CONFIG.instagram}</span>
                  </a>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM LEGAL BAR */}
        <div className="pt-7 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/45">
          <p>
            © {new Date().getFullYear()} {BARBERSHOP_CONFIG.fullName}. Todos os direitos reservados.
          </p>
          <p>{BARBERSHOP_CONFIG.city}</p>
        </div>
      </div>
    </footer>
  );
}
