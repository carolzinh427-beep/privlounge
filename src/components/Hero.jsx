import { Ticket, ExternalLink, MapPin } from 'lucide-react'
import { MENU_URL, CONTACT_INFO } from '../data/loungeData'

export default function Hero({ onOpenModal }) {
  return (
    <section
      id="topo"
      className="relative bg-[#050505] overflow-hidden pt-18"
    >
      {/* ==================== DESKTOP HERO (VIDEO + EXACT TYPOGRAPHY POSITION) ==================== */}
      <div className="hidden md:block relative w-full aspect-[16/9] max-h-[calc(100vh-4.5rem)] min-h-[540px] bg-[#000000] overflow-hidden">
        {/* Full-bleed 1080p Panther Video anchored to the right & bottom */}
        <video
          src="/videos/hero-desktop.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Animação da Mascote Pantera Rosa 3D do PRIV LOUNGE olhando para o lado"
          className="animate-hero-fade pointer-events-none absolute inset-0 w-full h-full object-cover object-right-bottom select-none"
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

      {/* ==================== MOBILE HERO ==================== */}
      <div className="md:hidden relative z-10 flex flex-col items-center text-center pt-6">
        <div className="px-5 max-w-md mx-auto">
          <div className="animate-hero-content inline-flex items-center gap-1.5 mb-3">
            <MapPin className="w-3.5 h-3.5 text-[#E5C27A]" />
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E5C27A]">
              {CONTACT_INFO.city} • {CONTACT_INFO.status}
            </span>
          </div>

          <h2 aria-hidden="true" className="animate-hero-fade select-none mb-4 flex flex-col items-center">
            <span className="block font-display text-[92px] leading-[0.86] tracking-[0.015em] neon-hero-title uppercase">
              PRIV
            </span>
            <span className="block font-lounge-slab font-bold text-[28px] leading-none tracking-[0.06em] neon-lounge-outline uppercase mt-2.5">
              LOUNGE
            </span>
          </h2>

          <p className="animate-hero-content text-sm sm:text-base text-zinc-200 leading-relaxed mb-6">
            Sua noite começa aqui — exclusividade, drinks autorais e camarotes VIP.
          </p>

          <div className="animate-hero-content flex flex-col gap-3 mb-6">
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

        {/* Full-bleed edge-to-edge Panther anchored flush to left, right & bottom edges */}
        <div className="w-full overflow-hidden flex justify-center items-end">
          <img
            src="/images/panther-mobile.png"
            alt="Mascote Pantera Rosa 3D do PRIV LOUNGE"
            className="animate-hero-fade w-full h-auto block object-cover object-bottom select-none drop-shadow-[0_0_28px_rgba(255,30,142,0.18)]"
          />
        </div>
      </div>
    </section>
  )
}
