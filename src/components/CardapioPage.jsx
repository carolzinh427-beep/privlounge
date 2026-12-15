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

export default function CardapioPage({ onBackHome, onOpenModal }) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [query, setQuery] = useState('')

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase()
    return FULL_MENU_CATEGORIES.filter(
      (cat) => selectedCategory === 'all' || cat.id === selectedCategory,
    )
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
  }, [selectedCategory, query])

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col">
      {/* Floating Header */}
      <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
        <div className="pointer-events-auto max-w-6xl mx-auto px-4 sm:px-6 h-15 sm:h-16 rounded-full bg-[#09090D]/90 backdrop-blur-2xl border border-[#FF1E8E]/30 shadow-[0_14px_40px_rgba(0,0,0,0.85),0_0_24px_rgba(255,30,142,0.14)] flex items-center justify-between gap-3">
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
              <span className="font-display text-lg tracking-wider text-white neon-text">
                PRIV
              </span>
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

      {/* Main Content */}
      <main className="flex-1 pt-26 sm:pt-28 pb-20 px-4 sm:px-8 relative overflow-hidden">
        {/* Ambient pink glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[520px] h-[320px] rounded-full bg-[#FF1E8E]/10 blur-[150px]"
        />

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Page Title */}
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E5C27A] mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#FF66B2]" />
              Cardápio Digital Oficial
            </span>
            <h1 className="font-display text-4xl sm:text-6xl text-white tracking-wider uppercase">
              Cardápio <span className="text-[#FF1E8E] neon-text">Completo</span>
            </h1>
            <p className="text-zinc-400 mt-2 text-sm sm:text-base">
              Drinks com álcool, drinks sem álcool, cervejas, bebidas e petiscos selecionados do PRIV LOUNGE
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto mb-6">
            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar drink, cerveja, bebida ou petisco"
                className="w-full pl-11 pr-4 py-3.5 rounded-full bg-[#0F0F13] border border-white/12 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#FF1E8E] shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-10 justify-start sm:justify-center">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`cursor-pointer shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                selectedCategory === 'all'
                  ? 'bg-[#FF1E8E] text-white shadow-[0_0_20px_rgba(255,30,142,0.45)]'
                  : 'bg-[#0F0F13] text-zinc-300 border border-white/10 hover:border-[#FF1E8E]/50'
              }`}
            >
              Todos os Itens
            </button>

            {FULL_MENU_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`cursor-pointer shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                    active
                      ? 'bg-[#FF1E8E] text-white shadow-[0_0_20px_rgba(255,30,142,0.45)]'
                      : 'bg-[#0F0F13] text-zinc-300 border border-white/10 hover:border-[#FF1E8E]/50'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>

          {/* Menu Sections */}
          {filteredCategories.length === 0 ? (
            <div className="glass-card rounded-3xl p-10 text-center max-w-md mx-auto">
              <p className="text-zinc-300 text-sm">
                Nenhum item encontrado para sua busca
              </p>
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
            <div className="space-y-14">
              {filteredCategories.map((category) => {
                const Icon = CATEGORY_ICONS[category.id] || Wine
                return (
                  <section key={category.id} aria-labelledby={`cat-${category.id}`}>
                    <div className="flex items-center gap-3 mb-5 pb-3 border-b border-white/10">
                      <div className="w-10 h-10 rounded-xl bg-[#FF1E8E]/15 border border-[#FF1E8E]/35 flex items-center justify-center text-[#FF66B2] shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h2
                          id={`cat-${category.id}`}
                          className="font-display text-2xl sm:text-3xl tracking-wider uppercase text-white"
                        >
                          {category.label}
                        </h2>
                        <p className="text-xs sm:text-sm text-zinc-400">{category.subtitle}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                      {category.items.map((item) => (
                        <article
                          key={item.id}
                          className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group"
                        >
                          {item.image && (
                            <div className="relative aspect-[16/10] overflow-hidden bg-[#0A0A0D]">
                              <img
                                src={item.image}
                                alt={item.name}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F] via-transparent to-black/20" />
                            </div>
                          )}

                          <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                            <div>
                              <div className="flex items-start justify-between gap-3 mb-1.5">
                                <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-[#FF66B2] transition-colors leading-snug">
                                  {item.name}
                                </h3>
                                <span className="shrink-0 font-semibold text-sm sm:text-base text-[#E5C27A] bg-[#E5C27A]/10 border border-[#E5C27A]/25 px-2.5 py-0.5 rounded-lg">
                                  {item.price}
                                </span>
                              </div>
                              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                                {item.description}
                              </p>
                            </div>

                            {item.tag && (
                              <div className="pt-1">
                                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#FF1E8E]/12 border border-[#FF1E8E]/35 text-[#FF66B2]">
                                  {item.tag}
                                </span>
                              </div>
                            )}
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                )
              })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
