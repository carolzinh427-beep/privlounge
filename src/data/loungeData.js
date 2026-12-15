export const MENU_URL = '/cardapio'

export const CONTACT_INFO = {
  brandTag: 'PRIV CLUB',
  city: 'Vila Velha ES',
  status: 'Em breve',
  address: 'Vila Velha ES',
  hours: 'Qui a Dom 21h às 05h',
  phoneDisplay: '27 99501 9111',
  whatsappNumber: '5527995019111',
  instagram: 'https://instagram.com/privlounge',
  whatsappUrl:
    'https://wa.me/5527995019111?text=Ol%C3%A1%20gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20ingressos%20e%20camarotes%20no%20PRIV%20LOUNGE%20Vila%20Velha%20ES',
}

// 2 Drinks Mais Pedidos exibidos em linha na Home
export const TOP_DRINKS = [
  {
    id: 'pink-panther-negroni',
    name: 'Pink Panther Negroni',
    tag: 'Mais Pedido',
    price: 'R$ 48',
    description:
      'Gin infusionado com hibisco e framboesa, vermute rosso, Campari e gelo cristalino lapidado',
    image: '/images/drink-negroni.jpg',
  },
  {
    id: 'velvet-noir-martini',
    name: 'Velvet Noir Martini',
    tag: 'Mais Pedido',
    price: 'R$ 52',
    description:
      'Vodka premium, licor de amora negra, redução de lichia, limão siciliano e espuma de frutas vermelhas',
    image: '/images/drink-martini.jpg',
  },
]

// 2 Petiscos em destaque exibidos em linha abaixo dos drinks na Home
export const TOP_PETISCOS = [
  {
    id: 'mini-brioches-wagyu',
    name: 'Mini Brioches de Wagyu e Brie',
    tag: 'Para Compartilhar com a Galera',
    price: 'R$ 78',
    description:
      'Trio de sliders de carne Wagyu grelhada no ponto, queijo brie derretido, cebola caramelizada e mel trufado',
    image: '/images/food-sliders.jpg',
  },
  {
    id: 'camaroes-aioli-neon',
    name: 'Camarões Crocantes ao Aioli Neon',
    tag: 'Sucesso da Priv',
    price: 'R$ 86',
    description:
      'Camarões rosa empanados em panko dourado com aioli cremoso de pimenta rosa e limão siciliano braseado',
    image: '/images/food-prawns.jpg',
  },
]

