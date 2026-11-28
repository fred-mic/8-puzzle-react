interface GlassTitleProps {
  text: string;
}

/**
 * 3D extruded neon arcade marquee rendered as SVG so the layered bevel depth
 * and luminous neon bloom stay crisp across every browser and viewport size.
 */
export function GlassTitle({ text }: GlassTitleProps) {
  const displayText = text.toUpperCase();

  return (
    <h1 className="glass-title" aria-label={text}>
      <svg viewBox="0 0 640 124" role="img" aria-hidden="true" focusable="false">
        <defs>
          {/* Neon face gradient: bright cyan-white core to electric cyan & violet edge */}
          <linearGradient id="neon-title-face" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0ffff" />
            <stop offset="32%" stopColor="#67f8ff" />
            <stop offset="72%" stopColor="#00e5ff" />
            <stop offset="100%" stopColor="#7c5cff" />
          </linearGradient>

          {/* Neon outer frame rim stroke */}
          <linearGradient id="neon-title-stroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#00f5ff" />
            <stop offset="100%" stopColor="#ff2bd6" />
          </linearGradient>

          {/* Horizontal cyber rail accents */}
          <linearGradient id="rail-left" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00f5ff" stopOpacity="0" />
            <stop offset="100%" stopColor="#00f5ff" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="rail-right" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ff2bd6" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ff2bd6" stopOpacity="0" />
          </linearGradient>

          {/* Clean multi-pass neon glow filter */}
          <filter id="neon-marquee-glow" x="-15%" y="-35%" width="130%" height="170%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="tightGlow" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="wideGlow" />
            <feColorMatrix
              in="wideGlow"
              type="matrix"
              values="0 0 0 0 0
                      0 0.9 0 0 0.05
                      0 0 1 0 0.1
                      0 0 0 0.65 0"
              result="cyanBloom"
            />
            <feMerge>
              <feMergeNode in="cyanBloom" />
              <feMergeNode in="tightGlow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle arcade marquee side accent rails */}
        <line x1="12" y1="62" x2="64" y2="62" stroke="url(#rail-left)" strokeWidth="2" />
        <polygon points="74,62 68,57 62,62 68,67" fill="#00f5ff" opacity="0.95" />
        <line x1="576" y1="62" x2="628" y2="62" stroke="url(#rail-right)" strokeWidth="2" />
        <polygon points="566,62 572,57 578,62 572,67" fill="#ff2bd6" opacity="0.95" />

        {/* Stepped 3D extrusion layers (deepest to nearest) */}
        <text
          x="50%"
          y="53%"
          dx="0"
          dy="10"
          textAnchor="middle"
          dominantBaseline="middle"
          className="glass-title-text glass-title-extrude-far"
        >
          {displayText}
        </text>
        <text
          x="50%"
          y="53%"
          dx="0"
          dy="6.5"
          textAnchor="middle"
          dominantBaseline="middle"
          className="glass-title-text glass-title-extrude-mid"
        >
          {displayText}
        </text>
        <text
          x="50%"
          y="53%"
          dx="0"
          dy="3"
          textAnchor="middle"
          dominantBaseline="middle"
          className="glass-title-text glass-title-extrude-near"
        >
          {displayText}
        </text>

        {/* Glowing neon front face */}
        <text
          x="50%"
          y="53%"
          textAnchor="middle"
          dominantBaseline="middle"
          className="glass-title-text glass-title-face"
          fill="url(#neon-title-face)"
          stroke="url(#neon-title-stroke)"
          strokeWidth="1.6"
          paintOrder="stroke fill"
          filter="url(#neon-marquee-glow)"
        >
          {displayText}
        </text>
      </svg>
    </h1>
  );
}
