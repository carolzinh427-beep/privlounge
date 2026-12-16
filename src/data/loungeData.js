export const MENU_URL = '/cardapio'

export const CONTACT_INFO = {
  brandTag: 'PRIV CLUB',
  city: 'Vila Velha ES',
  address: 'Vila Velha ES',
  hours: 'Qui a Dom 21h às 05h',
  phoneDisplay: '27 99501 9111',
  whatsappNumber: '5527995019111',
  instagram: 'https://www.instagram.com/priv.lounge/',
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
    image: '/images/menu/negroni.jpg',
  },
  {
    id: 'velvet-noir-martini',
    name: 'Velvet Noir Martini',
    tag: 'Mais Pedido',
    price: 'R$ 52',
    description:
      'Vodka premium, licor de amora negra, redução de lichia, limão siciliano e espuma de frutas vermelhas',
    image: '/images/menu/martini.jpg',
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
    image: '/images/menu/brioches.jpg',
  },
  {
    id: 'camaroes-aioli-neon',
    name: 'Camarões Crocantes ao Aioli Neon',
    tag: 'Sucesso da Priv',
    price: 'R$ 86',
    description:
      'Camarões rosa empanados em panko dourado com aioli cremoso de pimenta rosa e limão siciliano braseado',
    image: '/images/menu/camaroes.jpg',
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
        image: '/images/menu/negroni.jpg',
      },
      {
        id: 'c-velvet-noir',
        name: 'Velvet Noir Martini',
        tag: 'Mais Pedido',
        price: 'R$ 52',
        description:
          'Vodka premium, licor de amora negra, redução artesanal de lichia, limão siciliano e espuma de frutas vermelhas com pó de ouro',
        image: '/images/menu/martini.jpg',
      },
      {
        id: 'c-midnight-spritz',
        name: 'Midnight Champagne Spritz',
        tag: 'VIP Selection',
        price: 'R$ 56',
        description:
          'Espumante brut rosé, licor de flor de sabugueiro, toque de pimenta rosa, morango fresco e aroma cítrico',
        image: '/images/menu/spritz.jpg',
      },
      {
        id: 'c-neon-gin-tonic',
        image: '/images/menu/gin-tonic.jpg',
        name: 'Neon Gin Tonic da Casa',
        tag: 'Assinatura',
        price: 'R$ 46',
        description:
          'Gin importado, água tônica artesanal, xarope de pitaya rosa, zimbro e ramo de alecrim fresco',
      },
      {
        id: 'c-priv-moscow',
        image: '/images/menu/moscow-mule.jpg',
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
        image: '/images/menu/pink-eclipse.jpg',
        name: 'Pink Eclipse Zero',
        tag: 'Mais Pedido',
        price: 'R$ 32',
        description:
          'Infusão gelada de hibisco, purê de morango, limão siciliano, água com gás e hortelã fresca',
      },
      {
        id: 'sa-velvet-berry',
        image: '/images/menu/velvet-berry.jpg',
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
        image: '/images/menu/cerveja-heineken.jpg',
        name: 'Heineken Long Neck',
        tag: 'Mais Pedida',
        price: 'R$ 18',
        description: 'Puro malte 330ml servida na temperatura ideal',
      },
      {
        id: 'cerv-corona',
        image: '/images/menu/cerveja-corona.jpg',
        name: 'Corona Extra Long Neck',
        tag: 'Refrescante',
        price: 'R$ 20',
        description: 'Cerveja leve 330ml servida com fatia de limão tahiti',
      },
      {
        id: 'cerv-stella',
        image: '/images/menu/cerveja-stella.jpg',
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
        image: '/images/menu/combo-vodka.jpg',
        name: 'Combo Vodka Grey Goose e 5 Energéticos',
        tag: 'Camarote VIP',
        price: 'R$ 690',
        description: 'Garrafa 750ml servida com balde de gelo e 5 latas de Red Bull',
      },
      {
        id: 'beb-combo-gin',
        image: '/images/menu/combo-gin.jpg',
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
        image: '/images/menu/energetico.jpg',
        name: 'Energético Red Bull',
        tag: 'Tradicional ou Sabores',
        price: 'R$ 22',
        description: 'Lata 250ml nas opções tradicional, tropical ou melancia',
      },
      {
        id: 'beb-agua',
        image: '/images/menu/agua.jpg',
        name: 'Água Mineral com ou sem Gás',
        tag: 'Gelada',
        price: 'R$ 10',
        description: 'Garrafa 330ml servida bem gelada',
      },
      {
        id: 'beb-refri',
        image: '/images/menu/refrigerante.jpg',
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
        image: '/images/menu/brioches.jpg',
      },
      {
        id: 'pet-camaroes',
        name: 'Camarões Crocantes ao Aioli Neon',
        tag: 'Sucesso da Priv',
        price: 'R$ 86',
        description:
          'Camarões rosa empanados em panko dourado, acompanhados de aioli cremoso de pimenta rosa e limão siciliano braseado',
        image: '/images/menu/camaroes.jpg',
      },
      {
        id: 'pet-tartar',
        name: 'Tartar de Filé Mignon Trufado',
        tag: 'Escolha do Chef',
        price: 'R$ 74',
        description:
          'Filé mignon cortado na ponta da faca, azeite de trufas negras, gema curada, flor de sal e chips artesanais de raiz',
        image: '/images/menu/tartare.jpg',
      },
      {
        id: 'pet-batata-trufada',
        image: '/images/menu/fritas-trufadas.jpg',
        name: 'Fritas Trufadas com Parmesão',
        tag: 'Para Compartilhar com a Galera',
        price: 'R$ 48',
        description:
          'Batatas rústicas crocantes finalizadas com azeite de trufas brancas, parmesão ralado na hora e aioli da casa',
      },
      {
        id: 'pet-dadinho',
        image: '/images/menu/dadinhos.jpg',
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
    slug: 'pink-velvet-nights',
    dayLabel: 'SEX 18 DEZ',
    time: '22h00',
    title: 'PINK VELVET NIGHTS',
    djHeadline: 'DJ Vintage Noir, Luna K e Sax Live',
    genre: 'Afro House e Melodic Techno',
    image: '/images/shows/pink-velvet.jpg',
    about:
      'Uma noite imersiva de Afro House e Melodic Techno com iluminação cênica rosa neon, performance de sax ao vivo e curadoria VIP do PRIV LOUNGE',
    schedule: [
      { time: '22h00', act: 'Warm Up Resident Priv' },
      { time: '23h30', act: 'Luna K Extended Set' },
      { time: '01h30', act: 'DJ Vintage Noir e Sax Live' },
      { time: '03h30', act: 'After Hours Priv Club' },
    ],
    ticketLots: [
      {
        id: 'ev1-lote-1',
        name: 'Pista VIP',
        lotLabel: 'Primeiro Lote',
        priceValue: 90,
        priceDisplay: 'R$ 90',
        status: 'Últimas unidades',
        perks: ['Acesso prioritário sem fila', 'Welcome drink autoral até 23h30'],
      },
      {
        id: 'ev1-lote-2',
        name: 'Pista VIP',
        lotLabel: 'Segundo Lote',
        priceValue: 120,
        priceDisplay: 'R$ 120',
        status: 'Disponível',
        perks: ['Acesso prioritário sem fila', 'Acesso ao lounge principal e pista'],
      },
      {
        id: 'ev1-front',
        name: 'Front Stage Priv',
        lotLabel: 'Lote Único',
        priceValue: 180,
        priceDisplay: 'R$ 180',
        status: 'Disponível',
        perks: ['Área exclusiva em frente ao DJ', 'Bar exclusivo e atendimento ágil'],
      },
    ],
    camarotes: [
      {
        id: 'ev1-cam-pink',
        name: 'Camarote Pink Privê',
        capacity: 'Até 8 pessoas',
        consumacao: 'R$ 1800 em consumação',
        priceValue: 2400,
        priceDisplay: 'R$ 2400',
        perks: [
          'Mesa exclusiva com vista privilegiada do palco',
          '1 Garrafa de Espumante Rosé de cortesia',
          'Garçom dedicado e entrada VIP separada',
        ],
      },
      {
        id: 'ev1-cam-black',
        name: 'Lounge Black Champagne',
        capacity: 'Até 12 pessoas',
        consumacao: 'R$ 3500 em consumação',
        priceValue: 4500,
        priceDisplay: 'R$ 4500',
        perks: [
          'Sofá privativo no mezanino exclusivo',
          'Combo premium e 2 garrafas de champagne',
          'Concierge dedicado e acesso imediato',
        ],
      },
    ],
  },
  {
    id: 'ev-2',
    slug: 'panther-after-dark',
    dayLabel: 'SÁB 19 DEZ',
    time: '22h30',
    title: 'PANTHER AFTER DARK',
    djHeadline: 'DJ Kairo, MC Bellatrix e Resident Priv',
    genre: 'Open Format, Hip Hop e Funk Chic',
    image: '/images/shows/panther-dark.jpg',
    about:
      'O sábado mais disputado de Vila Velha ES reunindo Hip Hop, Open Format e Funk Chic com show ao vivo e experiência completa de camarotes',
    schedule: [
      { time: '22h30', act: 'Resident Priv Open Format' },
      { time: '00h00', act: 'DJ Kairo Hip Hop Session' },
      { time: '01h45', act: 'MC Bellatrix Show ao Vivo' },
      { time: '03h15', act: 'Back to Back Encerramento' },
    ],
    ticketLots: [
      {
        id: 'ev2-lote-1',
        name: 'Pista VIP',
        lotLabel: 'Primeiro Lote',
        priceValue: 110,
        priceDisplay: 'R$ 110',
        status: 'Últimas unidades',
        perks: ['Acesso prioritário sem fila', 'Welcome drink até 23h30'],
      },
      {
        id: 'ev2-lote-2',
        name: 'Pista VIP',
        lotLabel: 'Segundo Lote',
        priceValue: 140,
        priceDisplay: 'R$ 140',
        status: 'Disponível',
        perks: ['Acesso prioritário', 'Pista principal e bar 360'],
      },
      {
        id: 'ev2-front',
        name: 'Front Stage Priv',
        lotLabel: 'Lote Único',
        priceValue: 210,
        priceDisplay: 'R$ 210',
        status: 'Disponível',
        perks: ['Visão privilegiada do show', 'Bar dedicado e entrada exclusiva'],
      },
    ],
    camarotes: [
      {
        id: 'ev2-cam-pink',
        name: 'Camarote Pink Privê',
        capacity: 'Até 8 pessoas',
        consumacao: 'R$ 2000 em consumação',
        priceValue: 2600,
        priceDisplay: 'R$ 2600',
        perks: [
          'Localização central elevada',
          '1 Garrafa de Espumante Rosé de cortesia',
          'Atendimento exclusivo de garçom',
        ],
      },
      {
        id: 'ev2-cam-black',
        name: 'Lounge Black Champagne',
        capacity: 'Até 12 pessoas',
        consumacao: 'R$ 3800 em consumação',
        priceValue: 4800,
        priceDisplay: 'R$ 4800',
        perks: [
          'Mezanino master com sofá privativo',
          'Combo Grey Goose e 2 espumantes',
          'Concierge exclusivo durante toda a noite',
        ],
      },
    ],
  },
  {
    id: 'ev-3',
    slug: 'midnight-champagne-club',
    dayLabel: 'QUI 24 DEZ',
    time: '21h30',
    title: 'MIDNIGHT CHAMPAGNE CLUB',
    djHeadline: 'Sasha Vance, Duo Velvet e Live Percussion',
    genre: 'Deep House e Nu Disco',
    image: '/images/shows/midnight-champagne.jpg',
    about:
      'Quinta feira sofisticada com Deep House, Nu Disco e percussão ao vivo para brindar com espumantes e coquetelaria autoral',
    schedule: [
      { time: '21h30', act: 'Duo Velvet Lounge Set' },
      { time: '23h30', act: 'Sasha Vance e Live Percussion' },
      { time: '02h00', act: 'Deep Closing Session' },
    ],
    ticketLots: [
      {
        id: 'ev3-lote-1',
        name: 'Acesso Lounge',
        lotLabel: 'Primeiro Lote',
        priceValue: 70,
        priceDisplay: 'R$ 70',
        status: 'Disponível',
        perks: ['Acesso ao lounge principal', 'Taça de boas vindas até 23h'],
      },
      {
        id: 'ev3-lote-2',
        name: 'Acesso Lounge VIP',
        lotLabel: 'Segundo Lote',
        priceValue: 95,
        priceDisplay: 'R$ 95',
        status: 'Disponível',
        perks: ['Acesso prioritário sem fila', 'Acesso ao bar 360 e pista'],
      },
    ],
    camarotes: [
      {
        id: 'ev3-cam-pink',
        name: 'Camarote Champagne',
        capacity: 'Até 8 pessoas',
        consumacao: 'R$ 1600 em consumação',
        priceValue: 2100,
        priceDisplay: 'R$ 2100',
        perks: [
          'Mesa exclusiva no lounge central',
          '1 Garrafa de Chandon Rosé de cortesia',
          'Garçom dedicado',
        ],
      },
      {
        id: 'ev3-cam-black',
        name: 'Lounge Black Master',
        capacity: 'Até 12 pessoas',
        consumacao: 'R$ 3000 em consumação',
        priceValue: 3900,
        priceDisplay: 'R$ 3900',
        perks: [
          'Espaço reservado no mezanino',
          '2 Garrafas de champagne e combo premium',
          'Entrada VIP imediata',
        ],
      },
    ],
  },
  {
    id: 'ev-4',
    slug: 'sunset-to-neon-session',
    dayLabel: 'DOM 27 DEZ',
    time: '20h00',
    title: 'SUNSET TO NEON SESSION',
    djHeadline: 'DJ Dante e Marina Solis Live Vocal',
    genre: 'Soul e Vocal House',
    image: '/images/shows/sunset-neon.jpg',
    about:
      'O domingo perfeito para começar cedo com vocal ao vivo, soul moderno e vocal house em clima intimista de alto padrão',
    schedule: [
      { time: '20h00', act: 'DJ Dante Sunset Warm Up' },
      { time: '22h00', act: 'Marina Solis Live Vocal' },
      { time: '00h00', act: 'DJ Dante Vocal House Set' },
    ],
    ticketLots: [
      {
        id: 'ev4-lote-1',
        name: 'Acesso Sunset VIP',
        lotLabel: 'Primeiro Lote',
        priceValue: 60,
        priceDisplay: 'R$ 60',
        status: 'Disponível',
        perks: ['Entrada prioritária', 'Welcome drink até 21h30'],
      },
      {
        id: 'ev4-lote-2',
        name: 'Acesso Sunset VIP',
        lotLabel: 'Segundo Lote',
        priceValue: 85,
        priceDisplay: 'R$ 85',
        status: 'Disponível',
        perks: ['Entrada prioritária', 'Acesso completo ao lounge e bar 360'],
      },
    ],
    camarotes: [
      {
        id: 'ev4-cam-pink',
        name: 'Camarote Sunset Privê',
        capacity: 'Até 8 pessoas',
        consumacao: 'R$ 1500 em consumação',
        priceValue: 1950,
        priceDisplay: 'R$ 1950',
        perks: [
          'Mesa reservada com vista para o show',
          '1 Garrafa de Espumante Rosé de cortesia',
          'Atendimento dedicado',
        ],
      },
      {
        id: 'ev4-cam-black',
        name: 'Lounge Black Champagne',
        capacity: 'Até 12 pessoas',
        consumacao: 'R$ 2800 em consumação',
        priceValue: 3600,
        priceDisplay: 'R$ 3600',
        perks: [
          'Sofá exclusivo no mezanino',
          'Combo premium e champagne',
          'Concierge dedicado',
        ],
      },
    ],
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
