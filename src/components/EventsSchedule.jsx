import { useRef } from 'react'
import { Calendar, Clock, Ticket, ChevronLeft, ChevronRight } from 'lucide-react'
import { UPCOMING_EVENTS } from '../data/loungeData'

export default function EventsSchedule({ onSelectEvent }) {
  const rowRef = useRef(null)

  const scrollRow = (dir) => {
    if (!rowRef.current) return
    rowRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' })
  }

  return (
    <section
      id="agenda"
      className="relative py-18 sm:py-26 px-4 sm:px-8 bg-[#08080B]/70"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-[460px] h-[460px] rounded-full bg-[#FF1E8E]/7 blur-[140px]"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Compact Header + Desktop Horizontal Scroll Controls */}
        <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#FF66B2] mb-2">
              <Calendar className="w-3.5 h-3.5 text-[#FF1E8E]" />
              Próximos Shows
            </div>
            <h2 className="font-display text-4xl sm:text-5xl text-white tracking-wider uppercase">
              Lineup <span className="text-[#FF1E8E] neon-text">DJs e Shows</span>
            </h2>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollRow(-1)}
              aria-label="Rolar lineup para a esquerda"
              className="cursor-pointer w-10 h-10 rounded-full bg-[#0F0F14] border border-white/12 flex items-center justify-center text-zinc-300 hover:border-[#FF1E8E] hover:text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollRow(1)}
              aria-label="Rolar lineup para a direita"
              className="cursor-pointer w-10 h-10 rounded-full bg-[#0F0F14] border border-white/12 flex items-center justify-center text-zinc-300 hover:border-[#FF1E8E] hover:text-white transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Single Horizontal Row of Upcoming DJs & Shows with Images */}
        <div
          ref={rowRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory pb-3 -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: 'none' }}
        >
          {UPCOMING_EVENTS.map((event) => (
            <article
              key={event.id}
              onClick={() => onSelectEvent(event.slug)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onSelectEvent(event.slug)
                }
              }}
              className="glass-card cursor-pointer snap-start shrink-0 w-[265px] sm:w-[295px] rounded-2xl overflow-hidden flex flex-col group focus:outline-none focus:ring-2 focus:ring-[#FF1E8E]"
            >
              {/* Event Image */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#0A0A0D]">
                <img
                  src={event.image}
                  alt={event.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090D] via-[#09090D]/30 to-transparent" />

                {/* Date & Time Badges */}
                <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#FF1E8E] text-white shadow-[0_0_16px_rgba(255,30,142,0.55)]">
                    {event.dayLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#050505]/80 backdrop-blur-md border border-white/15 text-[#E5C27A]">
                    <Clock className="w-3 h-3" />
                    {event.time}
                  </span>
                </div>

                {/* Bottom Title + DJs + CTA */}
                <div className="absolute bottom-0 inset-x-0 p-4 space-y-2.5">
                  <div>
                    <h3 className="font-display text-2xl tracking-wider uppercase text-white group-hover:text-[#FF66B2] transition-colors leading-tight">
                      {event.title}
                    </h3>
                    <p className="text-xs text-zinc-200 mt-1 line-clamp-1">
                      {event.djHeadline}
                    </p>
                  </div>

                  <span className="neon-button w-full py-2.5 px-4 rounded-full text-xs font-semibold text-white tracking-wide inline-flex items-center justify-center gap-2">
                    <Ticket className="w-3.5 h-3.5" />
                    Comprar Ingresso
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