// Cardápio Completo para a página /cardapio
export const FULL_MENU_CATEGORIES = [
  {
    id: 'drinks-com-alcool',
    label: 'Drinks com Álcool',
    subtitle: 'Coquetelaria autoral preparada na hora e clássicos selecionados',
    items: [
      {
        id: 'c-pink-panther',
        name: 'Pink Panther Negroni',
        tag: 'Mais Pedido',
        price: 'R$ 48',
        description:
          'Gin infusionado com hibisco e framboesa, vermute rosso, Campari, twist de grapefruit defumado e gelo lapidado',
        image: '/images/drink-negroni.jpg',
      },
      {
        id: 'c-velvet-noir',
        name: 'Velvet Noir Martini',
        tag: 'Mais Pedido',
        price: 'R$ 52',
        description:
          'Vodka premium, licor de amora negra, redução artesanal de lichia, limão siciliano e espuma de frutas vermelhas com pó de ouro',
        image: '/images/drink-martini.jpg',
      },
      {
        id: 'c-midnight-spritz',
        name: 'Midnight Champagne Spritz',
        tag: 'VIP Selection',
        price: 'R$ 56',
        description:
          'Espumante brut rosé, licor de flor de sabugueiro, toque de pimenta rosa, morango fresco e aroma cítrico',
        image: '/images/drink-spritz.jpg',
      },
      {
        id: 'c-neon-gin-tonic',
        name: 'Neon Gin Tonic da Casa',
        tag: 'Assinatura',
        price: 'R$ 46',
        description:
          'Gin importado, água tônica artesanal, xarope de pitaya rosa, zimbro e ramo de alecrim fresco',
      },
      {
        id: 'c-priv-moscow',
        name: 'Priv Moscow Mule Rosé',
        tag: 'Clássico Priv',
        price: 'R$ 44',
        description:
          'Vodka premium, limão tahiti, gengibre fresco e espuma aveludada de hibisco com limão siciliano',
      },
      {
        id: 'c-black-old-fashioned',
        name: 'Black Label Old Fashioned',
        tag: 'Reserva',
        price: 'R$ 54',
        description:
          'Bourbon envelhecido, açúcar demerara defumado, bitter aromático e casca de laranja bahia',
      },
    ],
  },
  {
    id: 'drinks-sem-alcool',
    label: 'Drinks sem Álcool',
    subtitle: 'Mocktails autorais refrescantes com zero álcool e máximo sabor',
    items: [
      {
        id: 'sa-pink-eclipse',
        name: 'Pink Eclipse Zero',
        tag: 'Mais Pedido',
        price: 'R$ 32',
        description:
          'Infusão gelada de hibisco, purê de morango, limão siciliano, água com gás e hortelã fresca',
      },
      {
        id: 'sa-velvet-berry',
        name: 'Velvet Berry Spritz Zero',
        tag: 'Refrescante',
        price: 'R$ 34',
        description:
          'Frutas vermelhas maceradas, xarope de lichia, tônica premium e espuma cítrica de gengibre',
      },
      {
        id: 'sa-tropical-gold',
        name: 'Tropical Gold Punch',
        tag: 'Assinatura',
        price: 'R$ 32',
        description:
          'Maracujá fresco, manga, toque de pimenta rosa, água de coco natural e raspas de limão',
      },
      {
        id: 'sa-mule-virgin',
        name: 'Virgin Mule de Framboesa',
        tag: 'Zero Álcool',
        price: 'R$ 30',
        description:
          'Extrato artesanal de gengibre, suco de limão tahiti, framboesa e espuma leve de gengibre',
      },
    ],
  },
  {
    id: 'cervejas',
    label: 'Cervejas',
    subtitle: 'Long necks trincando e rótulos selecionados',
    items: [
      {
        id: 'cerv-heineken',
        name: 'Heineken Long Neck',
        tag: 'Mais Pedida',
        price: 'R$ 18',
        description: 'Puro malte 330ml servida na temperatura ideal',
      },
      {
        id: 'cerv-corona',
        name: 'Corona Extra Long Neck',
        tag: 'Refrescante',
        price: 'R$ 20',
        description: 'Cerveja leve 330ml servida com fatia de limão tahiti',
      },
      {
        id: 'cerv-stella',
        name: 'Stella Artois Long Neck',
        tag: 'Premium',
        price: 'R$ 18',
        description: 'Lager belga equilibrada 330ml com final refrescante',
      },
      {
        id: 'cerv-heineken-zero',
        name: 'Heineken Zero Álcool',
        tag: 'Zero Álcool',
        price: 'R$ 18',
        description: 'Puro malte sem álcool 330ml gelada na medida',
      },
      {
        id: 'cerv-balde',
        name: 'Balde Priv com 6 Long Necks',
        tag: 'Para a Galera',
        price: 'R$ 96',
        description: 'Escolha 6 unidades entre Heineken, Corona ou Stella no balde de gelo',
      },
    ],
  },
  {
    id: 'bebidas',
    label: 'Bebidas',
    subtitle: 'Garrafas VIP, doses, espumantes, energéticos e não alcoólicos',
    items: [
      {
        id: 'beb-combo-vodka',
        name: 'Combo Vodka Grey Goose e 5 Energéticos',
        tag: 'Camarote VIP',
        price: 'R$ 690',
        description: 'Garrafa 750ml servida com balde de gelo e 5 latas de Red Bull',
      },
      {
        id: 'beb-combo-gin',
        name: 'Combo Gin Tanqueray e 5 Tônicas',
        tag: 'Mais Pedido',
        price: 'R$ 540',
        description: 'Garrafa 750ml acompanhada de 5 tônicas premium e especiarias',
      },
      {
        id: 'beb-chandon',
        name: 'Espumante Chandon Rosé',
        tag: 'Brinde VIP',
        price: 'R$ 290',
        description: 'Garrafa 750ml servida em champanheira com gelo',
      },
      {
        id: 'beb-whisky-dose',
        name: 'Dose Whisky Johnnie Walker Black Label',
        tag: 'Dose 50ml',
        price: 'R$ 42',
        description: 'Servido puro ou com gelo cristalino lapidado',
      },
      {
        id: 'beb-redbull',
        name: 'Energético Red Bull',
        tag: 'Tradicional ou Sabores',
        price: 'R$ 22',
        description: 'Lata 250ml nas opções tradicional, tropical ou melancia',
      },
      {
        id: 'beb-agua',
        name: 'Água Mineral com ou sem Gás',
        tag: 'Gelada',
        price: 'R$ 10',
        description: 'Garrafa 330ml servida bem gelada',
      },
      {
        id: 'beb-refri',
        name: 'Refrigerante Lata',
        tag: 'Gelado',
        price: 'R$ 12',
        description: 'Coca Cola tradicional, Coca Cola Zero ou Guaraná 350ml',
      },
    ],
  },
  {
    id: 'petiscos',
    label: 'Petiscos',
    subtitle: 'Gastronomia de lounge para compartilhar com a galera e sucessos da casa',
    items: [
      {
        id: 'pet-brioches',
        name: 'Mini Brioches de Wagyu e Brie',
        tag: 'Para Compartilhar com a Galera',
        price: 'R$ 78',
        description:
          'Trio de sliders de carne Wagyu grelhada no ponto, queijo brie derretido, cebola caramelizada no vinho tinto e mel trufado',
        image: '/images/food-sliders.jpg',
      },
      {
        id: 'pet-camaroes',
        name: 'Camarões Crocantes ao Aioli Neon',
        tag: 'Sucesso da Priv',
        price: 'R$ 86',
        description:
          'Camarões rosa empanados em panko dourado, acompanhados de aioli cremoso de pimenta rosa e limão siciliano braseado',
        image: '/images/food-prawns.jpg',
      },
      {
        id: 'pet-tartar',
        name: 'Tartar de Filé Mignon Trufado',
        tag: 'Escolha do Chef',
        price: 'R$ 74',
        description:
          'Filé mignon cortado na ponta da faca, azeite de trufas negras, gema curada, flor de sal e chips artesanais de raiz',
        image: '/images/food-tartare.jpg',
      },
      {
        id: 'pet-batata-trufada',
        name: 'Fritas Trufadas com Parmesão',
        tag: 'Para Compartilhar com a Galera',
        price: 'R$ 48',
        description:
          'Batatas rústicas crocantes finalizadas com azeite de trufas brancas, parmesão ralado na hora e aioli da casa',
      },
      {
        id: 'pet-dadinho',
        name: 'Dadinhos de Tapioca com Geleia de Pimenta',
        tag: 'Clássico da Noite',
        price: 'R$ 46',
        description:
          'Cubos dourados de tapioca com queijo coalho servidos com geleia artesanal de pimenta agridoce',
      },
      {
        id: 'pet-file-gorgonzola',
        name: 'Iscas de Filé Mignon ao Molho Gorgonzola',
        tag: 'Sucesso da Priv',
        price: 'R$ 84',
        description:
          'Tiras macias de filé mignon salteadas na manteiga de ervas com creme suave de gorgonzola e pão italiano tostado',
      },
    ],
  },
]

