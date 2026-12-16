import { useState, useEffect } from 'react'
import { X, Ticket, Crown, CheckCircle2, MessageCircle } from 'lucide-react'
import { CONTACT_INFO, UPCOMING_EVENTS } from '../data/loungeData'

export default function ReservationModal({
  modalState,
  onClose,
  contact = CONTACT_INFO,
  events = UPCOMING_EVENTS,
}) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [guests, setGuests] = useState('2')
  const [eventChoice, setEventChoice] = useState(
    modalState?.eventName || `${events[0]?.dayLabel || ''} ${events[0]?.title || ''}`,
  )
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (modalState) {
      setSubmitted(false)
      setEventChoice(
        modalState.eventName || `${events[0]?.dayLabel || ''} ${events[0]?.title || ''}`,
      )
    }
  }, [modalState, events])

  useEffect(() => {
    if (!modalState) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [modalState, onClose])

  if (!modalState) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const whatsappMessage = encodeURIComponent(
    `Olá PRIV LOUNGE quero confirmar ${modalState.tierName || modalState.title} Evento ${eventChoice} Nome ${name || 'Convidado VIP'} Pessoas ${guests}`,
  )
  const whatsappDirectUrl = `https://wa.me/${contact.whatsappNumber}?text=${whatsappMessage}`

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl bg-[#0D0D11] border border-[#FF1E8E]/40 shadow-[0_0_60px_rgba(255,30,142,0.22)] p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela"
          className="cursor-pointer absolute top-4 right-4 p-2 rounded-full bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-9 h-9 rounded-xl bg-[#FF1E8E]/20 border border-[#FF1E8E]/45 flex items-center justify-center text-[#FF66B2]">
                {modalState.mode === 'vip' || modalState.mode === 'camarote' ? (
                  <Crown className="w-4 h-4 text-[#E5C27A]" />
                ) : (
                  <Ticket className="w-4 h-4" />
                )}
              </div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF66B2]">
                Concierge Priv Lounge
              </span>
            </div>

            <h3 id="modal-title" className="font-display text-2xl text-white tracking-wider uppercase mb-1">
              {modalState.title}
            </h3>
            {modalState.tierName && (
              <p className="text-xs text-[#E5C27A] font-medium mb-5">{modalState.tierName}</p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  Nome Completo
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome para a lista VIP"
                  className="w-full px-4 py-3 rounded-xl bg-[#15151B] border border-white/10 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#FF1E8E]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="27 99501 9111"
                    className="w-full px-4 py-3 rounded-xl bg-[#15151B] border border-white/10 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#FF1E8E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                    Pessoas
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#15151B] border border-white/10 text-sm text-white focus:outline-none focus:border-[#FF1E8E]"
                  >
                    {['1', '2', '4', '6', '8', '10'].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === '1' ? 'pessoa' : 'pessoas'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                  Noite ou Evento
                </label>
                <select
                  value={eventChoice}
                  onChange={(e) => setEventChoice(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#15151B] border border-white/10 text-sm text-white focus:outline-none focus:border-[#FF1E8E]"
                >
                  {events.map((ev) => {
                    const label = `${ev.dayLabel} ${ev.title}`
                    return (
                      <option key={ev.id} value={label}>
                        {label}
                      </option>
                    )
                  })}
                </select>
              </div>

              <button
                type="submit"
                className="neon-button cursor-pointer w-full py-3.5 rounded-full text-sm font-semibold text-white tracking-wide mt-2"
              >
                Confirmar Pré Reserva VIP
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-4 space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#FF1E8E]/20 border border-[#FF1E8E]/50 flex items-center justify-center text-[#FF66B2]">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="font-display text-2xl text-white tracking-wider uppercase">
              Pré Reserva Registrada
            </h3>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Obrigado <strong className="text-white">{name}</strong> recebemos sua solicitação para{' '}
              <span className="text-[#FF66B2]">{eventChoice}</span> para {guests}{' '}
              {guests === '1' ? 'pessoa' : 'pessoas'}
            </p>
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="neon-button inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full text-sm font-semibold text-white"
            >
              <MessageCircle className="w-4 h-4" />
              Finalizar no WhatsApp VIP
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
