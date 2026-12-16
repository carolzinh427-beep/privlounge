import { useState, useMemo } from 'react'
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Music2,
  Ticket,
  Crown,
  Check,
  ShoppingBag,
  Plus,
  Minus,
  Sparkles,
  ShieldCheck,
} from 'lucide-react'
import { CONTACT_INFO } from '../data/loungeData'
import Footer from './Footer'

export default function EventDetailPage({
  event,
  contact = CONTACT_INFO,
  onBackHome,
  cartItems,
  cartCount,
  onAddToCart,
  onUpdateQty,
  onOpenCart,
}) {
  const options = useMemo(
    () => [
      ...event.ticketLots.map((lot) => ({
        id: lot.id,
        type: 'lote',
        name: lot.name,
        badge: lot.lotLabel,
        sub: lot.status,
        priceValue: lot.priceValue,
        priceDisplay: lot.priceDisplay,
        perks: lot.perks,
      })),
      ...event.camarotes.map((cam) => ({
        id: cam.id,
        type: 'camarote',
        name: cam.name,
        badge: cam.capacity,
        sub: cam.consumacao,
        priceValue: cam.priceValue,
        priceDisplay: cam.priceDisplay,
        perks: cam.perks,
      })),
    ],
    [event],
  )

  const [selectedId, setSelectedId] = useState(options[0]?.id)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const selected = options.find((o) => o.id === selectedId) || options[0]
  const total = selected ? selected.priceValue * qty : 0

  const selectOption = (id) => {
    setSelectedId(id)
    setQty(1)
    setAdded(false)
  }

  const handleAddToCart = () => {
    if (!selected) return
    const existing = cartItems.find((i) => i.id === selected.id)
    if (existing) {
      onUpdateQty(selected.id, existing.qty + qty)
    } else {
      onAddToCart({
        id: selected.id,
        name: selected.name,
        lotLabel: selected.badge,
        priceValue: selected.priceValue,
        eventTitle: event.title,
        eventDay: event.dayLabel,
      })
      if (qty > 1) onUpdateQty(selected.id, qty)
    }
    setAdded(true)
    onOpenCart()
  }

  const renderOption = (opt) => {
    const isSelected = opt.id === selectedId
    return (
      <button
        key={opt.id}
        type="button"
        onClick={() => selectOption(opt.id)}
        className={`cursor-pointer w-full text-left rounded-2xl p-4 sm:p-5 transition-all duration-300 border ${
          isSelected
            ? 'bg-gradient-to-r from-[#FF1E8E]/15 via-[#14141A] to-[#0F0F12] border-[#FF1E8E] shadow-[0_0_32px_rgba(255,30,142,0.22)]'
            : 'bg-[#0F0F12]/70 border-white/10 hover:border-[#FF1E8E]/40'
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <span
              className={`inline-block text-[10px] font-bold uppercase tracking-[0.18em] px-2.5 py-0.5 rounded-full mb-2 ${
                isSelected
                  ? 'bg-[#FF1E8E]/25 text-[#FF66B2] border border-[#FF1E8E]/40'
                  : 'bg-white/5 text-[#E5C27A] border border-[#E5C27A]/25'
              }`}
            >
              {opt.badge}
            </span>
            <h3 className="text-base sm:text-lg font-semibold text-white">{opt.name}</h3>
            <p className="text-xs text-zinc-400 mt-0.5">{opt.sub}</p>
          </div>

          <div className="text-right shrink-0">
            <div className="text-lg sm:text-2xl font-bold text-[#E5C27A]">{opt.priceDisplay}</div>
            <span className="text-[11px] text-zinc-500">
              {isSelected ? 'Selecionado' : 'Selecionar'}
            </span>
          </div>
        </div>
      </button>
    )
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col overflow-x-clip">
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
              <span className="font-display text-lg tracking-wider text-white neon-text">PRIV</span>
              <span className="font-lounge text-[8px] text-[#FF66B2] tracking-[0.3em] uppercase">
                INGRESSOS
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="neon-button cursor-pointer relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-white"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Carrinho</span>
            {cartCount > 0 && (
              <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-black/50 text-[11px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="flex-1 pt-24 sm:pt-28 pb-20 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto space-y-14">
          {/* Top Event Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-[#FF1E8E]/35 shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(255,30,142,0.18)]">
                <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FF1E8E] text-white">
                    {event.dayLabel}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#050505]/80 backdrop-blur-md border border-white/15 text-[#E5C27A]">
                    Abertura {event.time}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#FF66B2] mb-2">
                  {event.genre}
                </span>
                <h1 className="font-display text-4xl sm:text-6xl tracking-wider uppercase text-white neon-text">
                  {event.title}
                </h1>
                <p className="text-sm sm:text-base text-zinc-300 mt-3 leading-relaxed max-w-2xl">
                  {event.about}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 text-xs sm:text-sm text-zinc-200">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F0F14] border border-white/10">
                  <Calendar className="w-4 h-4 text-[#FF66B2]" />
                  {event.dayLabel}
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F0F14] border border-white/10">
                  <Clock className="w-4 h-4 text-[#E5C27A]" />
                  {event.time}
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F0F14] border border-white/10">
                  <MapPin className="w-4 h-4 text-[#FF66B2]" />
                  {contact.city}
                </span>
              </div>

              <div className="glass-card rounded-2xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C27A]">
                  <Music2 className="w-4 h-4 text-[#FF66B2]" />
                  Lineup e Horários
                </div>
                <ul className="divide-y divide-white/8">
                  {event.schedule.map((slot) => (
                    <li
                      key={`${slot.time}-${slot.act}`}
                      className="py-2.5 flex items-center justify-between gap-4 text-sm"
                    >
                      <span className="font-semibold text-white">{slot.act}</span>
                      <span className="text-xs font-semibold text-[#FF66B2] shrink-0">{slot.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* ==================== ESCOLHA DO ACESSO + DIGITAL VIP PASS ==================== */}
          <section aria-labelledby="acesso-title" className="space-y-6">
            <h2
              id="acesso-title"
              className="font-display text-3xl sm:text-4xl tracking-wider uppercase text-white"
            >
              Escolha seu <span className="text-[#FF1E8E] neon-text">Acesso</span>
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Options list */}
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#FF66B2]">
                    <Ticket className="w-4 h-4" />
                    Ingressos e Lotes
                  </div>
                  {options.filter((o) => o.type === 'lote').map(renderOption)}
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C27A]">
                    <Crown className="w-4 h-4" />
                    Camarotes
                  </div>
                  {options.filter((o) => o.type === 'camarote').map(renderOption)}
                </div>
              </div>

              {/* Right: Digital VIP Pass (after selection on mobile) */}
              {selected && (
                <div className="lg:col-span-6 lg:sticky lg:top-28">
                  <div className="ticket-card relative rounded-3xl p-6 sm:p-8 overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="hidden sm:block absolute -left-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#050505] border-r border-[#FF1E8E]/35"
                    />
                    <div
                      aria-hidden="true"
                      className="hidden sm:block absolute -right-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#050505] border-l border-[#FF1E8E]/35"
                    />

                    {/* Pass Top Bar */}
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

                    {/* Pass Body */}
                    <div className="py-6 space-y-5">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                        {event.dayLabel} {event.time} {event.title}
                      </p>

                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.2em] text-[#FF66B2] font-semibold">
                            {selected.badge}
                          </p>
                          <h3 className="font-display text-3xl text-white tracking-wider uppercase mt-1">
                            {selected.name}
                          </h3>
                        </div>
                        <div className="text-right">
                          <span className="text-3xl font-bold text-[#E5C27A]">{selected.priceDisplay}</span>
                          <p className="text-xs text-zinc-400">{selected.sub}</p>
                        </div>
                      </div>

                      <ul className="space-y-2.5">
                        {selected.perks.map((perk) => (
                          <li key={perk} className="flex items-center gap-3 text-sm text-zinc-200">
                            <span className="w-5 h-5 rounded-full bg-[#FF1E8E]/20 border border-[#FF1E8E]/45 flex items-center justify-center text-[#FF66B2] shrink-0">
                              <Check className="w-3 h-3" />
                            </span>
                            {perk}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Quantity + Total */}
                    <div className="py-5 border-t border-dashed border-white/15 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-2">
                          Quantidade
                        </p>
                        <div className="inline-flex items-center gap-2 rounded-full bg-[#09090D] border border-[#FF1E8E]/50 px-2.5 py-1.5">
                          <button
                            type="button"
                            onClick={() => setQty((q) => Math.max(1, q - 1))}
                            aria-label="Diminuir quantidade"
                            className="cursor-pointer w-7 h-7 rounded-full flex items-center justify-center text-white hover:bg-white/10"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-sm font-bold text-white min-w-[24px] text-center">{qty}</span>
                          <button
                            type="button"
                            onClick={() => setQty((q) => Math.min(20, q + 1))}
                            aria-label="Aumentar quantidade"
                            className="cursor-pointer w-7 h-7 rounded-full flex items-center justify-center text-white hover:bg-white/10"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-1">Total</p>
                        <span className="text-2xl sm:text-3xl font-bold text-[#E5C27A]">R$ {total}</span>
                      </div>
                    </div>

                    {/* Pass Footer */}
                    <div className="pt-5 border-t border-dashed border-white/15 space-y-5">
                      <div className="flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                        <span>PASS ID PRV 2026 VIP</span>
                        <span className="inline-flex items-center gap-1 text-emerald-400/90">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          Confirmação Imediata
                        </span>
                      </div>

                      <div aria-hidden="true" className="h-8 w-full flex items-center justify-between gap-[2px] opacity-35">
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
                        onClick={handleAddToCart}
                        className="neon-button cursor-pointer w-full py-4 px-6 rounded-full text-sm sm:text-base font-semibold text-white tracking-wide flex items-center justify-center gap-2.5"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        {added
                          ? 'Adicionado ao Carrinho'
                          : selected.type === 'camarote'
                            ? 'Reservar Camarote Privativo'
                            : 'Garantir Ingresso Agora'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      <Footer contact={contact} />
    </div>
  )
}
