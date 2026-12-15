// URL configurável do cardápio digital externo
export const MENU_URL = 'https://cardapio.privlounge.com.br'

export const CONTACT_INFO = {
  address: 'Av. Europa, 842 — Jardins, São Paulo',
  hours: 'Qui a Dom • 21h às 05h',
  instagram: 'https://instagram.com/privlounge',
  whatsappNumber: '5511999990000',
  whatsappUrl: 'https://wa.me/5511999990000?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20ingressos%20e%20camarotes%20no%20PRIV%20LOUNGE.',
}

export const TOP_DRINKS = [
  {
    id: 'pink-panther-negroni',
    name: 'Pink Panther Negroni',
    tag: 'Assinatura',
    price: 'R$ 48',
    description:
      'Gin infusionado com hibisco e framboesa, vermute rosso, Campari, twist de grapefruit defumado e gelo cristalino lapidado.',
    image: '/images/drink-negroni.jpg',
  },
  {
    id: 'velvet-noir-martini',
    name: 'Velvet Noir Martini',
    tag: 'Mais Pedido',
    price: 'R$ 52',
    description:
      'Vodka ultra-premium, licor de amora negra, redução artesanal de lichia, limão siciliano e espuma de frutas vermelhas com pó de ouro.',
    image: '/images/drink-martini.jpg',
  },
  {
    id: 'midnight-champagne-spritz',
    name: 'Midnight Champagne Spritz',
    tag: 'VIP Selection',
    price: 'R$ 56',
    description:
      'Espumante brut rosé, licor de flor de sabugueiro, toque de pimenta rosa, morango fresco e aroma cítrico refrescante.',
    image: '/images/drink-spritz.jpg',
  },
]

export const TOP_PETISCOS = [
  {
    id: 'tartar-trufado',
    name: 'Tartar de Filé Mignon Trufado',
    tag: "Chef's Choice",
    price: 'R$ 74',
    description:
      'Filé mignon cortado na ponta da faca, azeite de trufas negras, gema curada, flor de sal e chips artesanais de raiz.',
    image: '/images/food-tartare.jpg',
  },
  {
    id: 'camaroes-aioli-neon',
    name: 'Camarões Crocantes ao Aioli Neon',
    tag: 'Mais Pedido',
    price: 'R$ 86',
    description:
      'Camarões rosa empanados em panko dourado, acompanhados de aioli cremoso de pimenta rosa e limão siciliano braseado.',
    image: '/images/food-prawns.jpg',
  },
  {
    id: 'mini-brioches-wagyu',
    name: 'Mini Brioches de Wagyu & Brie',
    tag: 'Para Compartilhar',
    price: 'R$ 78',
    description:
      'Trio de sliders de carne Wagyu grelhada no ponto, queijo brie derretido, cebola caramelizada no vinho tinto e toque de mel trufado.',
    image: '/images/food-sliders.jpg',
  },
]

export const UPCOMING_EVENTS = [
  {
    id: 'ev-1',
    dayLabel: 'SEX • 18 DEZ',
    title: 'PINK VELVET NIGHTS',
    genre: 'Afro House & Melodic Techno',
    lineup: 'DJ Vintage Noir • B2B Luna K • Sax Live',
    time: 'Abertura 22h00',
    ctaLabel: 'Comprar Ingresso',
    ctaType: 'ticket',
    priceFrom: 'A partir de R$ 90',
    featured: true,
  },
  {
    id: 'ev-2',
    dayLabel: 'SÁB • 19 DEZ',
    title: 'PANTHER AFTER DARK',
    genre: 'Open Format, Hip-Hop & Funk Chic',
    lineup: 'DJ Kairo • MC Bellatrix • Resident Priv',
    time: 'Abertura 22h30',
    ctaLabel: 'Comprar Ingresso',
    ctaType: 'ticket',
    priceFrom: 'A partir de R$ 110',
    featured: false,
  },
  {
    id: 'ev-3',
    dayLabel: 'QUI • 24 DEZ',
    title: 'MIDNIGHT CHAMPAGNE CLUB',
    genre: 'Deep House & Nu-Disco',
    lineup: 'Sasha Vance • Duo Velvet • Live Percussion',
    time: 'Abertura 21h30',
    ctaLabel: 'Lista VIP',
    ctaType: 'vip',
    priceFrom: 'Lista VIP até 23h',
    featured: false,
  },
  {
    id: 'ev-4',
    dayLabel: 'DOM • 27 DEZ',
    title: 'SUNSET TO NEON SESSION',
    genre: 'R&B, Soul & House',
    lineup: 'DJ Dante • Marina Solis (Live Vocal)',
    time: 'Abertura 20h00',
    ctaLabel: 'Lista VIP',
    ctaType: 'vip',
    priceFrom: 'Cortesia c/ nome na lista',
    featured: false,
  },
]

export const TICKET_TIERS = [
  {
    id: 'pista-vip',
    name: 'Ingresso Antecipado VIP',
    badge: '2º LOTE',
    price: 'R$ 90',
    unit: 'por pessoa',
    perks: [
      'Acesso prioritário sem fila',
      '1 Welcome Drink autoral até 23h30',
      'Acesso ao lounge principal e pista',
    ],
  },
  {
    id: 'camarote-pink',
    name: 'Camarote Pink Privê',
    badge: 'ATÉ 8 PESSOAS',
    price: 'R$ 2.400',
    unit: 'R$ 1.800 em consumação',
    perks: [
      'Mesa exclusiva com vista privilegiada do DJ',
      '1 Garrafa de Espumante Rosé de cortesia',
      'Garçom dedicado e entrada VIP separada',
    ],
  },
  {
    id: 'lounge-black',
    name: 'Lounge Black Champagne',
    badge: 'EXPERIÊNCIA MASTER • ATÉ 12 PESSOAS',
    price: 'R$ 4.500',
    unit: 'R$ 3.500 em consumação',
    perks: [
      'Sofá privativo no mezanino exclusivo',
      'Combo premium + 2 garrafas de champagne',
      'Concierge dedicado e manobrista cortesia',
    ],
  },
]
