export default function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full py-2 overflow-hidden bg-[#050505] select-none"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative flex items-center justify-center">
        {/* Base subtle hairline */}
        <div className="relative w-full h-px bg-gradient-to-r from-transparent via-white/15 to-transparent overflow-hidden">
          {/* Animated neon pink/champagne light beam */}
          <div className="animate-divider-beam absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FF1E8E] to-[#E5C27A] blur-[0.5px]" />
        </div>

        {/* Center minimal diamond ornament */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center bg-[#050505] px-3">
          <span className="w-2 h-2 rotate-45 bg-[#FF1E8E] shadow-[0_0_12px_#FF1E8E,0_0_24px_rgba(255,30,142,0.65)] block" />
        </div>
      </div>
    </div>
  )
}
