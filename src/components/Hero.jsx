import { Ticket, ExternalLink, Sparkles, ChevronDown } from 'lucide-react'
import { MENU_URL } from '../data/loungeData'

export default function Hero({ onOpenModal }) {
  return (
    <section
      id="topo"
      className="relative bg-[#050505] overflow-hidden pt-18"
    >
      {/* Subtle ambient pink glow behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[540px] h-[540px] rounded-full bg-[#FF1E8E]/12 blur-[140px] animate-glow-pulse"
      />

      {/* Accessible H1 for SEO/semantics */}
      <h1 className="sr-only">PRIV LOUNGE — Exclusividade, drinks autorais e a melhor vibe da noite</h1>

      {/* ==================== DESKTOP HERO ==================== */}
      <div className="hidden md:block relative max-w-[1440px] mx-auto">
        <div className="relative min-h-[calc(100vh-4.5rem)] max-h-[860px] flex items-end">
          {/* Desktop Horizontal Artwork: PRIV LOUNGE neon on left + 3D Panther mascot on right */}
          <div className="absolute inset-0 flex items-center justify-center bg-[#050505]">
            <img
              src="/images/hero-desktop.jpg"
              alt="PRIV LOUNGE — Mascote Pantera Rosa 3D com jaqueta de couro e óculos escuros"
              className="w-full h-full object-cover object-center select-none"
            />
            {/* Seamless edge vignettes into #050505 */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/25 to-[#050505]/50" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/70 via-transparent to-[#050505]/30" />
          </div>

          {/* Left-aligned content anchored cleanly below the neon PRIV LOUNGE sign */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-8 pb-14 lg:pb-18 pt-24">
            <div className="max-w-lg">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F0F12]/80 border border-[#E5C27A]/35 backdrop-blur-md mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#E5C27A]" />
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E5C27A]">
                  VIP Nightlife • Jardins, SP
                </span>
              </div>

              <p className="text-lg lg:text-xl text-zinc-200 font-normal leading-relaxed mb-7 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
                Exclusividade, drinks autorais e a melhor vibe da noite.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenModal({ mode: 'ticket', title: 'Comprar Ingressos Antecipados' })}
                  className="neon-button cursor-pointer inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-white tracking-wide"
                >
                  <Ticket className="w-4 h-4" />
                  Comprar Ingressos
                </button>

                <a
                  href={MENU_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neon-outline-button inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-white tracking-wide"
                >
                  Ver Cardápio Completo
                  <ExternalLink className="w-4 h-4 text-[#FF66B2]" />
                </a>
              </div>
            </div>
          </div>

          {/* Scroll cue */}
          <a
            href="#destaques"
            aria-label="Rolar para os destaques"
            className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 text-zinc-400 hover:text-[#FF66B2] transition-colors animate-bounce"
          >
            <ChevronDown className="w-6 h-6" />
          </a>
        </div>
      </div>

      {/* ==================== MOBILE HERO ==================== */}
      <div className="md:hidden relative flex flex-col items-center">
        {/* Vertical Artwork: PRIV LOUNGE neon at top + 3D Panther mascot below */}
        <div className="relative w-full max-w-[440px] mx-auto">
          <img
            src="/images/hero-mobile.jpg"
            alt="PRIV LOUNGE — Mascote Pantera Rosa 3D"
            className="w-full h-auto object-cover select-none"
          />
          {/* Smooth fade into black at bottom */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent" />
        </div>

        {/* Centered Mobile Tagline & Action Buttons */}
        <div className="relative z-10 -mt-10 w-full px-5 pb-12 text-center max-w-md mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0F0F12]/90 border border-[#E5C27A]/35 mb-3">
            <Sparkles className="w-3 h-3 text-[#E5C27A]" />
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#E5C27A]">
              VIP Nightlife Experience
            </span>
          </div>

          <p className="text-base text-zinc-200 leading-relaxed mb-6">
            Exclusividade, drinks autorais e a melhor vibe da noite.
          </p>

          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => onOpenModal({ mode: 'ticket', title: 'Comprar Ingressos Antecipados' })}
              className="neon-button cursor-pointer w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white tracking-wide"
            >
              <Ticket className="w-4 h-4" />
              Comprar Ingressos
            </button>

            <a
              href={MENU_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="neon-outline-button w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white tracking-wide"
            >
              Ver Cardápio Completo
              <ExternalLink className="w-4 h-4 text-[#FF66B2]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
