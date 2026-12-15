import { useState } from 'react'
import { Crown, Check, Sparkles, Ticket, ShieldCheck, ShoppingBag } from 'lucide-react'
import { TICKET_TIERS } from '../data/loungeData'

export default function TicketsVip({ onAddToCart, onOpenCart }) {
  const [selectedTierId, setSelectedTierId] = useState(TICKET_TIERS[1].id)
  const selectedTier = TICKET_TIERS.find((t) => t.id === selectedTierId) || TICKET_TIERS[0]

  return (
    <section
      id="ingressos"
      className="relative py-20 sm:py-28 px-5 sm:px-8 overflow-hidden"
    >
      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[360px] rounded-full bg-[#FF1E8E]/10 blur-[150px]"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#E5C27A] mb-3">
            <Crown className="w-3.5 h-3.5" />
            Acesso Exclusivo
          </div>
          <h2 className="font-display text-4xl sm:text-5xl text-white tracking-wider uppercase">
            Ingressos e <span className="text-[#FF1E8E] neon-text">Camarotes</span>
          </h2>
          <p className="text-zinc-400 mt-3 text-sm sm:text-base">
            Evite filas garantindo seu ingresso antecipado ou reserve um camarote privativo com serviço de garrafa e concierge
          </p>
        </div>

        {/* Two-column Conversion Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Tier Selection */}
          <div className="lg:col-span-6 space-y-4">
            {TICKET_TIERS.map((tier) => {
              const isSelected = tier.id === selectedTierId
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedTierId(tier.id)}
                  className={`cursor-pointer w-full text-left rounded-2xl p-5 sm:p-6 transition-all duration-300 border ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#FF1E8E]/15 via-[#14141A] to-[#0F0F12] border-[#FF1E8E] shadow-[0_0_32px_rgba(255,30,142,0.22)]'
                      : 'bg-[#0F0F12]/70 border-white/10 hover:border-[#FF1E8E]/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span
                        className={`inline-block text-[10px] font-bold uppercase tracking-[0.2em] px-2.5 py-0.5 rounded-full mb-2 ${
                          isSelected
                            ? 'bg-[#FF1E8E]/25 text-[#FF66B2] border border-[#FF1E8E]/40'
                            : 'bg-white/5 text-[#E5C27A] border border-[#E5C27A]/25'
                        }`}
                      >
                        {tier.badge}
                      </span>
                      <h3 className="text-lg sm:text-xl font-semibold text-white">
                        {tier.name}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-0.5">{tier.unit}</p>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-xl sm:text-2xl font-bold text-[#E5C27A]">
                        {tier.price}
                      </div>
                      <span className="text-[11px] text-zinc-500">
                        {isSelected ? 'Selecionado' : 'Selecionar'}
                      </span>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right: Digital VIP Ticket Pass */}
          <div className="lg:col-span-6">
            <div className="ticket-card relative rounded-3xl p-6 sm:p-8 overflow-hidden">
              {/* Decorative Ticket Notches */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -left-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#050505] border-r border-[#FF1E8E]/35"
              />
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -right-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#050505] border-l border-[#FF1E8E]/35"
              />

              {/* Ticket Top Bar */}
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-dashed border-white/15">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FF1E8E]/20 border border-[#FF1E8E]/50 flex items-center justify-center text-[#FF66B2]">
                    <Ticket className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display text-xl tracking-wider text-white">PRIV</span>
                      <span className="font-lounge text-[10px] text-[#FF66B2]">LOUNGE</span>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                      Digital VIP Pass 2026
                    </span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5C27A]/12 border border-[#E5C27A]/40 text-[#E5C27A] text-[11px] font-semibold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3" />
                  Acesso VIP
                </span>
              </div>

              {/* Ticket Body */}
              <div className="py-6 space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#FF66B2] font-semibold">
                      {selectedTier.badge}
                    </p>
                    <h3 className="font-display text-3xl text-white tracking-wider uppercase mt-1">
                      {selectedTier.name}
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl font-bold text-[#E5C27A]">{selectedTier.price}</span>
                    <p className="text-xs text-zinc-400">{selectedTier.unit}</p>
                  </div>
                </div>

                {/* Perks */}
                <ul className="space-y-2.5">
                  {selectedTier.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-3 text-sm text-zinc-200">
                      <span className="w-5 h-5 rounded-full bg-[#FF1E8E]/20 border border-[#FF1E8E]/45 flex items-center justify-center text-[#FF66B2] shrink-0">
                        <Check className="w-3 h-3" />
                      </span>
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ticket Footer / Barcode + CTA */}
              <div className="pt-5 border-t border-dashed border-white/15 space-y-5">
                <div className="flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                  <span>PASS ID PRV 2026 VIP</span>
                  <span className="inline-flex items-center gap-1 text-emerald-400/90">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Confirmação Imediata
                  </span>
                </div>

                {/* Stylized barcode */}
                <div
                  aria-hidden="true"
                  className="h-8 w-full flex items-center justify-between gap-[2px] opacity-35"
                >
                  {Array.from({ length: 42 }).map((_, idx) => (
                    <span
                      key={idx}
                      className="h-full bg-gradient-to-b from-white via-[#FF66B2] to-white/40 rounded-full"
                      style={{
                        width: idx % 5 === 0 ? '4px' : idx % 3 === 0 ? '2.5px' : '1.5px',
                        opacity: idx % 4 === 0 ? 0.9 : 0.45,
                      }}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const numericPrice = Number(selectedTier.price.replace(/[^\d]/g, '')) || 90
                    onAddToCart({
                      id: `home-${selectedTier.id}`,
                      name: selectedTier.name,
                      lotLabel: selectedTier.badge,
                      priceValue: numericPrice,
                      eventTitle: 'PRIV LOUNGE',
                      eventDay: 'PRÓXIMA NOITE',
                    })
                    onOpenCart()
                  }}
                  className="neon-button cursor-pointer w-full py-4 px-6 rounded-full text-sm sm:text-base font-semibold text-white tracking-wide flex items-center justify-center gap-2.5"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    {selectedTier.id === 'pista-vip'
                      ? 'Adicionar Ingresso ao Carrinho'
                      : 'Adicionar Camarote ao Carrinho'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
