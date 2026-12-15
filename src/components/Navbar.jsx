import { useState, useEffect } from 'react'
import { Menu, X, ExternalLink, Ticket } from 'lucide-react'
import { MENU_URL } from '../data/loungeData'

export default function Navbar({ onOpenModal }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMobile = () => setMobileOpen(false)

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050505]/88 backdrop-blur-xl border-b border-[#FF1E8E]/20 shadow-[0_8px_32px_rgba(0,0,0,0.7)]'
          : 'bg-gradient-to-b from-[#050505]/92 via-[#050505]/55 to-transparent backdrop-blur-sm border-b border-white/5'
      }`}
    >
      <nav
        aria-label="Navegação principal"
        className="max-w-7xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between"
      >
        {/* Logo Image + Brand Lockup */}
        <a
          href="#topo"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="PRIV LOUNGE — Início"
        >
          <img
            src="/images/logo-priv.png"
            alt="Logo PRIV"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover ring-1 ring-[#FF1E8E]/50 shadow-[0_0_18px_rgba(255,30,142,0.45)] group-hover:scale-105 group-hover:shadow-[0_0_26px_rgba(255,30,142,0.75)] transition-all duration-300"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-xl sm:text-2xl tracking-wider text-white group-hover:text-[#FF66B2] transition-colors neon-text">
              PRIV
            </span>
            <span className="font-lounge text-[9px] sm:text-[10px] text-[#FF66B2] tracking-[0.3em] uppercase mt-0.5">
              LOUNGE
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7">
          <a
            href="#destaques"
            className="text-sm font-medium text-zinc-300 hover:text-white transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#FF1E8E] hover:after:w-full after:transition-all"
          >
            Destaques
          </a>
          <a
            href="#agenda"
            className="text-sm font-medium text-zinc-300 hover:text-white transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#FF1E8E] hover:after:w-full after:transition-all"
          >
            Agenda &amp; Shows
          </a>
          <a
            href="#galeria"
            className="text-sm font-medium text-zinc-300 hover:text-white transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#FF1E8E] hover:after:w-full after:transition-all"
          >
            Galeria
          </a>
          <a
            href="#localizacao"
            className="text-sm font-medium text-zinc-300 hover:text-white transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#FF1E8E] hover:after:w-full after:transition-all"
          >
            Localização
          </a>
          <a
            href={MENU_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-[#FF66B2] transition-colors"
          >
            Cardápio
            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          </a>

          <button
            type="button"
            onClick={() => onOpenModal({ mode: 'ticket', title: 'Garantir Ingresso VIP' })}
            className="neon-button cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white tracking-wide"
          >
            <Ticket className="w-4 h-4" />
            Garantir Ingresso
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenModal({ mode: 'ticket', title: 'Garantir Ingresso VIP' })}
            className="neon-button cursor-pointer px-3.5 py-2 rounded-full text-xs font-semibold text-white"
          >
            Ingressos
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="p-2 rounded-lg bg-white/5 border border-white/10 text-zinc-200 hover:border-[#FF1E8E]/60 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0A0A0E]/96 backdrop-blur-2xl border-b border-[#FF1E8E]/25 px-6 py-5 space-y-3.5">
          <a
            href="#destaques"
            onClick={closeMobile}
            className="block py-1.5 text-base font-medium text-zinc-200 hover:text-[#FF66B2] transition-colors"
          >
            Destaques
          </a>
          <a
            href="#agenda"
            onClick={closeMobile}
            className="block py-1.5 text-base font-medium text-zinc-200 hover:text-[#FF66B2] transition-colors"
          >
            Agenda &amp; Shows
          </a>
          <a
            href="#galeria"
            onClick={closeMobile}
            className="block py-1.5 text-base font-medium text-zinc-200 hover:text-[#FF66B2] transition-colors"
          >
            Galeria
          </a>
          <a
            href="#localizacao"
            onClick={closeMobile}
            className="block py-1.5 text-base font-medium text-zinc-200 hover:text-[#FF66B2] transition-colors"
          >
            Localização • Vila Velha - ES
          </a>
          <a
            href={MENU_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMobile}
            className="flex items-center justify-between py-1.5 text-base font-medium text-zinc-200 hover:text-[#FF66B2] transition-colors"
          >
            <span>Cardápio Completo</span>
            <ExternalLink className="w-4 h-4 text-[#FF66B2]" />
          </a>
          <button
            type="button"
            onClick={() => {
              closeMobile()
              onOpenModal({ mode: 'ticket', title: 'Garantir Ingresso VIP' })
            }}
            className="neon-button w-full py-3 rounded-full text-sm font-semibold text-white flex items-center justify-center gap-2 mt-2"
          >
            <Ticket className="w-4 h-4" />
            Garantir Ingresso
          </button>
        </div>
      )}
    </header>
  )
}
