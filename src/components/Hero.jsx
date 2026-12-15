import { Ticket, ExternalLink, Sparkles, MapPin } from 'lucide-react'
import { MENU_URL, CONTACT_INFO } from '../data/loungeData'

export default function Hero({ onOpenModal }) {
  return (
    <section
      id="topo"
      className="relative bg-transparent overflow-hidden pt-20"
    >
      {/* Soft ambient neon atmosphere floating behind the transparent PNG */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/4 w-[520px] h-[520px] rounded-full bg-[#FF1E8E]/12 blur-[160px] animate-glow-pulse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-1/5 w-[400px] h-[400px] rounded-full bg-[#FF66B2]/8 blur-[150px]"
      />

      {/* Accessible H1 for SEO/semantics */}
      <h1 className="sr-only">
        PRIV LOUNGE — Sua noite começa aqui. Exclusividade, drinks autorais e camarotes VIP em Vila Velha - ES.
      </h1>

      {/* ==================== DESKTOP HERO ==================== */}
      <div className="hidden md:block relative z-10 max-w-[1400px] mx-auto px-6">
        {/* Transparent PNG Hero — no black box, pure fade-in */}
        <div className="relative w-full aspect-[16/9] max-h-[80vh] min-h-[480px] bg-transparent flex items-center justify-center">
          <img
            src="/images/hero-desktop.png"
            alt="PRIV LOUNGE — Mascote Pantera Rosa 3D com jaqueta de couro e óculos escuros"
            className="animate-hero-fade w-full h-full object-contain object-center select-none drop-shadow-[0_0_35px_rgba(255,30,142,0.18)]"
          />
        </div>

        {/* Clean floating text & CTA buttons — no card background */}
        <div className="animate-hero-content relative z-10 max-w-6xl mx-auto px-2 -mt-6 pb-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.22em] uppercase text-[#FF66B2]">
                  <Sparkles className="w-3.5 h-3.5 text-[#E5C27A]" />
                  {CONTACT_INFO.brandTag}
                </span>
                <span className="text-white/25">•</span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#E5C27A]">
                  <MapPin className="w-3.5 h-3.5" />
                  {CONTACT_INFO.city} • {CONTACT_INFO.status}
                </span>
              </div>
              <p className="text-base lg:text-lg text-zinc-200 font-normal">
                Sua noite começa aqui — exclusividade, drinks autorais e camarotes VIP.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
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
      </div>

      {/* ==================== MOBILE HERO ==================== */}
      <div className="md:hidden relative z-10 flex flex-col items-center">
        {/* Transparent Vertical PNG with fade-in */}
        <div className="relative w-full max-w-[440px] mx-auto bg-transparent">
          <img
            src="/images/hero-mobile.png"
            alt="PRIV LOUNGE — Mascote Pantera Rosa 3D"
            className="animate-hero-fade w-full h-auto object-contain select-none drop-shadow-[0_0_28px_rgba(255,30,142,0.18)]"
          />
        </div>

        {/* Centered Mobile Tagline & Action Buttons — no box background */}
        <div className="animate-hero-content relative z-10 -mt-6 w-full px-5 pb-10 text-center max-w-md mx-auto">
          <div className="inline-flex items-center gap-1.5 mb-2.5">
            <MapPin className="w-3.5 h-3.5 text-[#E5C27A]" />
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E5C27A]">
              {CONTACT_INFO.city} • {CONTACT_INFO.status}
            </span>
          </div>

          <p className="text-base text-zinc-200 leading-relaxed mb-6">
            Sua noite começa aqui — exclusividade, drinks autorais e camarotes VIP.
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
