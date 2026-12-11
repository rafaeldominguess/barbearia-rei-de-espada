export interface ServiceItem {
  id: string;
  name: string;
  price: string;
  duration: string;
  category: 'cabelo' | 'barba-combo';
  description: string;
  details: string[];
  image: string;
  featured?: boolean;
}

export interface BarberItem {
  id: string;
  name: string;
  role: string;
  experience: string;
  image: string;
  initials: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'espaco' | 'trabalhos';
  image: string;
  span?: 'large' | 'wide' | 'normal';
}

export interface TestimonialItem {
  id: string;
  name: string;
  context: string;
  service: string;
  quote: string;
  initials: string;
}

export const BARBERSHOP_CONFIG = {
  name: 'Rei de Espada',
  fullName: 'Barbearia Rei de Espada',
  since: '2017',
  logo: '/images/logo-rei-de-espada.jpg',
  city: 'Santa Maria, RS',
  // Preencher no final do projeto com DDI + DDD + Número (somente dígitos). Ex: '5555999999999'
  whatsappNumber: '',
  phoneDisplay: '(55) 9____-____',
  email: 'contato@barbeariareideespada.com.br',
  instagram: '@barbeariareideespada',
  instagramUrl: 'https://instagram.com',
  address: {
    street: 'Rua do Acampamento, 340',
    neighborhood: 'Centro',
    cityState: 'Santa Maria - RS',
    zip: '97050-002',
  },
  hours: [
    { days: 'Terça a Sexta', time: '09h às 20h' },
    { days: 'Sábado', time: '09h às 18h' },
    { days: 'Domingo e Segunda', time: 'Fechado' },
  ],
  mapsQuery: 'Centro, Santa Maria - RS',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Centro,+Santa+Maria+-+RS&output=embed',
  mapsDirectUrl:
    'https://www.google.com/maps/search/?api=1&query=Centro,+Santa+Maria+-+RS',
};

export const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Barbeiros', href: '#barbeiros' },
  { label: 'A Barbearia', href: '#barbearia' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Contato', href: '#contato' },
];

export const HERO_SPECS = [
  {
    label: 'Tradição',
    value: 'Desde 2017',
    sub: 'Referência em Santa Maria',
  },
  {
    label: 'Horário',
    value: 'Terça a Sábado',
    sub: '09h às 20h • Sáb. até 18h',
  },
  {
    label: 'Especialidade',
    value: 'Degradê e Navalha',
    sub: 'Acabamento e toalha quente',
  },
  {
    label: 'Atendimento',
    value: 'Hora Marcada',
    sub: 'Sem fila e sem pressa',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'corte-masculino',
    name: 'Corte Masculino',
    price: '45',
    duration: '40 min',
    category: 'cabelo',
    description:
      'Degradê, social, americano ou tesoura com acabamento na navalha e finalização.',
    details: ['Degradê', 'Tesoura', 'Navalha', 'Lavagem'],
    image: '/images/work-fade.jpg',
  },
  {
    id: 'combo-rei',
    name: 'Corte + Barba',
    price: '75',
    duration: '1h 10min',
    category: 'barba-combo',
    description:
      'Pacote completo da casa: corte estruturado e barba desenhada com toalha quente.',
    details: ['Corte completo', 'Toalha quente', 'Balm', 'Pós-barba'],
    image: '/images/about-craft.jpg',
    featured: true,
  },
  {
    id: 'barba-terapia',
    name: 'Barba na Navalha',
    price: '35',
    duration: '30 min',
    category: 'barba-combo',
    description:
      'Desenho e alinhamento dos fios com vapor, toalha quente e óleo hidratante.',
    details: ['Alinhamento', 'Toalha quente', 'Óleo de barba'],
    image: '/images/work-beard.jpg',
  },
  {
    id: 'pezinho-acabamento',
    name: 'Acabamento e Pezinho',
    price: '20',
    duration: '15 min',
    category: 'cabelo',
    description:
      'Manutenção rápida para manter nuca, costeletas e contornos sempre limpos.',
    details: ['Contorno navalha', 'Limpeza de nuca', 'Rápido'],
    image: '/images/space-chairs.jpg',
  },
  {
    id: 'sobrancelha',
    name: 'Sobrancelha',
    price: '15',
    duration: '15 min',
    category: 'barba-combo',
    description:
      'Limpeza natural na navalha ou pinça respeitando o desenho masculino.',
    details: ['Navalha ou pinça', 'Natural'],
    image: '/images/space-lounge.jpg',
  },
  {
    id: 'corte-infantil',
    name: 'Corte Infantil',
    price: '35',
    duration: '30 min',
    category: 'cabelo',
    description:
      'Atendimento tranquilo e paciente para a gurizada sair no estilo.',
    details: ['Até 12 anos', 'Tesoura e máquina'],
    image: '/images/hero-barber.jpg',
  },
];

