import { Instagram, ArrowUpRight } from 'lucide-react'
import { CONTACT_INFO } from '../data/loungeData'

export default function InstagramCta() {
  return (
    <section
      aria-label="Instagram oficial do PRIV LOUNGE"
      className="relative py-14 sm:py-18 px-5 sm:px-8 bg-[#050505] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[220px] rounded-full bg-[#FF1E8E]/12 blur-[120px]"
      />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="glass-card rounded-3xl px-6 py-8 sm:px-10 sm:py-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#FF1E8E]/18 border border-[#FF1E8E]/45 flex items-center justify-center text-[#FF66B2] shrink-0 shadow-[0_0_24px_rgba(255,30,142,0.3)]">
              <Instagram className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E5C27A]">
                Instagram Oficial
              </span>
              <h2 className="font-display text-3xl sm:text-4xl tracking-wider uppercase text-white mt-0.5">
                Acompanhe o <span className="text-[#FF1E8E] neon-text">PRIV LOUNGE</span>
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Bastidores, agenda semanal, novidades e prévia da inauguração em Vila Velha ES
              </p>
            </div>
          </div>

          <a
            href={CONTACT_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="neon-button shrink-0 inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-white tracking-wide w-full sm:w-auto"
          >
            <Instagram className="w-4 h-4" />
            <span>Seguir no Instagram</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
