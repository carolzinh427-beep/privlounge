import { useState, useEffect } from 'react'
import { Camera, Maximize2, X } from 'lucide-react'
import { GALLERY_ITEMS } from '../data/loungeData'

export default function GallerySection() {
  const [lightboxItem, setLightboxItem] = useState(null)

  useEffect(() => {
    if (!lightboxItem) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxItem(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxItem])

  return (
    <section
      id="galeria"
      className="relative py-20 sm:py-28 px-5 sm:px-8 bg-[#07070A]/80 overflow-hidden"
    >
      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-1/4 w-[420px] h-[420px] rounded-full bg-[#FF1E8E]/8 blur-[140px]"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#FF66B2] mb-3">
              <Camera className="w-3.5 h-3.5 text-[#E5C27A]" />
              Por Dentro do Priv Club
            </div>
            <h2 className="font-display text-4xl sm:text-5xl text-white tracking-wider uppercase">
              Galeria <span className="text-[#FF1E8E] neon-text">Exclusiva</span>
            </h2>
            <p className="text-zinc-400 mt-2 max-w-xl text-sm sm:text-base">
              Um gostinho do ambiente, do nosso bar 360° e da atmosfera única que aguarda você no PRIV LOUNGE.
            </p>
          </div>
          <span className="text-xs uppercase tracking-[0.2em] text-[#E5C27A] font-semibold">
            Clique nas fotos para ampliar
          </span>
        </div>

        {/* 3-Column Editorial Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="glass-card cursor-pointer group relative rounded-2xl overflow-hidden text-left focus:outline-none focus:ring-2 focus:ring-[#FF1E8E]"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#0A0A0D]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                {/* Clean bottom gradient for crisp caption legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent" />

                {/* Top tag & zoom icon */}
                <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.18em] bg-[#050505]/75 backdrop-blur-md border border-[#FF1E8E]/40 text-[#FF66B2]">
                    {item.tag}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#050505]/70 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/80 group-hover:text-[#FF66B2] group-hover:border-[#FF1E8E]/60 transition-colors">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Bottom Caption */}
                <div className="absolute bottom-0 inset-x-0 p-5">
                  <h3 className="text-lg font-semibold text-white group-hover:text-[#FF66B2] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-300 mt-1 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxItem(null)}
            aria-label="Fechar imagem"
            className="cursor-pointer absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-[#FF1E8E] hover:border-[#FF1E8E] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl w-full flex flex-col items-center gap-4"
          >
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              className="max-h-[78vh] w-auto rounded-2xl border border-[#FF1E8E]/35 shadow-[0_0_60px_rgba(255,30,142,0.25)] object-contain"
            />
            <div className="text-center">
              <h3 className="text-lg font-semibold text-white">{lightboxItem.title}</h3>
              <p className="text-sm text-zinc-400">{lightboxItem.subtitle}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
