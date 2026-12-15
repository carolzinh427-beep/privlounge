import { Instagram, MessageCircle } from 'lucide-react'
import { CONTACT_INFO } from '../data/loungeData'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505] py-6 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
        {/* Small Logo + Address & Hours */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
          <a href="#topo" className="flex items-center gap-2 shrink-0">
            <img
              src="/images/logo-priv.png"
              alt="Logo Priv Lounge"
              className="w-7 h-7 rounded-full object-cover ring-1 ring-[#FF1E8E]/40"
            />
            <span className="font-display text-lg tracking-wider text-white neon-text">
              PRIV
            </span>
            <span className="font-lounge text-[9px] text-[#FF66B2] uppercase">LOUNGE</span>
          </a>
          <span className="hidden sm:inline text-white/15">•</span>
          <span>{CONTACT_INFO.address}</span>
          <span className="hidden sm:inline text-white/15">•</span>
          <a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-300 hover:text-[#FF66B2] transition-colors"
          >
            {CONTACT_INFO.phoneDisplay}
          </a>
        </div>

        {/* Social Icons + Copyright */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5">
            <a
              href={CONTACT_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram do Priv Lounge"
              className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-[#FF66B2] hover:border-[#FF1E8E]/60 transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp do Priv Lounge"
              className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-[#FF66B2] hover:border-[#FF1E8E]/60 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
          <span className="text-zinc-500">© 2026 Priv Lounge</span>
        </div>
      </div>
    </footer>
  )
}
