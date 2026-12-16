import { useState, useMemo } from 'react'
import {
  ArrowLeft,
  Search,
  Wine,
  Sparkles,
  Beer,
  GlassWater,
  UtensilsCrossed,
  Ticket,
} from 'lucide-react'
import { FULL_MENU_CATEGORIES } from '../data/loungeData'
import Footer from './Footer'

const CATEGORY_ICONS = {
  'drinks-com-alcool': Wine,
  'drinks-sem-alcool': Sparkles,
  cervejas: Beer,
  bebidas: GlassWater,
  petiscos: UtensilsCrossed,
}

function MenuItemCard({ item }) {
  return (
    <article className="glass-card rounded-2xl overflow-hidden flex flex-row sm:flex-col group">
      {/* Image: thumbnail on mobile, full width on larger screens */}
      <div className="relative shrink-0 w-28 h-28 sm:w-full sm:h-auto sm:aspect-[16/10] overflow-hidden bg-[#0A0A0D]">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1A0A14] via-[#0C0C11] to-[#14101A]">
            <img
              src="/images/logo-priv.png"
              alt=""
              aria-hidden="true"
              className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover opacity-45"
            />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
      </div>

      <div className="flex-1 min-w-0 p-3 sm:p-5 flex flex-col justify-between gap-2">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="text-sm sm:text-lg font-semibold text-white group-hover:text-[#FF66B2] transition-colors leading-snug">
              {item.name}
            </h3>
            <span className="shrink-0 font-semibold text-xs sm:text-base text-[#E5C27A] bg-[#E5C27A]/10 border border-[#E5C27A]/25 px-2 py-0.5 rounded-lg">
              {item.price}
            </span>
          </div>
          <p className="text-[11px] sm:text-sm text-zinc-400 leading-relaxed line-clamp-3 sm:line-clamp-none">
            {item.description}
          </p>
        </div>

        {item.tag && (
          <div>
            <span className="inline-block px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider bg-[#FF1E8E]/12 border border-[#FF1E8E]/35 text-[#FF66B2]">
              {item.tag}
            </span>
          </div>
        )}
      </div>
    </article>
  )
}

export default function CardapioPage({
  onBackHome,
  onOpenModal,
  categories = FULL_MENU_CATEGORIES,
  contact,
}) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [query, setQuery] = useState('')

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase()
    return categories
      .filter((cat) => selectedCategory === 'all' || cat.id === selectedCategory)
      .map((cat) => ({
        ...cat,
        items: q
          ? cat.items.filter(
              (item) =>
                item.name.toLowerCase().includes(q) ||
                item.description.toLowerCase().includes(q) ||
                (item.tag && item.tag.toLowerCase().includes(q)),
            )
          : cat.items,
      }))
      .filter((cat) => cat.items.length > 0)
  }, [selectedCategory, query, categories])

  const pillClass = (active) =>
    `cursor-pointer shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
      active
        ? 'bg-[#FF1E8E] text-white shadow-[0_0_20px_rgba(255,30,142,0.45)]'
        : 'bg-[#0F0F13] text-zinc-300 border border-white/10 hover:border-[#FF1E8E]/50'
    }`

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col">
      {/* Floating Header */}
      <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
        <div className="pointer-events-auto max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 rounded-full bg-[#09090D]/90 backdrop-blur-2xl border border-[#FF1E8E]/30 shadow-[0_14px_40px_rgba(0,0,0,0.85),0_0_24px_rgba(255,30,142,0.14)] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="cursor-pointer inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-zinc-200 hover:text-[#FF66B2] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar</span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            className="cursor-pointer flex items-center gap-2 focus:outline-none"
          >
            <img
              src="/images/logo-priv.png"
              alt="Logo PRIV"
              className="w-8 h-8 rounded-full object-cover ring-1 ring-[#FF1E8E]/55"
            />
            <div className="flex flex-col leading-none text-left">
              <span className="font-display text-lg tracking-wider text-white neon-text">PRIV</span>
              <span className="font-lounge text-[8px] text-[#FF66B2] tracking-[0.3em] uppercase">
                CARDÁPIO
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal({ mode: 'camarote', title: 'Reservar Camarote VIP' })}
            className="neon-button cursor-pointer inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold text-white"
          >
            <Ticket className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Garantir Ingresso</span>
            <span className="sm:hidden">VIP</span>
          </button>
        </div>
      </header>

      <main className="flex-1 pt-24 sm:pt-28 pb-16 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[320px] sm:w-[520px] h-[260px] rounded-full bg-[#FF1E8E]/10 blur-[110px]"
        />

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Title */}
          <div className="text-center max-w-2xl mx-auto px-4 sm:px-8 mb-6 sm:mb-8">
            <h1 className="font-display text-4xl sm:text-6xl text-white tracking-wider uppercase">
              Cardápio <span className="text-[#FF1E8E] neon-text">Completo</span>
            </h1>
          </div>

          {/* Search */}
          <div className="max-w-xl mx-auto px-4 sm:px-8 mb-4">
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar drink, cerveja ou petisco"
                className="w-full pl-11 pr-4 py-3 rounded-full bg-[#0F0F13] border border-white/12 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#FF1E8E]"
              />
            </div>
          </div>

          {/* Sticky category pills (scrollable on mobile) */}
          <div className="sticky top-[4.75rem] sm:top-[5.5rem] z-30 py-2.5 bg-[#050505]/85 backdrop-blur-md mb-6">
            <div
              className="flex items-center gap-2 overflow-x-auto px-4 sm:px-8 sm:justify-center"
              style={{ scrollbarWidth: 'none' }}
            >
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={pillClass(selectedCategory === 'all')}
              >
                Todos
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={pillClass(selectedCategory === cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sections */}
          <div className="px-4 sm:px-8">
            {filteredCategories.length === 0 ? (
              <div className="glass-card rounded-3xl p-8 text-center max-w-md mx-auto">
                <p className="text-zinc-300 text-sm">Nenhum item encontrado para sua busca</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    setSelectedCategory('all')
                  }}
                  className="neon-outline-button cursor-pointer mt-4 px-5 py-2.5 rounded-full text-xs font-semibold text-white"
                >
                  Limpar filtros
                </button>
              </div>
            ) : (
              <div className="space-y-10 sm:space-y-14">
                {filteredCategories.map((category) => {
                  const Icon = CATEGORY_ICONS[category.id] || Wine
                  return (
                    <section key={category.id} aria-labelledby={`cat-${category.id}`}>
                      <div className="flex items-center gap-3 mb-4 pb-3 border-b border-white/10">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#FF1E8E]/15 border border-[#FF1E8E]/35 flex items-center justify-center text-[#FF66B2] shrink-0">
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <div className="min-w-0">
                          <h2
                            id={`cat-${category.id}`}
                            className="font-display text-xl sm:text-3xl tracking-wider uppercase text-white"
                          >
                            {category.label}
                          </h2>
                          <p className="text-[11px] sm:text-sm text-zinc-400 truncate sm:whitespace-normal">
                            {category.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
                        {category.items.map((item) => (
                          <MenuItemCard key={item.id} item={item} />
                        ))}
                      </div>
                    </section>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer contact={contact} />
    </div>
  )
}
