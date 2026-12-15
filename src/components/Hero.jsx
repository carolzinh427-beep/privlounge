import { Ticket, ExternalLink, Sparkles, MapPin } from 'lucide-react'
import { MENU_URL, CONTACT_INFO } from '../data/loungeData'

export default function Hero({ onOpenModal }) {
  return (
    <section
      id="topo"
      className="relative bg-[#050505] overflow-hidden pt-18"
    >
      {/* Subtle ambient glow behind hero — never clutters artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/4 w-[480px] h-[480px] rounded-full bg-[#FF1E8E]/10 blur-[150px] animate-glow-pulse"
      />

      {/* Accessible H1 for SEO/semantics */}
      <h1 className="sr-only">
        PRIV LOUNGE — Sua noite começa aqui. Exclusividade, drinks autorais e camarotes VIP em Vila Velha - ES.
      </h1>

      {/* ==================== DESKTOP HERO ==================== */}
      <div className="hidden md:block relative max-w-[1440px] mx-auto">
        {/* Clean 16:9-proportioned Hero stage so PRIV LOUNGE + Mascot never clip or get covered */}
        <div className="relative w-full aspect-[16/9] max-h-[84vh] min-h-[540px] bg-[#050505] overflow-hidden">
          <img
            src="/images/hero-desktop.jpg"
            alt="PRIV LOUNGE — Mascote Pantera Rosa 3D com jaqueta de couro e óculos escuros"
            className="animate-hero-fade w-full h-full object-contain object-center select-none"
          />

          {/* Ultra-clean edge vignette only at the very bottom for seamless transition */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#050505] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#050505] to-transparent" />
        </div>

        {/* Clean Action Bar directly below the artwork — zero pollution over the image */}
        <div className="animate-hero-content relative z-10 max-w-7xl mx-auto px-8 -mt-10 pb-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 rounded-2xl bg-[#0A0A0E]/85 backdrop-blur-xl border border-white/10 px-6 py-5 shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF1E8E]/15 border border-[#FF1E8E]/40 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#FF66B2]">
                  <Sparkles className="w-3 h-3 text-[#E5C27A]" />
                  {CONTACT_INFO.brandTag}
                </span>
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
      <div className="md:hidden relative flex flex-col items-center">
        {/* Vertical Artwork with cinematic fade-in */}
        <div className="relative w-full max-w-[440px] mx-auto overflow-hidden">
          <img
            src="/images/hero-mobile.jpg"
            alt="PRIV LOUNGE — Mascote Pantera Rosa 3D"
            className="animate-hero-fade w-full h-auto object-cover select-none"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050505] via-[#050505]/75 to-transparent" />
        </div>

        {/* Centered Mobile Tagline & Action Buttons */}
        <div className="animate-hero-content relative z-10 -mt-8 w-full px-5 pb-10 text-center max-w-md mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0F0F12]/90 border border-[#E5C27A]/35 mb-3">
            <MapPin className="w-3 h-3 text-[#E5C27A]" />
            <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#E5C27A]">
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
