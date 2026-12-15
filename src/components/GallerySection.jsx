import { useState, useEffect, useRef } from 'react'
import { Camera, Maximize2, X } from 'lucide-react'
import { GALLERY_ITEMS } from '../data/loungeData'

export default function GallerySection() {
  const [lightboxItem, setLightboxItem] = useState(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const mobileTrackRef = useRef(null)
  const pauseUntilRef = useRef(0)

  // Close lightbox on Escape
  useEffect(() => {
    if (!lightboxItem) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxItem(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxItem])

  // Auto-advance every 2 seconds on mobile while keeping full native horizontal scrolling
  useEffect(() => {
    if (lightboxItem) return
    const interval = window.setInterval(() => {
      const track = mobileTrackRef.current
      if (!track || track.offsetWidth === 0) return
      if (Date.now() < pauseUntilRef.current) return

      setActiveIndex((prev) => {
        const next = (prev + 1) % GALLERY_ITEMS.length
        track.scrollTo({
          left: next * track.clientWidth,
          behavior: 'smooth',
        })
        return next
      })
    }, 2000)

    return () => window.clearInterval(interval)
  }, [lightboxItem])

  const handleMobileScroll = () => {
    const track = mobileTrackRef.current
    if (!track || track.clientWidth === 0) return
    const idx = Math.round(track.scrollLeft / track.clientWidth)
    if (idx !== activeIndex && idx >= 0 && idx < GALLERY_ITEMS.length) {
      setActiveIndex(idx)
    }
  }

  const pauseAutoplayBriefly = () => {
    pauseUntilRef.current = Date.now() + 4000
  }

  const jumpToSlide = (idx) => {
    pauseAutoplayBriefly()
    setActiveIndex(idx)
    const track = mobileTrackRef.current
    if (track) {
      track.scrollTo({
        left: idx * track.clientWidth,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section
      id="galeria"
      className="relative py-16 sm:py-22 px-5 sm:px-8 bg-[#07070A]/80 overflow-hidden"
    >
      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-1/4 w-[380px] h-[380px] rounded-full bg-[#FF1E8E]/8 blur-[140px]"
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-8 sm:mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#FF66B2] mb-2">
              <Camera className="w-3.5 h-3.5 text-[#E5C27A]" />
              Por Dentro do Priv Club
            </div>
            <h2 className="font-display text-3xl sm:text-5xl text-white tracking-wider uppercase">
              Galeria <span className="text-[#FF1E8E] neon-text">Exclusiva</span>
            </h2>
          </div>
          <span className="text-xs uppercase tracking-[0.2em] text-[#E5C27A] font-semibold">
            Clique nas fotos para ampliar
          </span>
        </div>

        {/* ==================== MOBILE: 1 FOTO POR VEZ, AUTO 2S E SCROLLÁVEL ==================== */}
        <div className="md:hidden">
          <div
            ref={mobileTrackRef}
            onScroll={handleMobileScroll}
            onTouchStart={pauseAutoplayBriefly}
            className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth rounded-2xl"
            style={{ scrollbarWidth: 'none' }}
          >
            {GALLERY_ITEMS.map((item) => (
              <div key={item.id} className="w-full shrink-0 snap-center px-1">
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="glass-card cursor-pointer group relative w-full rounded-2xl overflow-hidden text-left focus:outline-none focus:ring-2 focus:ring-[#FF1E8E]"
                >
                  <div className="relative h-[260px] overflow-hidden bg-[#0A0A0D]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/25 to-transparent" />

                    <div className="absolute top-3 inset-x-3 flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-[0.18em] bg-[#050505]/75 backdrop-blur-md border border-[#FF1E8E]/40 text-[#FF66B2]">
                        {item.tag}
                      </span>
                      <span className="w-7 h-7 rounded-full bg-[#050505]/70 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/80">
                        <Maximize2 className="w-3 h-3" />
                      </span>
                    </div>

                    <div className="absolute bottom-0 inset-x-0 p-4">
                      <h3 className="text-base font-semibold text-white">{item.title}</h3>
                      <p className="text-xs text-zinc-300 mt-0.5">{item.subtitle}</p>
                    </div>
                  </div>
                </button>
              </div>
            ))}
          </div>

          {/* Slide Indicators */}
          <div className="flex items-center justify-center gap-2 mt-4">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpToSlide(idx)}
                aria-label={`Ver foto ${idx + 1}`}
                className={`cursor-pointer h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === idx
                    ? 'w-7 bg-[#FF1E8E] shadow-[0_0_12px_#FF1E8E]'
                    : 'w-2 bg-white/25 hover:bg-white/45'
                }`}
              />
            ))}
          </div>
        </div>

        {/* ==================== DESKTOP: FOTOS MENORES E SCROLLÁVEIS ==================== */}
        <div
          className="hidden md:flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2"
          style={{ scrollbarWidth: 'none' }}
        >
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="glass-card cursor-pointer group relative flex-1 min-w-[270px] snap-start rounded-2xl overflow-hidden text-left focus:outline-none focus:ring-2 focus:ring-[#FF1E8E]"
            >
              <div className="relative h-[250px] overflow-hidden bg-[#0A0A0D]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/25 to-transparent" />

                <div className="absolute top-3 inset-x-3 flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-[0.18em] bg-[#050505]/75 backdrop-blur-md border border-[#FF1E8E]/40 text-[#FF66B2]">
                    {item.tag}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-[#050505]/70 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/80 group-hover:text-[#FF66B2] group-hover:border-[#FF1E8E]/60 transition-colors">
                    <Maximize2 className="w-3 h-3" />
                  </span>
                </div>

                <div className="absolute bottom-0 inset-x-0 p-4">
                  <h3 className="text-base font-semibold text-white group-hover:text-[#FF66B2] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-300 mt-0.5 leading-relaxed">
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
