import { useState } from 'react'
import { Wine, UtensilsCrossed, ExternalLink, Sparkles } from 'lucide-react'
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
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#050505]/75 backdrop-blur-md border border-[#FF1E8E]/40 text-[#FF66B2]">
          {item.tag}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-start justify-between gap-3 mb-2">
            <h4 className="text-lg font-semibold text-white group-hover:text-[#FF66B2] transition-colors leading-snug">
              {item.name}
            </h4>
            <span className="shrink-0 font-semibold text-base text-[#E5C27A] bg-[#E5C27A]/10 border border-[#E5C27A]/25 px-2.5 py-0.5 rounded-lg">
              {item.price}
            </span>
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed">{item.description}</p>
        </div>
      </div>
    </article>
  )
}

export default function MenuHighlights() {
  const [activeTab, setActiveTab] = useState('all')

  return (
    <section id="destaques" className="relative py-20 sm:py-28 px-5 sm:px-8">
      {/* Decorative subtle glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 w-[420px] h-[420px] rounded-full bg-[#FF1E8E]/8 blur-[130px]"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#FF66B2] mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#E5C27A]" />
              Prévia do Cardápio
            </div>
            <h2 className="font-display text-4xl sm:text-5xl text-white tracking-wider uppercase">
              Os Mais <span className="text-[#FF1E8E] neon-text">Pedidos</span>
            </h2>
            <p className="text-zinc-400 mt-2 max-w-xl text-sm sm:text-base">
              Coquetelaria autoral preparada na hora e petiscos contemporâneos pensados para acompanhar a noite.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filtrar prévia do cardápio"
            className="inline-flex p-1 rounded-full bg-[#0F0F12] border border-white/10 self-start md:self-auto"
          >
            {[
              { id: 'all', label: 'Todos (6)' },
              { id: 'drinks', label: 'Top 3 Drinks' },
              { id: 'petiscos', label: 'Top 3 Petiscos' },
            ].map((tab) => {
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`cursor-pointer px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                    active
                      ? 'bg-[#FF1E8E] text-white shadow-[0_0_20px_rgba(255,30,142,0.45)]'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Drinks Block */}
        {(activeTab === 'all' || activeTab === 'drinks') && (
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-xl bg-[#FF1E8E]/15 border border-[#FF1E8E]/35 flex items-center justify-center text-[#FF66B2]">
                <Wine className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-white">
                  Top 3 Drinks Autorais
                </h3>
                <p className="text-xs text-zinc-500">Alquimia exclusiva do nosso bar</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TOP_DRINKS.map((drink) => (
                <MenuCard key={drink.id} item={drink} />
              ))}
            </div>
          </div>
        )}

        {/* Petiscos Block */}
        {(activeTab === 'all' || activeTab === 'petiscos') && (
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-xl bg-[#E5C27A]/12 border border-[#E5C27A]/35 flex items-center justify-center text-[#E5C27A]">
                <UtensilsCrossed className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-white">
                  Top 3 Petiscos da Casa
                </h3>
                <p className="text-xs text-zinc-500">Gastronomia de lounge para compartilhar</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TOP_PETISCOS.map((food) => (
                <MenuCard key={food.id} item={food} />
              ))}
            </div>
          </div>
        )}

        {/* Big CTA Button to Full Digital Menu */}
        <div className="text-center">
          <a
            href={MENU_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="neon-button inline-flex items-center justify-center gap-3 px-8 sm:px-10 py-4 rounded-full text-sm sm:text-base font-semibold text-white tracking-wide w-full sm:w-auto"
          >
            <span>Acessar Cardápio Completo (Drinks &amp; Petiscos)</span>
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  )
}