export const UPCOMING_EVENTS = [
  {
    id: 'ev-1',
    dayLabel: 'SEX 18 DEZ',
    title: 'PINK VELVET NIGHTS',
    genre: 'Afro House e Melodic Techno',
    lineup: 'DJ Vintage Noir, B2B Luna K e Sax Live',
    time: 'Abertura 22h00',
    ctaLabel: 'Comprar Ingresso',
    ctaType: 'ticket',
    priceFrom: 'A partir de R$ 90',
    featured: true,
  },
  {
    id: 'ev-2',
    dayLabel: 'SÁB 19 DEZ',
    title: 'PANTHER AFTER DARK',
    genre: 'Open Format, Hip Hop e Funk Chic',
    lineup: 'DJ Kairo, MC Bellatrix e Resident Priv',
    time: 'Abertura 22h30',
    ctaLabel: 'Comprar Ingresso',
    ctaType: 'ticket',
    priceFrom: 'A partir de R$ 110',
    featured: false,
  },
  {
    id: 'ev-3',
    dayLabel: 'QUI 24 DEZ',
    title: 'MIDNIGHT CHAMPAGNE CLUB',
    genre: 'Deep House e Nu Disco',
    lineup: 'Sasha Vance, Duo Velvet e Live Percussion',
    time: 'Abertura 21h30',
    ctaLabel: 'Lista VIP',
    ctaType: 'vip',
    priceFrom: 'Lista VIP até 23h',
    featured: false,
  },
  {
    id: 'ev-4',
    dayLabel: 'DOM 27 DEZ',
    title: 'SUNSET TO NEON SESSION',
    genre: 'Soul e House',
    lineup: 'DJ Dante e Marina Solis Live Vocal',
    time: 'Abertura 20h00',
    ctaLabel: 'Lista VIP',
    ctaType: 'vip',
    priceFrom: 'Cortesia com nome na lista',
    featured: false,
  },
]

export const TICKET_TIERS = [
  {
    id: 'pista-vip',
    name: 'Ingresso Antecipado VIP',
    badge: 'Segundo Lote',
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
    badge: 'Até 8 pessoas',
    price: 'R$ 2400',
    unit: 'R$ 1800 em consumação',
    perks: [
      'Mesa exclusiva com vista privilegiada do DJ',
      '1 Garrafa de Espumante Rosé de cortesia',
      'Garçom dedicado e entrada VIP separada',
    ],
  },
  {
    id: 'lounge-black',
    name: 'Lounge Black Champagne',
    badge: 'Experiência Master até 12 pessoas',
    price: 'R$ 4500',
    unit: 'R$ 3500 em consumação',
    perks: [
      'Sofá privativo no mezanino exclusivo',
      'Combo premium e 2 garrafas de champagne',
      'Concierge dedicado e manobrista cortesia',
    ],
  },
]

export const GALLERY_ITEMS = [
  {
    id: 'bar-360',
    title: 'Bar Central 360',
    subtitle: 'Coquetelaria autoral em cenário de alto luxo',
    tag: 'PRIV CLUB',
    image: '/images/gallery-circular-bar.png',
  },
  {
    id: 'salao-principal',
    title: 'Main Floor e Mezanino',
    subtitle: 'Iluminação neon exclusiva e camarotes elevados',
    tag: 'EXPERIÊNCIA VIP',
    image: '/images/gallery-lounge-mascot.png',
  },
  {
    id: 'balcao-neon',
    title: 'Signature Bar e Drinks',
    subtitle: 'Sua noite começa aqui com drinks feitos na hora',
    tag: 'DRINKS AUTORAIS',
    image: '/images/gallery-bar-mascot.png',
  },
]
