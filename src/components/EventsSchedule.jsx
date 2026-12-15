import { Calendar, Clock, Music2, Ticket, Crown } from 'lucide-react'
import { UPCOMING_EVENTS } from '../data/loungeData'

export default function EventsSchedule({ onOpenModal }) {
  return (
    <section
      id="agenda"
      className="relative py-20 sm:py-28 px-5 sm:px-8 border-t border-white/5 bg-[#08080B]/70"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-[460px] h-[460px] rounded-full bg-[#FF1E8E]/7 blur-[140px]"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#FF66B2] mb-3">
            <Calendar className="w-3.5 h-3.5 text-[#FF1E8E]" />
            Agenda Oficial
          </div>
          <h2 className="font-display text-4xl sm:text-5xl text-white tracking-wider uppercase">
            Line-up, <span className="text-[#FF1E8E] neon-text">DJs &amp; Shows</span>
          </h2>
          <p className="text-zinc-400 mt-2 max-w-xl text-sm sm:text-base">
            Curadoria sonora de alto nível todas as semanas. Garanta seu acesso antecipado ou coloque seu nome na Lista VIP.
          </p>
        </div>

        {/* Horizontal Event Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {UPCOMING_EVENTS.map((event) => {
            const isVip = event.ctaType === 'vip'
            return (
              <article
                key={event.id}
                className={`glass-card rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 relative overflow-hidden ${
                  event.featured ? 'border-[#FF1E8E]/40' : ''
                }`}
              >
                {event.featured && (
                  <div className="absolute top-0 right-0 px-3 py-1 rounded-bl-xl bg-[#FF1E8E]/20 border-l border-b border-[#FF1E8E]/40 text-[10px] font-bold uppercase tracking-widest text-[#FF66B2]">
                    Destaque da Semana
                  </div>
                )}

                <div className="space-y-2.5 flex-1">
                  {/* Date & Genre */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-[#FF1E8E]/15 border border-[#FF1E8E]/45 text-[#FF66B2]">
                      {event.dayLabel}
                    </span>
                    <span className="text-xs text-zinc-400 font-medium">{event.genre}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-2xl sm:text-[26px] tracking-wider text-white uppercase">
                    {event.title}
                  </h3>

                  {/* Lineup */}
                  <div className="flex items-start gap-2 text-sm text-zinc-300">
                    <Music2 className="w-4 h-4 text-[#FF66B2] shrink-0 mt-0.5" />
                    <span>{event.lineup}</span>
                  </div>

                  {/* Time & Price */}
                  <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#E5C27A]" />
                      {event.time}
                    </span>
                    <span className="text-[#E5C27A] font-medium">{event.priceFrom}</span>
                  </div>
                </div>

                {/* Action Button */}
                <div className="sm:shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal({
                        mode: isVip ? 'vip' : 'ticket',
                        title: `${event.ctaLabel} — ${event.title}`,
                        eventName: `${event.dayLabel} • ${event.title}`,
                      })
                    }
                    className={`cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold tracking-wide ${
                      isVip ? 'neon-outline-button text-white' : 'neon-button text-white'
                    }`}
                  >
                    {isVip ? (
                      <Crown className="w-4 h-4 text-[#E5C27A]" />
                    ) : (
                      <Ticket className="w-4 h-4" />
                    )}
                    {event.ctaLabel}
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
