import { useState, useEffect } from 'react'
import { Menu, X, Ticket, ShoppingBag } from 'lucide-react'
import { MENU_URL } from '../data/loungeData'

export default function Navbar({ onOpenModal, onOpenMenu, cartCount = 0, onOpenCart }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMobile = () => setMobileOpen(false)

  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
      <nav
        aria-label="Navegação principal"
        className={`pointer-events-auto max-w-6xl mx-auto px-4 sm:px-6 h-15 sm:h-16 rounded-full flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? 'bg-[#09090D]/90 backdrop-blur-2xl border border-[#FF1E8E]/35 shadow-[0_14px_40px_rgba(0,0,0,0.85),0_0_28px_rgba(255,30,142,0.16)]'
            : 'bg-[#09090D]/72 backdrop-blur-xl border border-white/12 shadow-[0_10px_32px_rgba(0,0,0,0.65)]'
        }`}
      >
        {/* Logo Image + Brand Lockup */}
        <a
          href="#topo"
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label="PRIV LOUNGE Início"
        >
          <img
            src="/images/logo-priv.png"
            alt="Logo PRIV"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover ring-1 ring-[#FF1E8E]/55 shadow-[0_0_16px_rgba(255,30,142,0.45)] group-hover:scale-105 group-hover:shadow-[0_0_24px_rgba(255,30,142,0.75)] transition-all duration-300"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg sm:text-xl tracking-wider text-white group-hover:text-[#FF66B2] transition-colors neon-text">
              PRIV
            </span>
            <span className="font-lounge text-[8px] sm:text-[9px] text-[#FF66B2] tracking-[0.3em] uppercase mt-0.5">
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
            Agenda e Shows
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
            onClick={(e) => {
              e.preventDefault()
              onOpenMenu()
            }}
            className="text-sm font-medium text-zinc-300 hover:text-[#FF66B2] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#FF1E8E] hover:after:w-full after:transition-all"
          >
            Cardápio
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Abrir carrinho"
            className="cursor-pointer relative p-2.5 rounded-full bg-white/5 border border-white/12 text-zinc-200 hover:border-[#FF1E8E] hover:text-[#FF66B2] transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF1E8E] text-[10px] font-bold text-white flex items-center justify-center shadow-[0_0_12px_#FF1E8E]">
                {cartCount}
              </span>
            )}
          </button>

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
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Abrir carrinho"
            className="cursor-pointer relative p-2 rounded-full bg-white/5 border border-white/12 text-zinc-200 hover:border-[#FF1E8E]"
          >
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[#FF1E8E] text-[9px] font-bold text-white flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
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
            className="p-2 rounded-full bg-white/5 border border-white/10 text-zinc-200 hover:border-[#FF1E8E]/60 transition-colors"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Floating Mobile Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto md:hidden max-w-6xl mx-auto mt-2.5 rounded-3xl bg-[#0A0A0E]/95 backdrop-blur-2xl border border-[#FF1E8E]/30 shadow-[0_20px_50px_rgba(0,0,0,0.85)] px-6 py-5 space-y-3">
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
            Agenda e Shows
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
            Localização Vila Velha ES
          </a>
          <a
            href={MENU_URL}
            onClick={(e) => {
              e.preventDefault()
              closeMobile()
              onOpenMenu()
            }}
            className="block py-1.5 text-base font-medium text-zinc-200 hover:text-[#FF66B2] transition-colors"
          >
            Cardápio Completo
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
