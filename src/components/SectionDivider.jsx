// Curved wave divider: the previous section ends with a sweeping curve
// and the next section begins with an opposite curve, joined by a glowing neon seam
export default function SectionDivider({ from = '#050505', to = '#0C0C11' }) {
  const topCurve = 'M0,88 C180,86 360,74 560,52 C760,30 1080,8 1440,8'
  const bottomCurve = 'M0,92 C360,92 680,70 880,48 C1080,26 1260,14 1440,12'

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-14 sm:h-24 -my-px select-none pointer-events-none overflow-hidden"
      style={{ backgroundColor: '#07070A' }}
    >
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <linearGradient id="dividerNeon" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#FF1E8E" stopOpacity="0" />
            <stop offset="35%" stopColor="#FF1E8E" stopOpacity="0.9" />
            <stop offset="65%" stopColor="#FF8CE8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#E5C27A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="dividerGold" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#E5C27A" stopOpacity="0" />
            <stop offset="50%" stopColor="#E5C27A" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#FF1E8E" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* End of previous section */}
        <path d={`M0,0 L1440,0 L1440,8 C1080,8 760,30 560,52 C360,74 180,86 0,88 Z`} fill={from} />

        {/* Start of next section */}
        <path d={`M0,100 L1440,100 L1440,12 C1260,14 1080,26 880,48 C680,70 360,92 0,92 Z`} fill={to} />

        {/* Soft glow under seams */}
        <path
          d={topCurve}
          fill="none"
          stroke="#FF1E8E"
          strokeOpacity="0.25"
          strokeWidth="6"
          vectorEffect="non-scaling-stroke"
          style={{ filter: 'blur(4px)' }}
        />

        {/* Static hairlines */}
        <path
          d={topCurve}
          fill="none"
          stroke="url(#dividerNeon)"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={bottomCurve}
          fill="none"
          stroke="url(#dividerGold)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />

        {/* Animated traveling light pulses */}
        <path
          d={topCurve}
          fill="none"
          stroke="#FF8CE8"
          strokeWidth="2"
          strokeLinecap="round"
          pathLength="100"
          vectorEffect="non-scaling-stroke"
          className="animate-divider-flow"
        />
        <path
          d={bottomCurve}
          fill="none"
          stroke="#E5C27A"
          strokeWidth="1.6"
          strokeLinecap="round"
          pathLength="100"
          vectorEffect="non-scaling-stroke"
          className="animate-divider-flow-reverse"
        />
      </svg>
    </div>
  )
}
