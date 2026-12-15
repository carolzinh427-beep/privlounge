export default function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full py-6 sm:py-8 overflow-hidden bg-[#050505] select-none"
    >
      {/* Soft ambient neon glow centered behind the divider */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[460px] h-10 rounded-full bg-[#FF1E8E]/14 blur-[26px]" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative flex items-center justify-center">
        {/* Primary laser rail with dual opposite traveling light beams */}
        <div className="relative w-full h-[1.5px] bg-gradient-to-r from-transparent via-white/15 to-transparent overflow-hidden">
          {/* Neon Pink primary beam (left -> right) */}
          <div className="animate-divider-beam absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FF1E8E] to-[#FF8CE8]" />
          {/* Champagne Gold counter beam (right -> left) */}
          <div className="animate-divider-beam-reverse absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-[#E5C27A] to-transparent" />
        </div>

        {/* Blurred under-glow line for real neon tube depth */}
        <div className="pointer-events-none absolute inset-x-12 sm:inset-x-24 h-[3px] bg-gradient-to-r from-transparent via-[#FF1E8E]/35 to-transparent blur-[3px]" />

        {/* Center Luxury Crest: flanking micro-dots + gold frame + pulsing neon diamond */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-3 bg-[#050505] px-4">
          <span className="w-6 sm:w-10 h-px bg-gradient-to-r from-transparent to-[#E5C27A]/70" />
          <span className="w-1 h-1 rounded-full bg-[#E5C27A]/80 shadow-[0_0_8px_#E5C27A]" />

          <div className="relative flex items-center justify-center w-5 h-5">
            {/* Expanding neon pulse wave */}
            <span className="animate-divider-ring absolute w-2.5 h-2.5 border border-[#FF66B2]/80" />
            {/* Outer champagne gold diamond frame */}
            <span className="absolute w-3.5 h-3.5 rotate-45 border border-[#E5C27A]/65 bg-[#050505]" />
            {/* Inner glowing neon pink diamond */}
            <span className="animate-divider-core relative w-2 h-2 bg-gradient-to-br from-[#FF8CE8] via-[#FF1E8E] to-[#E5C27A] block" />
          </div>

          <span className="w-1 h-1 rounded-full bg-[#E5C27A]/80 shadow-[0_0_8px_#E5C27A]" />
          <span className="w-6 sm:w-10 h-px bg-gradient-to-l from-transparent to-[#E5C27A]/70" />
        </div>
      </div>
    </div>
  )
}