export const BARBERS: BarberItem[] = [
  {
    id: 'barbeiro-rafael',
    name: 'Rafael Moraes',
    role: 'Fade & Tesoura',
    experience: '9 anos de banca',
    image: '/images/barber-1.jpg',
    initials: 'RM',
  },
  {
    id: 'barbeiro-matheus',
    name: 'Matheus Costa',
    role: 'Degradê & Textura',
    experience: '6 anos de banca',
    image: '/images/barber-2.jpg',
    initials: 'MC',
  },
  {
    id: 'barbeiro-diego',
    name: 'Diego Almeida',
    role: 'Barba & Clássico',
    experience: '8 anos de banca',
    image: '/images/barber-3.jpg',
    initials: 'DA',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'espaco-bancada',
    title: 'Bancadas e cadeiras',
    subtitle: 'Iluminação pensada para enxergar cada detalhe do degradê.',
    category: 'espaco',
    image: '/images/space-chairs.jpg',
    span: 'large',
  },
  {
    id: 'trabalho-fade',
    title: 'Mid fade texturizado',
    subtitle: 'Transição limpa e volume natural no topo.',
    category: 'trabalhos',
    image: '/images/work-fade.jpg',
    span: 'normal',
  },
  {
    id: 'trabalho-barba',
    title: 'Barba na navalha',
    subtitle: 'Contorno preciso com ritual de toalha quente.',
    category: 'trabalhos',
    image: '/images/work-beard.jpg',
    span: 'normal',
  },
  {
    id: 'espaco-espera',
    title: 'Área de espera',
    subtitle: 'Café passado na hora, sofá confortável e ambiente tranquilo.',
    category: 'espaco',
    image: '/images/space-lounge.jpg',
    span: 'wide',
  },
  {
    id: 'trabalho-tesoura',
    title: 'Corte na tesoura',
    subtitle: 'Estrutura pensada para o caimento natural do cabelo.',
    category: 'trabalhos',
    image: '/images/about-craft.jpg',
    span: 'normal',
  },
  {
    id: 'espaco-ambiente',
    title: 'Nosso ambiente',
    subtitle: 'Projeto contemporâneo no coração de Santa Maria.',
    category: 'espaco',
    image: '/images/hero-barber.jpg',
    span: 'normal',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Lucas Ferreira',
    context: 'Centro, Santa Maria',
    service: 'Corte + Barba',
    initials: 'LF',
    quote:
      'Corto na Rei de Espada há anos e o padrão nunca cai. O degradê fica limpo de verdade, a toalha quente na barba faz diferença e o horário marcado sempre é respeitado.',
  },
  {
    id: 't2',
    name: 'Gabriel Machado',
    context: 'Camobi, Santa Maria',
    service: 'Corte Masculino',
    initials: 'GM',
    quote:
      'Ambiente muito bem cuidado, sem aquela correria de barbearia lotada. Os barbeiros escutam exatamente como a gente quer o corte e entregam um acabamento impecável.',
  },
  {
    id: 't3',
    name: 'Henrique Silveira',
    context: 'Nossa Sra. de Fátima, Santa Maria',
    service: 'Barba na Navalha',
    initials: 'HS',
    quote:
      'A barba na navalha aqui é outro nível. Saio sempre com o rosto alinhado, pele sem irritação e ainda rola um café passado e boa conversa enquanto espera.',
  },
];

export function buildWhatsAppUrl(params: {
  name: string;
  service: string;
  day: string;
  period: string;
  notes: string;
}) {
  const lines = [
    `Olá, pessoal da ${BARBERSHOP_CONFIG.fullName}!`,
    `Meu nome é ${params.name.trim()}.`,
    `Gostaria de agendar: *${params.service}*.`,
    params.day ? `Dia de preferência: ${params.day}` : '',
    params.period ? `Turno: ${params.period}` : '',
    params.notes.trim() ? `Observação: ${params.notes.trim()}` : '',
  ].filter(Boolean);

  const text = lines.join('\n');
  const cleanNumber = BARBERSHOP_CONFIG.whatsappNumber.replace(/\D/g, '');
  const url = cleanNumber
    ? `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`
    : '';

  return { text, url, isConfigured: Boolean(cleanNumber) };
}
