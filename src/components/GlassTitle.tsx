interface GlassTitleProps {
  text: string;
}

/**
 * Neon-green glass-tube title rendered as SVG so the lighting filter
 * (bevel + specular highlights) works consistently in every browser.
 */
export function GlassTitle({ text }: GlassTitleProps) {
  return (
    <h1 className="glass-title" aria-label={text}>
      <svg viewBox="0 0 560 150" role="img" aria-hidden="true" focusable="false">
        <defs>
          {/* Glass body: bright neon core fading to deep green toward the rim */}
          <linearGradient id="glass-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: "var(--c1)" }} stopOpacity="0.95" />
            <stop offset="35%" style={{ stopColor: "var(--c1)" }} stopOpacity="0.75" />
            <stop offset="65%" style={{ stopColor: "var(--c2)" }} stopOpacity="0.7" />
            <stop offset="100%" style={{ stopColor: "var(--c1)" }} stopOpacity="0.9" />
          </linearGradient>

          <filter id="glass-neon" x="-20%" y="-40%" width="140%" height="180%">
            {/* Rounded height map of the letters */}
            <feGaussianBlur in="SourceAlpha" stdDeviation="9" result="bump" />

            {/* Sharp specular highlights (the glossy streaks) */}
            <feSpecularLighting in="bump" surfaceScale="7" specularConstant="1.3"
              specularExponent="38" lightingColor="#ffffff" result="spec">
              <feDistantLight azimuth="235" elevation="48" />
            </feSpecularLighting>
            <feComposite in="spec" in2="SourceAlpha" operator="in" result="specIn" />

            {/* Dark glass rim: outline minus an eroded inner shape */}
            <feMorphology in="SourceAlpha" operator="erode" radius="2.2" result="inner" />
            <feComposite in="SourceAlpha" in2="inner" operator="out" result="rimMask" />
            <feFlood style={{ floodColor: "var(--c3)" }} floodOpacity="0.95" />
            <feComposite in2="rimMask" operator="in" result="rim" />

            {/* Inner refraction shadow along the lower edge */}
            <feOffset in="bump" dx="0" dy="-3" result="bumpUp" />
            <feComposite in="SourceAlpha" in2="bumpUp" operator="out" result="lowerEdge" />
            <feFlood style={{ floodColor: "var(--c3)" }} floodOpacity="0.85" />
            <feComposite in2="lowerEdge" operator="in" result="innerShade" />

            <feMerge>
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="innerShade" />
              <feMergeNode in="rim" />
              <feMergeNode in="specIn" />
            </feMerge>
          </filter>
        </defs>

        <text
          x="50%"
          y="52%"
          textAnchor="middle"
          dominantBaseline="middle"
          className="glass-title-text"
          fill="url(#glass-fill)"
          filter="url(#glass-neon)"
        >
          {text}
        </text>
      </svg>
    </h1>
  );
}
