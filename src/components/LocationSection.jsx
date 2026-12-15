import { MapPin, Phone, Clock, Sparkles, MessageCircle, Crown } from 'lucide-react'
import { CONTACT_INFO } from '../data/loungeData'

export default function LocationSection({ onOpenModal }) {
  return (
    <section
      id="localizacao"
      className="relative py-20 sm:py-28 px-5 sm:px-8 bg-[#050505] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[440px] h-[440px] rounded-full bg-[#FF1E8E]/8 blur-[150px]"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#E5C27A] mb-3">
            <MapPin className="w-3.5 h-3.5 text-[#FF1E8E]" />
            Onde Estamos
          </div>
          <h2 className="font-display text-4xl sm:text-5xl text-white tracking-wider uppercase">
            Localização &amp; <span className="text-[#FF1E8E] neon-text">Contato VIP</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Brand Bio + Info Card */}
          <div className="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-7">
            <div className="space-y-6">
              {/* Brand header with circular logo */}
              <div className="flex items-center gap-4">
                <img
                  src="/images/logo-priv.png"
                  alt="PRIV CLUB Logo"
                  className="w-16 h-16 rounded-full object-cover ring-2 ring-[#FF1E8E]/60 shadow-[0_0_24px_rgba(255,30,142,0.45)]"
                />
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] bg-[#FF1E8E]/20 border border-[#FF1E8E]/45 text-[#FF66B2] mb-1">
                    {CONTACT_INFO.status}
                  </span>
                  <h3 className="font-display text-3xl tracking-wider text-white uppercase">
                    PRIV CLUB
                  </h3>
                </div>
              </div>

              {/* Bio Highlights */}
              <ul className="space-y-3 text-sm sm:text-base text-zinc-200 border-y border-white/10 py-5">
                <li className="flex items-center gap-3">
                  <span className="text-base" aria-hidden="true">🖤</span>
                  <span className="font-semibold text-white">PRIV CLUB</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-base" aria-hidden="true">🍾</span>
                  <span>Camarotes Exclusivos</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-base" aria-hidden="true">✨</span>
                  <span>Sua noite começa aqui</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-base" aria-hidden="true">📍</span>
                  <span className="text-[#E5C27A] font-medium">
                    {CONTACT_INFO.city}{' '}
                    <span className="text-zinc-400 font-normal">({CONTACT_INFO.status})</span>
                  </span>
                </li>
              </ul>

              {/* Contact Details */}
              <div className="space-y-3 text-sm text-zinc-300">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#FF66B2] shrink-0" />
                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FF66B2] transition-colors font-medium"
                  >
                    WhatsApp Concierge: {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#E5C27A] shrink-0" />
                  <span>{CONTACT_INFO.hours}</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="neon-button flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-sm font-semibold text-white"
              >
                <MessageCircle className="w-4 h-4" />
                Chamar no WhatsApp
              </a>
              <button
                type="button"
                onClick={() =>
                  onOpenModal({
                    mode: 'vip',
                    title: 'Lista VIP de Inauguração',
                  })
                }
                className="neon-outline-button cursor-pointer flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-sm font-semibold text-white"
              >
                <Crown className="w-4 h-4 text-[#E5C27A]" />
                Lista VIP
              </button>
            </div>
          </div>

          {/* Right: Dark-Themed Vila Velha Map Card */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-[#FF1E8E]/30 bg-[#0D0D12] min-h-[360px] shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
            <iframe
              title="Mapa de Vila Velha - ES — PRIV LOUNGE"
              src="https://www.google.com/maps?q=Vila+Velha,+ES&t=&z=13&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[360px] grayscale invert-[0.92] contrast-[1.15] hue-rotate-[290deg] opacity-85"
            />

            {/* Floating City Pin Badge */}
            <div className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#050505]/90 backdrop-blur-xl border border-[#FF1E8E]/45 shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF1E8E] shadow-[0_0_12px_#FF1E8E] animate-pulse" />
              <div className="leading-tight">
                <p className="text-xs font-bold text-white tracking-wide flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-[#E5C27A]" />
                  PRIV LOUNGE • Vila Velha - ES
                </p>
                <p className="text-[11px] text-[#FF66B2]">Inauguração em breve…</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
