import { Ticket, ExternalLink, MapPin } from 'lucide-react'
import { MENU_URL, CONTACT_INFO } from '../data/loungeData'

export default function Hero({ onOpenModal }) {
  return (
    <section
      id="topo"
      className="relative bg-[#050505] overflow-hidden pt-18"
    >
      {/* ==================== DESKTOP HERO (VIDEO + EXACT TYPOGRAPHY POSITION) ==================== */}
      <div className="hidden md:block relative w-full h-[calc(100vh-4.5rem)] max-h-[820px] min-h-[520px] bg-[#000000] overflow-hidden">
        {/* 1080p Panther Video — object-contain so head/ears are NEVER cut off, plays once and stops */}
        <video
          src="/videos/hero-desktop.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          aria-label="Animação da Mascote Pantera Rosa 3D do PRIV LOUNGE olhando para o lado"
          className="animate-hero-fade pointer-events-none absolute right-0 bottom-0 h-full w-auto max-w-full object-contain object-right-bottom select-none"
        />

        {/* Seamless bottom & top fades into #050505 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050505] via-[#050505]/35 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#050505]/60 to-transparent"
        />

        {/* Exact Left-Side PRIV LOUNGE Block matching reference placement & fonts */}
        <div className="relative z-10 h-full w-full flex items-center">
          <div className="w-[45%] pl-[3.5%] pr-[1.5%] flex flex-col items-center text-center -mt-[2%]">
            <h1 className="animate-hero-fade select-none flex flex-col items-center">
              <span
                className="block font-display leading-[0.86] tracking-[0.015em] neon-hero-title uppercase"
                style={{ fontSize: 'clamp(112px, 14.5vw, 224px)' }}
              >
                PRIV
              </span>
              <span
                className="block font-lounge-slab font-bold leading-none tracking-[0.06em] neon-lounge-outline uppercase mt-3"
                style={{ fontSize: 'clamp(28px, 3.6vw, 56px)' }}
              >
                LOUNGE
              </span>
            </h1>

            {/* Subtitle & Action Buttons cleanly centered below LOUNGE */}
            <div className="animate-hero-content mt-6 lg:mt-8 flex flex-col items-center gap-4">
              <p className="text-xs lg:text-sm text-zinc-300/90 max-w-sm leading-relaxed">
                Sua noite começa aqui — drinks autorais e camarotes VIP em{' '}
                <span className="text-[#E5C27A] font-medium">{CONTACT_INFO.city}</span>.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenModal({ mode: 'ticket', title: 'Comprar Ingressos Antecipados' })}
                  className="neon-button cursor-pointer inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs lg:text-sm font-semibold text-white tracking-wide"
                >
                  <Ticket className="w-4 h-4" />
                  Comprar Ingressos
                </button>

                <a
                  href={MENU_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neon-outline-button inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs lg:text-sm font-semibold text-white tracking-wide"
                >
                  Ver Cardápio Completo
                  <ExternalLink className="w-4 h-4 text-[#FF66B2]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== MOBILE HERO (VERTICAL VIDEO) ==================== */}
      <div className="md:hidden relative w-full min-h-[calc(100svh-4.5rem)] bg-[#000000] overflow-hidden flex flex-col justify-between text-center">
        {/* Full-bleed vertical 9:16 Panther Video — object-contain so head is never cropped, plays once and stops */}
        <video
          src="/videos/hero-mobile.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          aria-label="Animação da Mascote Pantera Rosa 3D do PRIV LOUNGE"
          className="animate-hero-fade pointer-events-none absolute inset-0 w-full h-full object-contain object-bottom select-none"
        />

        {/* Subtle bottom fade into #050505 so the bottom buttons read cleanly without covering the face */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#050505] via-[#050505]/75 to-transparent"
        />

        {/* Top: Exact PRIV LOUNGE neon typography sitting in the pure black upper space above the panther */}
        <div className="relative z-10 pt-8 px-5 flex flex-col items-center">
          <div className="animate-hero-content inline-flex items-center gap-1.5 mb-2">
            <MapPin className="w-3.5 h-3.5 text-[#E5C27A]" />
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E5C27A]">
              {CONTACT_INFO.city} • {CONTACT_INFO.status}
            </span>
          </div>

          <h2 aria-hidden="true" className="animate-hero-fade select-none flex flex-col items-center">
            <span
              className="block font-display leading-[0.86] tracking-[0.015em] neon-hero-title uppercase"
              style={{ fontSize: 'clamp(84px, 26vw, 128px)' }}
            >
              PRIV
            </span>
            <span
              className="block font-lounge-slab font-bold leading-none tracking-[0.06em] neon-lounge-outline uppercase mt-2"
              style={{ fontSize: 'clamp(24px, 7.2vw, 36px)' }}
            >
              LOUNGE
            </span>
          </h2>
        </div>

        {/* Bottom: Clean tagline & CTA buttons anchored below the panther */}
        <div className="animate-hero-content relative z-10 px-5 pb-8 pt-36 max-w-md w-full mx-auto">
          <p className="text-sm text-zinc-200 leading-relaxed mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            Sua noite começa aqui — drinks autorais e camarotes VIP.
          </p>

          <div className="flex flex-col gap-2.5">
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
