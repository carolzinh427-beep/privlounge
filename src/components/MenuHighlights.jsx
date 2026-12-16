import { Wine, UtensilsCrossed, ArrowRight } from 'lucide-react'
import { TOP_DRINKS, TOP_PETISCOS, MENU_URL } from '../data/loungeData'

function MenuCard({ item }) {
  return (
    <article className="glass-card rounded-2xl overflow-hidden flex flex-col group">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#0A0A0D]">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F] via-transparent to-black/25" />
        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[9px] sm:text-[11px] font-semibold uppercase tracking-wider bg-[#050505]/80 backdrop-blur-md border border-[#FF1E8E]/40 text-[#FF66B2] max-w-[calc(100%-1.25rem)] truncate">
          {item.tag}
        </span>
      </div>

      <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between gap-2.5 sm:gap-4">
        <div>
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1.5 sm:gap-3 mb-1.5 sm:mb-2">
            <h4 className="text-sm sm:text-lg font-semibold text-white group-hover:text-[#FF66B2] transition-colors leading-snug">
              {item.name}
            </h4>
            <span className="self-start shrink-0 font-semibold text-xs sm:text-base text-[#E5C27A] bg-[#E5C27A]/10 border border-[#E5C27A]/25 px-2 py-0.5 rounded-lg">
              {item.price}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-3 sm:line-clamp-none">
            {item.description}
          </p>
        </div>
      </div>
    </article>
  )
}

export default function MenuHighlights({
  onOpenMenu,
  drinks = TOP_DRINKS,
  petiscos = TOP_PETISCOS,
}) {
  const handleMenuClick = (e) => {
    e.preventDefault()
    onOpenMenu()
  }

  return (
    <section id="destaques" className="relative py-18 sm:py-26 px-4 sm:px-8">
      {/* Subtle top shadow at start of section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/55 via-black/20 to-transparent"
      />

      {/* Decorative subtle glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 w-[420px] h-[420px] rounded-full bg-[#FF1E8E]/8 blur-[130px]"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <h2 className="font-display text-4xl sm:text-5xl text-white tracking-wider uppercase">
            Os Mais <span className="text-[#FF1E8E] neon-text">Pedidos</span>
          </h2>
          <p className="text-zinc-400 mt-2 max-w-xl text-sm sm:text-base">
            Coquetelaria autoral preparada na hora e petiscos contemporâneos pensados para acompanhar a noite
          </p>
        </div>

        {/* Row 1: 2 Drinks Mais Pedidos em linha no mobile e desktop */}
        <div className="mb-10 sm:mb-12">
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <div className="w-9 h-9 rounded-xl bg-[#FF1E8E]/15 border border-[#FF1E8E]/35 flex items-center justify-center text-[#FF66B2]">
              <Wine className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-xl font-semibold text-white">
                Drinks Mais Pedidos
              </h3>
              <p className="text-xs text-zinc-500">Alquimia exclusiva do nosso bar</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-6">
            {drinks.map((drink) => (
              <MenuCard key={drink.id} item={drink} />
            ))}
          </div>
        </div>

        {/* Row 2: 2 Petiscos em linha no mobile e desktop (Para Compartilhar com a Galera + Sucesso da Priv) */}
        <div className="mb-12 sm:mb-14">
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <div className="w-9 h-9 rounded-xl bg-[#E5C27A]/12 border border-[#E5C27A]/35 flex items-center justify-center text-[#E5C27A]">
              <UtensilsCrossed className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-xl font-semibold text-white">
                Petiscos em Destaque
              </h3>
              <p className="text-xs text-zinc-500">Para compartilhar com a galera e sucesso da Priv</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-6">
            {petiscos.map((food) => (
              <MenuCard key={food.id} item={food} />
            ))}
          </div>
        </div>

        {/* Big CTA Button to Internal Full Menu Page (/cardapio) */}
        <div className="text-center">
          <a
            href={MENU_URL}
            onClick={handleMenuClick}
            className="neon-button inline-flex items-center justify-center gap-3 px-8 sm:px-10 py-4 rounded-full text-sm sm:text-base font-semibold text-white tracking-wide w-full sm:w-auto"
          >
            <span>Conheça o Cardápio Completo</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  )
}
