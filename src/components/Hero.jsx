import { Ticket, ExternalLink, Sparkles, MapPin } from 'lucide-react'
import { MENU_URL, CONTACT_INFO } from '../data/loungeData'

export default function Hero({ onOpenModal }) {
  return (
    <section
      id="topo"
      className="relative bg-transparent overflow-hidden pt-20"
    >
      {/* Subtle ambient neon glow behind the hero — zero dark boxes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-12 w-[480px] h-[480px] rounded-full bg-[#FF1E8E]/14 blur-[160px] animate-glow-pulse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-10 w-[440px] h-[440px] rounded-full bg-[#FF66B2]/10 blur-[150px]"
      />

      {/* ==================== DESKTOP HERO ==================== */}
      <div className="hidden md:flex relative min-h-[calc(100vh-5rem)] max-h-[820px] items-center">
        {/* Left Content Column: Pure HTML/CSS PRIV LOUNGE with fade-in (no background) */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-8 py-16">
          <div className="max-w-xl">
            {/* Brand & Location line — no box background */}
            <div className="animate-hero-content flex flex-wrap items-center gap-3 mb-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.24em] uppercase text-[#FF66B2]">
                <Sparkles className="w-3.5 h-3.5 text-[#E5C27A]" />
                {CONTACT_INFO.brandTag}
              </span>
              <span className="text-white/25">•</span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#E5C27A]">
                <MapPin className="w-3.5 h-3.5" />
                {CONTACT_INFO.city} • {CONTACT_INFO.status}
              </span>
            </div>

            {/* Real HTML/CSS PRIV LOUNGE Headline with cinematic fade-in */}
            <h1 className="animate-hero-fade select-none mb-6">
              <span className="block font-display text-[112px] lg:text-[148px] xl:text-[172px] leading-[0.88] tracking-[0.04em] neon-hero-title">
                PRIV
              </span>
              <span className="block font-lounge text-3xl lg:text-4xl xl:text-[42px] tracking-[0.36em] neon-outline mt-3 pl-1">
                LOUNGE
              </span>
            </h1>

            {/* Subtitle & Action Buttons */}
            <div className="animate-hero-content space-y-7">
              <p className="text-base lg:text-lg text-zinc-200 font-normal leading-relaxed max-w-md">
                Sua noite começa aqui — exclusividade, drinks autorais e camarotes VIP.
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
        </div>

        {/* Right Mascot: Anchored flush to the RIGHT & BOTTOM edges so it never looks cut off */}
        <div className="pointer-events-none absolute right-0 bottom-0 z-[5] w-[54%] lg:w-[52%] xl:w-[49%] max-w-[760px] flex justify-end items-end">
          <img
            src="/images/panther-desktop.png"
            alt="Mascote Pantera Rosa 3D do PRIV LOUNGE usando jaqueta de couro e óculos escuros"
            className="animate-hero-fade w-full h-auto max-h-[calc(100vh-5.5rem)] object-contain object-right-bottom select-none drop-shadow-[0_0_40px_rgba(255,30,142,0.2)]"
          />
        </div>
      </div>

      {/* ==================== MOBILE HERO ==================== */}
      <div className="md:hidden relative z-10 flex flex-col items-center text-center pt-6">
        {/* Top Brand + Pure HTML/CSS PRIV LOUNGE with fade-in */}
        <div className="px-5 max-w-md mx-auto">
          <div className="animate-hero-content inline-flex items-center gap-1.5 mb-3">
            <MapPin className="w-3.5 h-3.5 text-[#E5C27A]" />
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E5C27A]">
              {CONTACT_INFO.city} • {CONTACT_INFO.status}
            </span>
          </div>

          <h2 aria-hidden="true" className="animate-hero-fade select-none mb-4">
            <span className="block font-display text-[88px] leading-[0.88] tracking-[0.04em] neon-hero-title">
              PRIV
            </span>
            <span className="block font-lounge text-2xl tracking-[0.34em] neon-outline mt-2">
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
