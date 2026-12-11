import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Copy, MessageSquare } from 'lucide-react';
import { SERVICES, buildWhatsAppUrl } from '../config/barbershop';

interface WhatsAppFormSectionProps {
  selectedService: string;
  onChangeService: (serviceName: string) => void;
  preferredBarber?: string;
}

const PERIODS = ['Manhã (09h–12h)', 'Tarde (13h–17h)', 'Fim do dia (17h–20h)'];

export function WhatsAppFormSection({
  selectedService,
  onChangeService,
  preferredBarber = '',
}: WhatsAppFormSectionProps) {
  const [name, setName] = useState('');
  const [day, setDay] = useState('');
  const [period, setPeriod] = useState('');
  const [notes, setNotes] = useState('');
  const [lastSyncedBarber, setLastSyncedBarber] = useState('');
  const [error, setError] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (preferredBarber && preferredBarber !== lastSyncedBarber) {
    setLastSyncedBarber(preferredBarber);
    setNotes(`Preferência de barbeiro: ${preferredBarber}`);
    if (submittedMessage) setSubmittedMessage(null);
  }

  const hasName = name.trim().length >= 2;
  const hasService = Boolean(selectedService);
  const hasDay = Boolean(day);
  const hasPeriod = Boolean(period);
  const allVariablesSelected = hasName && hasService && hasDay && hasPeriod;

  const showPreview = allVariablesSelected || Boolean(submittedMessage);

  const payload = buildWhatsAppUrl({
    name: name.trim(),
    service: selectedService,
    day: day ? formatDateBR(day) : '',
    period,
    notes,
  });

  const checklist = [
    { label: 'Seu nome', done: hasName },
    { label: 'Serviço desejado', done: hasService },
    { label: 'Dia preferido', done: hasDay },
    { label: 'Turno de atendimento', done: hasPeriod },
  ];

  const completedCount = checklist.filter((item) => item.done).length;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!hasName) {
      setError('Informe seu nome para montar a mensagem.');
      return;
    }
    if (!hasDay || !hasPeriod) {
      setError('Selecione o dia e o turno preferidos para montar o agendamento.');
      return;
    }
    setError('');

    if (payload.isConfigured && payload.url) {
      window.open(payload.url, '_blank', 'noopener,noreferrer');
      setSubmittedMessage(null);
    } else {
      setSubmittedMessage(payload.text);
    }
  };

  const handleCopy = async () => {
    const textToCopy = submittedMessage ?? payload.text;
    if (!textToCopy) return;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="agendar"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-[1260px] mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="bg-stone rounded-[28px] lg:rounded-[34px] p-6 sm:p-10 lg:p-12 border border-line/70"
      >
        {/* TOP HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-7 sm:pb-8 border-b border-line">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.15rem] font-extrabold uppercase tracking-[-0.02em] leading-[0.98] text-ink/90">
            AGENDE DIRETO NO WHATSAPP
          </h2>

          <p className="text-ink/70 text-[13.5px] sm:text-[14px] max-w-md leading-relaxed">
            Preencha os campos abaixo. Assim que selecionar todas as opções, a mensagem pronta aparece à direita para conferir e enviar.
          </p>
        </div>

        {/* 2-COLUMN FORM: INPUTS ON LEFT, PREVIEW + SUBMIT CTA AFTER PREVIEW ON RIGHT */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
        >
          {/* LEFT COLUMN — INPUTS */}
          <div className="lg:col-span-7 space-y-5">
            {/* Name */}
            <div>
              <label
                htmlFor="booking-name"
                className="block text-xs font-bold uppercase tracking-wide text-ink mb-2"
              >
                Seu nome
              </label>
              <input
                id="booking-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                  if (submittedMessage) setSubmittedMessage(null);
                }}
                placeholder="Como prefere ser chamado"
                className="w-full bg-surface border border-line focus:border-obsidian rounded-2xl px-4 py-3 text-[13.5px] sm:text-[14px] text-ink placeholder:text-ink-subtle outline-none transition-colors duration-300"
              />
            </div>

            {/* Service Selector Pills */}
            <div>
              <span className="block text-xs font-bold uppercase tracking-wide text-ink mb-2">
                Serviço desejado
              </span>
              <div className="flex flex-wrap gap-2">
                {SERVICES.map((service) => {
                  const active = selectedService === service.name;
                  return (
                    <motion.button
                      key={service.id}
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        onChangeService(service.name);
                        if (submittedMessage) setSubmittedMessage(null);
                      }}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors duration-300 border ${
                        active
                          ? 'bg-obsidian text-white border-obsidian'
                          : 'bg-surface text-ink-muted border-line hover:border-obsidian/40 hover:text-ink'
                      }`}
                    >
                      {service.name}
                      <span
                        className={`ml-1.5 tabular-nums ${
                          active ? 'text-white/70' : 'text-ink-subtle'
                        }`}
                      >
                        R$ {service.price}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Date + Period */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-day"
                  className="block text-xs font-bold uppercase tracking-wide text-ink mb-2"
                >
                  Dia preferido
                </label>
                <input
                  id="booking-day"
                  type="date"
                  value={day}
                  onChange={(e) => {
                    setDay(e.target.value);
                    if (error) setError('');
                    if (submittedMessage) setSubmittedMessage(null);
                  }}
                  className="w-full bg-surface border border-line focus:border-obsidian rounded-2xl px-4 py-3 text-[13.5px] text-ink outline-none transition-colors duration-300"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-period"
                  className="block text-xs font-bold uppercase tracking-wide text-ink mb-2"
                >
                  Turno
                </label>
                <select
                  id="booking-period"
                  value={period}
                  onChange={(e) => {
                    setPeriod(e.target.value);
                    if (error) setError('');
                    if (submittedMessage) setSubmittedMessage(null);
                  }}
                  className="w-full bg-surface border border-line focus:border-obsidian rounded-2xl px-4 py-3 text-[13.5px] text-ink outline-none transition-colors duration-300 cursor-pointer"
                >
                  <option value="">Selecione um turno</option>
                  {PERIODS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Optional Notes */}
            <div>
              <label
                htmlFor="booking-notes"
                className="block text-xs font-bold uppercase tracking-wide text-ink mb-2"
              >
                Observação{' '}
                <span className="font-normal normal-case text-ink-subtle">(opcional)</span>
              </label>
              <input
                id="booking-notes"
                type="text"
                value={notes}
                onChange={(e) => {
                  setNotes(e.target.value);
                  if (submittedMessage) setSubmittedMessage(null);
                }}
                placeholder="Ex.: degradê navalhado, barbeiro de preferência..."
                className="w-full bg-surface border border-line focus:border-obsidian rounded-2xl px-4 py-3 text-[13.5px] text-ink placeholder:text-ink-subtle outline-none transition-colors duration-300"
              />
            </div>

            {error && (
              <p className="text-xs font-medium text-red-600">{error}</p>
            )}
          </div>

          {/* RIGHT COLUMN — STEP CHECKLIST / FINAL PREVIEW + SUBMIT CTA BELOW */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-6">
            <AnimatePresence mode="wait">
              {!showPreview ? (
                <motion.div
                  key="booking-progress"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-surface border border-line rounded-[22px] p-6 space-y-5 shadow-soft"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-xs font-black uppercase tracking-wide text-ink/90">
                        RESUMO DO AGENDAMENTO
                      </h3>
                      <p className="text-xs text-ink/70 mt-1">
                        Complete os itens para visualizar a mensagem final.
                      </p>
                    </div>
                    <span className="text-xs font-bold text-ink/90 tabular-nums shrink-0">
                      {completedCount}/4
                    </span>
                  </div>

                  {/* Animated Progress Bar */}
                  <div className="h-1.5 w-full bg-stone rounded-full overflow-hidden">
                    <motion.div
                      animate={{ width: `${(completedCount / 4) * 100}%` }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full bg-obsidian rounded-full"
                    />
                  </div>

                  <ul className="space-y-3">
                    {checklist.map((item) => (
                      <li
                        key={item.label}
                        className="flex items-center justify-between gap-3 text-[13px]"
                      >
                        <span
                          className={`transition-colors duration-300 ${
                            item.done
                              ? 'text-ink font-semibold'
                              : 'text-ink-subtle'
                          }`}
                        >
                          {item.label}
                        </span>
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-300 ${
                            item.done
                              ? 'bg-obsidian text-white'
                              : 'border border-line bg-stone/60 text-transparent'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ) : (
                <motion.div
                  key="booking-preview"
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-obsidian text-white rounded-[22px] p-6 border border-white/10 shadow-elevated space-y-5"
                >
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                    <div className="flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded-full bg-white text-obsidian flex items-center justify-center shrink-0">
                        <MessageSquare className="w-4 h-4" />
                      </span>
                      <div>
                        <h3 className="text-xs font-extrabold uppercase tracking-wide text-white/90 leading-tight">
                          PRÉVIA DA MENSAGEM
                        </h3>
                        <p className="text-[11px] text-white/70 mt-0.5">
                          Pronta para enviar no WhatsApp
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white hover:text-obsidian text-xs font-semibold text-white transition-colors duration-300"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Copiada
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copiar
                        </>
                      )}
                    </button>
                  </div>

                  <div className="bg-charcoal rounded-2xl p-4 border border-white/8">
                    <pre className="whitespace-pre-wrap font-sans text-xs sm:text-[13px] text-white/85 leading-relaxed">
                      {submittedMessage ?? payload.text}
                    </pre>
                  </div>

                  {submittedMessage && (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-white/70 leading-relaxed pt-1"
                    >
                      Integração pronta: assim que o número oficial do WhatsApp for adicionado na etapa final do projeto, o botão abaixo abrirá a conversa automaticamente.
                    </motion.p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit CTA — Positioned strictly AFTER the preview card on both Mobile and Desktop */}
            <div className="flex flex-col items-stretch sm:items-start gap-2.5">
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden w-full inline-flex items-center justify-between gap-4 bg-obsidian hover:bg-neutral-700 text-white pl-6 pr-2 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ease-out"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
                <span className="relative z-10">Continuar no WhatsApp</span>
                <span className="relative z-10 w-9 h-9 rounded-full bg-white/90 text-obsidian flex items-center justify-center transition-transform duration-300 ease-out group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.85} />
                </span>
              </motion.button>

              <span className="text-xs text-ink/70 text-center sm:text-left px-1">
                Confirmação direta com a equipe.
              </span>
            </div>
          </div>
        </form>
      </motion.div>
    </section>
  );
}

function formatDateBR(isoDate: string) {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}
