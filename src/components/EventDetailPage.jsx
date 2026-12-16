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
  const getItemQty = (id) => {
    const found = cartItems.find((i) => i.id === id)
    return found ? found.qty : 0
  }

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
            {/* Poster Image */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-[#FF1E8E]/35 shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(255,30,142,0.18)]">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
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

            {/* Event Info + Timetable */}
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

              {/* Meta Pills */}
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

              {/* Lineup Timetable */}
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
                      <span className="text-xs font-semibold text-[#FF66B2] shrink-0">
                        {slot.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Ingressos e Lotes */}
          <section aria-labelledby="lotes-title" className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FF1E8E]/15 border border-[#FF1E8E]/35 flex items-center justify-center text-[#FF66B2]">
                <Ticket className="w-5 h-5" />
              </div>
              <div>
                <h2
                  id="lotes-title"
                  className="font-display text-3xl sm:text-4xl tracking-wider uppercase text-white"
                >
                  Ingressos e <span className="text-[#FF1E8E] neon-text">Lotes</span>
                </h2>
                <p className="text-xs sm:text-sm text-zinc-400">
                  Selecione seus ingressos e adicione ao carrinho
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {event.ticketLots.map((lot) => {
                const qty = getItemQty(lot.id)
                return (
                  <div
                    key={lot.id}
                    className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#FF1E8E]/18 border border-[#FF1E8E]/40 text-[#FF66B2]">
                          {lot.lotLabel}
                        </span>
                        <span className="text-[11px] text-[#E5C27A] font-medium">
                          {lot.status}
                        </span>
                      </div>

                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-xl font-semibold text-white">{lot.name}</h3>
                        <span className="text-2xl font-bold text-[#E5C27A]">
                          {lot.priceDisplay}
                        </span>
                      </div>

                      <ul className="space-y-2 pt-2">
                        {lot.perks.map((perk) => (
                          <li key={perk} className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300">
                            <Check className="w-3.5 h-3.5 text-[#FF66B2] shrink-0" />
                            {perk}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {qty > 0 ? (
                      <div className="flex items-center justify-between gap-3 pt-2">
                        <div className="inline-flex items-center gap-2 rounded-full bg-[#09090D] border border-[#FF1E8E]/50 px-2.5 py-1.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(lot.id, qty - 1)}
                            aria-label="Diminuir quantidade"
                            className="cursor-pointer w-7 h-7 rounded-full flex items-center justify-center text-white hover:bg-white/10"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-sm font-bold text-white min-w-[24px] text-center">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(lot.id, qty + 1)}
                            aria-label="Aumentar quantidade"
                            className="cursor-pointer w-7 h-7 rounded-full flex items-center justify-center text-white hover:bg-white/10"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={onOpenCart}
                          className="neon-button cursor-pointer flex-1 py-2.5 px-4 rounded-full text-xs font-semibold text-white"
                        >
                          Ver Carrinho
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onAddToCart({
                            id: lot.id,
                            name: lot.name,
                            lotLabel: lot.lotLabel,
                            priceValue: lot.priceValue,
                            eventTitle: event.title,
                            eventDay: event.dayLabel,
                          })
                        }
                        className="neon-button cursor-pointer w-full py-3 rounded-full text-sm font-semibold text-white flex items-center justify-center gap-2"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        Adicionar ao Carrinho
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          </section>

          {/* Camarotes Exclusivos para este Show */}
          <section aria-labelledby="camarotes-show-title" className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#E5C27A]/12 border border-[#E5C27A]/35 flex items-center justify-center text-[#E5C27A]">
                <Crown className="w-5 h-5" />
              </div>
              <div>
                <h2
                  id="camarotes-show-title"
                  className="font-display text-3xl sm:text-4xl tracking-wider uppercase text-white"
                >
                  Camarotes <span className="text-[#E5C27A]">Exclusivos</span>
                </h2>
                <p className="text-xs sm:text-sm text-zinc-400">
                  Reserve seu camarote privativo com consumação inclusa para esta noite
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {event.camarotes.map((cam) => {
                const qty = getItemQty(cam.id)
                return (
                  <div
                    key={cam.id}
                    className="ticket-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E5C27A]/15 border border-[#E5C27A]/40 text-[#E5C27A]">
                          {cam.capacity}
                        </span>
                        <span className="text-xs text-[#FF66B2] font-semibold">
                          {cam.consumacao}
                        </span>
                      </div>

                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-2xl sm:text-3xl tracking-wider uppercase text-white">
                          {cam.name}
                        </h3>
                        <span className="text-2xl sm:text-3xl font-bold text-[#E5C27A] shrink-0">
                          {cam.priceDisplay}
                        </span>
                      </div>

                      <ul className="space-y-2.5">
                        {cam.perks.map((perk) => (
                          <li key={perk} className="flex items-center gap-2.5 text-sm text-zinc-200">
                            <Check className="w-4 h-4 text-[#FF66B2] shrink-0" />
                            {perk}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {qty > 0 ? (
                      <div className="flex items-center justify-between gap-3">
                        <div className="inline-flex items-center gap-2 rounded-full bg-[#09090D] border border-[#FF1E8E]/50 px-3 py-1.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(cam.id, qty - 1)}
                            aria-label="Diminuir quantidade"
                            className="cursor-pointer w-7 h-7 rounded-full flex items-center justify-center text-white hover:bg-white/10"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-sm font-bold text-white min-w-[24px] text-center">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(cam.id, qty + 1)}
                            aria-label="Aumentar quantidade"
                            className="cursor-pointer w-7 h-7 rounded-full flex items-center justify-center text-white hover:bg-white/10"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={onOpenCart}
                          className="neon-button cursor-pointer flex-1 py-3 px-5 rounded-full text-sm font-semibold text-white"
                        >
                          Finalizar no Carrinho
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onAddToCart({
                            id: cam.id,
                            name: cam.name,
                            lotLabel: cam.capacity,
                            priceValue: cam.priceValue,
                            eventTitle: event.title,
                            eventDay: event.dayLabel,
                          })
                        }
                        className="neon-button cursor-pointer w-full py-3.5 rounded-full text-sm font-semibold text-white flex items-center justify-center gap-2"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        Adicionar Camarote ao Carrinho
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        </div>
      </main>

      <Footer contact={contact} />
    </div>
  )
}
