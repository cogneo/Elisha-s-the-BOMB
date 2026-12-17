import React from 'react';

interface MarkProps {
  className?: string;
}

/**
 * Primary Bomb with Twilight-Zone Chiseled "E" Monogram Vector Mark.
 * Flared wedge serifs and asymmetric crossbar echo the 1959 title-card lettering.
 */
export const BombEmblem: React.FC<MarkProps> = ({ className = 'w-24 h-24' }) => (
  <svg
    viewBox="0 0 120 132"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Curved braided fuse */}
    <path
      d="M66 32C69 20 79 13 92 14"
      stroke="currentColor"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
    {/* Dimension Yellow spark starburst + Spark Crimson core */}
    <path
      d="M99 5L99 23M90 14L108 14M93 8L105 20M105 8L93 20"
      stroke="#D9A72E"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <circle cx="99" cy="14" r="3.2" fill="#CE3E4A" />

    {/* Bomb neck collar */}
    <rect
      x="46"
      y="30"
      width="28"
      height="11"
     
      fill="currentColor"
    />
    {/* Outer spherical silhouette */}
    <circle cx="60" cy="80" r="42" fill="currentColor" />

    {/* Subtle stitch ring inside sphere */}
    <circle
      cx="60"
      cy="80"
      r="35"
      stroke="var(--bomb-knockout, #050608)"
      strokeOpacity="0.32"
      strokeWidth="1.4"
      strokeDasharray="3.5 4"
    />

    {/* Hand-cut Twilight Zone–inspired flared-wedge "E" knocked out in negative space */}
    <path
      d="M42 59 L77 57.5 L75.5 67.5 L69.5 65 L54.5 66 L54 75.5 L69 74.5 L69.5 81.5 L54 82.5 L54.5 92 L71 91.5 L78.5 89 L77.5 100 L42 99 L45.5 93 L45.5 65 Z"
      fill="var(--bomb-knockout, #050608)"
    />
  </svg>
);

export const BrandWordmark: React.FC<{
  className?: string;
  compact?: boolean;
  stacked?: boolean;
  bombHex?: string;
}> = ({
  className = '',
  compact = false,
  stacked = false,
  bombHex = '#D9A72E',
}) => {
  if (stacked) {
    return (
      <span className={`inline-flex flex-col items-start font-display leading-[0.88] select-none ${className}`}>
        <span className="text-3xl sm:text-4xl tracking-wide opacity-90 ml-4">
          Elisha&rsquo;s
        </span>
        <span className="text-5xl sm:text-7xl tracking-[0.04em]">
          the
        </span>
        <span
          className="text-6xl sm:text-8xl tracking-[0.1em] uppercase ml-6"
          style={{ color: bombHex }}
        >
          BOMB
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-baseline gap-1.5 font-display tracking-wide leading-none select-none ${className}`}>
      <span className={compact ? 'text-xl' : 'text-3xl sm:text-4xl'}>
        Elisha&rsquo;s
      </span>
      <span className={`opacity-85 ${compact ? 'text-base' : 'text-xl sm:text-2xl'}`}>
        the
      </span>
      <span
        className={`tracking-[0.08em] uppercase ${compact ? 'text-xl' : 'text-3xl sm:text-4xl'}`}
        style={{ color: bombHex }}
      >
        BOMB
      </span>
    </span>
  );
};

export const DepartmentIcon: React.FC<{ id: string; className?: string }> = ({
  id,
  className = 'w-14 h-14',
}) => {
  switch (id) {
    case 'fifth-dimension':
      // Tilted 4-panel Twilight Zone portal door over true hypnotic spiral
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
          <path d={SPIRAL_48} strokeOpacity="0.48" strokeWidth="1.3" />
          <g transform="rotate(-8 24 24)">
            <rect x="15" y="7" width="18" height="34" fill="#000000" stroke="currentColor" strokeWidth="1.8" />
            <rect x="18" y="10" width="5" height="11" strokeWidth="1.2" />
            <rect x="25" y="10" width="5" height="11" strokeWidth="1.2" />
            <rect x="18" y="24" width="5" height="13" strokeWidth="1.2" />
            <rect x="25" y="24" width="5" height="13" strokeWidth="1.2" />
            <line x1="12" y1="41" x2="36" y2="41" strokeWidth="2" />
            <circle cx="30" cy="22.5" r="1" fill="#D9A72E" stroke="none" />
          </g>
        </svg>
      );
    case 'zero-day':
      // Tilted E=mc2 + Saucer telemetry defense shield
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
          <polygon points="24,4 40,10 40,24 24,44 8,24 8,10" fill="#000000" stroke="currentColor" strokeWidth="1.7" />
          <g transform="rotate(-9 24 23)">
            <text x="12.5" y="26" fill="currentColor" stroke="none" fontSize="10.5" fontWeight="700" fontFamily="monospace">
              E=mc²
            </text>
          </g>
          <path d="M16 32h16" stroke="#D9A72E" strokeWidth="1.5" />
          <circle cx="15" cy="14" r="1" fill="currentColor" stroke="none" />
          <circle cx="33" cy="14" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'basting-bias':
      // Pendulum Clock dial + 241 + 3 1/2 stitch ticks
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
          <circle cx="24" cy="18" r="12" fill="#000000" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="24" cy="18" r="9" strokeDasharray="2 2.5" strokeOpacity="0.6" />
          <path d="M24 18V11M24 18l5 3" strokeWidth="1.8" />
          <circle cx="24" cy="18" r="1.5" fill="#D9A72E" stroke="none" />
          <line x1="24" y1="30" x2="29" y2="41" strokeWidth="1.6" />
          <circle cx="29.5" cy="42.5" r="3.2" fill="currentColor" fillOpacity="0.25" />
        </svg>
      );
    case 'studio-1959':
      // 1959 Ribbon Microphone centered in a concentric broadcast vortex
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
          <circle cx="24" cy="21" r="18" strokeOpacity="0.28" strokeDasharray="5 3" />
          <circle cx="24" cy="21" r="13" strokeOpacity="0.45" />
          <rect x="19" y="8" width="10" height="17" fill="#000000" stroke="currentColor" strokeWidth="1.7" />
          <line x1="19" y1="13" x2="29" y2="13" strokeOpacity="0.7" />
          <line x1="19" y1="17" x2="29" y2="17" strokeOpacity="0.7" />
          <line x1="19" y1="21" x2="29" y2="21" strokeOpacity="0.7" />
          <path d="M14 21v4h20v-4M24 25v16M16 41h16" strokeWidth="1.7" />
        </svg>
      );
    case 'peluche-cso':
      // Floating Twilight Zone All-Seeing Eye fused with Peluche's Siamese cat iris & ears
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
          <path d="M13 13l4-6 5 4h4l5-4 4 6" strokeOpacity="0.75" />
          <circle cx="24" cy="26" r="15" fill="#000000" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="24" cy="26" r="8" strokeOpacity="0.85" />
          <polygon points="24,19.5 26,26 24,32.5 22,26" fill="currentColor" stroke="none" />
          <path d="M15 15l2 3M24 11v3M33 15l-2 3" strokeOpacity="0.75" />
          <line x1="4" y1="25" x2="11" y2="26" strokeOpacity="0.55" />
          <line x1="37" y1="26" x2="44" y2="25" strokeOpacity="0.55" />
        </svg>
      );
    default:
      // Tilted 6-pane Twilight Zone window & flying saucer / bakery cloche
      return (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
          <g transform="rotate(-10 24 24)">
            <rect x="11" y="9" width="26" height="30" fill="#000000" stroke="currentColor" strokeWidth="1.7" />
            <line x1="24" y1="9" x2="24" y2="39" strokeWidth="1.3" />
            <line x1="11" y1="19" x2="37" y2="19" strokeWidth="1.3" />
            <line x1="11" y1="29" x2="37" y2="29" strokeWidth="1.3" />
          </g>
          <path d="M15 36h18l-2-6c-1-3-4-4-7-4s-6 1-7 4l-2 6z" fill="#000000" stroke="#D9A72E" strokeWidth="1.5" />
          <line x1="12" y1="36" x2="36" y2="36" stroke="#D9A72E" strokeWidth="1.7" />
        </svg>
      );
  }
};

/**
 * Subtle pitch-black 1959 Twilight Zone starfield & floating iconography backdrop for Hero stage.
 */
export const TwilightFloatingElements: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 600 520"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    {/* Crisp starfield specks */}
    {[
      [42, 38], [115, 72], [208, 28], [295, 64], [385, 34], [472, 82], [556, 46],
      [74, 152], [164, 198], [262, 134], [428, 174], [520, 142], [574, 224],
      [34, 276], [128, 310], [238, 268], [358, 294], [468, 318], [548, 356],
      [62, 418], [184, 444], [296, 408], [398, 462], [496, 428], [568, 488],
    ].map(([x, y], idx) => (
      <rect
        key={idx}
        x={x}
        y={y}
        width={idx % 3 === 0 ? 2.5 : 1.5}
        height={idx % 3 === 0 ? 2.5 : 1.5}
        fill={idx % 5 === 0 ? '#D9A72E' : '#F2EFE9'}
        fillOpacity={idx % 2 === 0 ? 0.45 : 0.25}
      />
    ))}

    {/* Top-left tilted 6-pane casement window (Image 1) */}
    <g transform="translate(36 42) rotate(-14)" stroke="#3478C6" strokeOpacity="0.28" strokeWidth="1.5">
      <rect x="0" y="0" width="76" height="96" />
      <line x1="38" y1="0" x2="38" y2="96" />
      <line x1="0" y1="32" x2="76" y2="32" />
      <line x1="0" y1="64" x2="76" y2="64" />
    </g>

    {/* Top-right floating 4-panel portal door (Images 1, 2, 4) */}
    <g transform="translate(465 38) rotate(12)" stroke="#D9A72E" strokeOpacity="0.28" strokeWidth="1.5">
      <rect x="0" y="0" width="64" height="114" />
      <rect x="10" y="10" width="18" height="38" />
      <rect x="36" y="10" width="18" height="38" />
      <rect x="10" y="58" width="18" height="44" />
      <rect x="36" y="58" width="18" height="44" />
      <line x1="-10" y1="114" x2="74" y2="114" strokeWidth="2" />
    </g>

    {/* Floating E=mc2 formula (Images 1, 2, 3) */}
    <g transform="translate(76 344) rotate(-18)" opacity="0.26">
      <text x="0" y="22" fill="#2A9262" fontSize="22" fontWeight="700" fontFamily="monospace">
        E=mc²
      </text>
    </g>

    {/* Bottom-right pendulum clock (Images 1, 2, 4) */}
    <g transform="translate(486 332) rotate(-7)" stroke="#CE3E4A" strokeOpacity="0.28" strokeWidth="1.5">
      <circle cx="32" cy="32" r="28" />
      <circle cx="32" cy="32" r="21" strokeDasharray="2 4" />
      <path d="M32 32V16M32 32l12 8" strokeWidth="1.8" />
      <line x1="32" y1="60" x2="20" y2="114" />
      <circle cx="18" cy="122" r="8" />
    </g>

    {/* Mid-bottom watchful eyeball (Images 1, 2, 3, 4) */}
    <g transform="translate(154 432)" stroke="#3478C6" strokeOpacity="0.24" strokeWidth="1.5">
      <circle cx="28" cy="28" r="22" />
      <circle cx="28" cy="28" r="11" />
      <circle cx="28" cy="28" r="4" fill="#D9A72E" fillOpacity="0.3" stroke="none" />
    </g>
  </svg>
);

/**
 * Six crisp graphic specimens directly adapted from the user's Twilight Zone reference artwork.
 */
export const TwilightElementSpecimen: React.FC<{
  kind: 'door' | 'eye' | 'clock' | 'emc2' | 'window' | 'saucer';
  className?: string;
}> = ({ kind, className = 'w-full h-28' }) => {
  switch (kind) {
    case 'door':
      return (
        <svg viewBox="0 0 320 110" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          {/* Iconic hypnotic ribbon spiral behind tilted portal door (Image 4) */}
          <path d={SPIRAL_RIBBON_110} fill="currentColor" fillOpacity="0.26" stroke="none" />
          <rect x="28" y="22" width="2" height="2" fill="currentColor" stroke="none" opacity="0.5" />
          <rect x="278" y="34" width="2" height="2" fill="currentColor" stroke="none" opacity="0.6" />
          <rect x="52" y="84" width="2" height="2" fill="currentColor" stroke="none" opacity="0.4" />
          <g transform="rotate(-7 160 55)">
            <rect x="136" y="14" width="48" height="82" fill="#000000" stroke="currentColor" strokeWidth="1.8" />
            <rect x="143" y="21" width="14" height="27" strokeWidth="1.2" />
            <rect x="163" y="21" width="14" height="27" strokeWidth="1.2" />
            <rect x="143" y="54" width="14" height="32" strokeWidth="1.2" />
            <rect x="163" y="54" width="14" height="32" strokeWidth="1.2" />
            <circle cx="173" cy="52" r="1.8" fill="#D9A72E" stroke="none" />
            <line x1="126" y1="96" x2="194" y2="96" strokeWidth="2.2" />
          </g>
        </svg>
      );
    case 'eye':
      return (
        <svg viewBox="0 0 320 110" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="38" y="28" width="2" height="2" fill="currentColor" stroke="none" opacity="0.45" />
          <rect x="262" y="76" width="2" height="2" fill="currentColor" stroke="none" opacity="0.5" />
          <circle cx="160" cy="55" r="34" fill="#000000" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="160" cy="55" r="19" strokeWidth="1.5" />
          <polygon points="160,40 165,55 160,70 155,55" fill="#D9A72E" stroke="none" />
          <path d="M132 30l6 8M146 22l3 8M160 19v8M174 22l-3 8M188 30l-6 8" strokeWidth="1.4" />
          <line x1="60" y1="55" x2="114" y2="55" strokeDasharray="3 4" strokeOpacity="0.45" />
          <line x1="206" y1="55" x2="260" y2="55" strokeDasharray="3 4" strokeOpacity="0.45" />
        </svg>
      );
    case 'clock':
      return (
        <svg viewBox="0 0 320 110" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <g transform="rotate(8 160 40)">
            <circle cx="160" cy="36" r="26" fill="#000000" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="160" cy="36" r="20" strokeDasharray="2 4" strokeOpacity="0.65" />
            <path d="M160 36V20M160 36l11 7" strokeWidth="2" />
            <circle cx="160" cy="36" r="2.2" fill="#D9A72E" stroke="none" />
            <line x1="160" y1="62" x2="146" y2="92" strokeWidth="1.6" />
            <circle cx="144" cy="96" r="7" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.6" />
          </g>
          <line x1="40" y1="96" x2="280" y2="96" strokeOpacity="0.2" />
        </svg>
      );
    case 'emc2':
      return (
        <svg viewBox="0 0 320 110" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="44" y="20" width="2" height="2" fill="currentColor" stroke="none" opacity="0.5" />
          <rect x="274" y="26" width="2" height="2" fill="currentColor" stroke="none" opacity="0.5" />
          <g transform="rotate(-11 160 55)">
            <rect x="78" y="26" width="164" height="58" fill="#000000" stroke="currentColor" strokeWidth="1.6" />
            <text x="160" y="64" textAnchor="middle" fill="currentColor" stroke="none" fontSize="28" fontWeight="700" fontFamily="monospace">
              E = mc²
            </text>
            <text x="160" y="79" textAnchor="middle" fill="#D9A72E" stroke="none" fontSize="9.5" fontFamily="monospace">
              241 + 3 ½ CALIBRATION
            </text>
          </g>
        </svg>
      );
    case 'window':
      return (
        <svg viewBox="0 0 320 110" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <g transform="rotate(-12 160 55)">
            <rect x="122" y="14" width="76" height="82" fill="#000000" stroke="currentColor" strokeWidth="1.8" />
            <line x1="160" y1="14" x2="160" y2="96" strokeWidth="1.3" />
            <line x1="122" y1="41" x2="198" y2="41" strokeWidth="1.3" />
            <line x1="122" y1="68" x2="198" y2="68" strokeWidth="1.3" />
            <line x1="122" y1="14" x2="198" y2="96" strokeOpacity="0.25" strokeDasharray="4 4" />
          </g>
          <rect x="64" y="26" width="2" height="2" fill="#D9A72E" stroke="none" />
          <rect x="248" y="80" width="2" height="2" fill="#D9A72E" stroke="none" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 320 110" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d={SPIRAL_RIBBON_110} fill="currentColor" fillOpacity="0.28" stroke="none" />
          {/* Flying saucer silhouette from Image 4 */}
          <ellipse cx="160" cy="56" rx="42" ry="9" fill="#000000" stroke="currentColor" strokeWidth="1.8" />
          <path d="M142 49c4-10 32-10 36 0" fill="#000000" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="144" cy="56" r="1.8" fill="#D9A72E" stroke="none" />
          <circle cx="160" cy="57" r="1.8" fill="#CE3E4A" stroke="none" />
          <circle cx="176" cy="56" r="1.8" fill="#3478C6" stroke="none" />
        </svg>
      );
  }
};

function buildSpiralStrokePath(cx: number, cy: number, turns: number, maxR: number, steps = 120): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = t * turns * Math.PI * 2;
    const r = t * maxR;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

function buildSpiralRibbonPath(cx: number, cy: number, turns: number, maxR: number, steps = 160): string {
  const outer: string[] = [];
  const inner: string[] = [];
  const gap = maxR / (turns * 2.15);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = t * turns * Math.PI * 2;
    const rOut = t * maxR;
    const rIn = Math.max(0, rOut - gap * (0.28 + 0.72 * t));
    const xo = cx + rOut * Math.cos(angle);
    const yo = cy + rOut * Math.sin(angle);
    const xi = cx + rIn * Math.cos(angle);
    const yi = cy + rIn * Math.sin(angle);
    outer.push(`${i === 0 ? 'M' : 'L'}${xo.toFixed(1)} ${yo.toFixed(1)}`);
    inner.unshift(`L${xi.toFixed(1)} ${yi.toFixed(1)}`);
  }
  return `${outer.join(' ')} ${inner.join(' ')} Z`;
}

const SPIRAL_48 = buildSpiralStrokePath(24, 24, 3.2, 21, 90);
const SPIRAL_RIBBON_110 = buildSpiralRibbonPath(160, 55, 4.2, 50, 140);
const SPIRAL_RIBBON_300 = buildSpiralRibbonPath(150, 150, 5.2, 144, 200);
const SPIRAL_STROKE_300 = buildSpiralStrokePath(150, 150, 5.2, 144, 180);

/**
 * Iconic 1959 Twilight Zone hypnotic Archimedes ribbon spiral for full-width band backdrops and motion demos.
 */
export const TwilightSpiral: React.FC<{
  className?: string;
  tilted?: boolean;
  spin?: boolean;
  variant?: 'ribbon' | 'stroke';
}> = ({ className = 'w-64 h-64', tilted = false, spin = false, variant = 'ribbon' }) => (
  <svg
    viewBox="0 0 300 300"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <g transform={tilted ? 'translate(150 150) rotate(-18) scale(1 0.74) translate(-150 -150)' : undefined}>
      <g className={spin ? 'animate-spiral-spin origin-center' : undefined} style={spin ? { transformOrigin: '150px 150px' } : undefined}>
        {variant === 'ribbon' ? (
          <>
            <path d={SPIRAL_RIBBON_300} fill="currentColor" />
            <path d={SPIRAL_STROKE_300} stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
          </>
        ) : (
          <path d={SPIRAL_STROKE_300} stroke="currentColor" strokeWidth="3.5" strokeLinecap="square" />
        )}
      </g>
    </g>
  </svg>
);

/**
 * Monochrome ink-and-crosshatch character portraits in the style of the Twilight Zone comic artwork.
 */
export const TwilightPortrait: React.FC<{
  character: 'serling' | 'bemis' | 'fedora' | 'masks';
  className?: string;
}> = ({ character, className = 'w-44 h-52' }) => {
  switch (character) {
    case 'serling':
      return (
        <svg viewBox="0 0 180 220" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" className={`pointer-events-none select-none ${className}`} aria-hidden="true">
          {/* Shoulders & Suit Lapels */}
          <path d="M16 218 L28 152 L66 138 L90 198 L114 138 L152 152 L164 218" fill="#000000" strokeWidth="2.4" />
          <path d="M64 140 L76 178 L90 202 L104 178 L116 140" strokeWidth="1.8" />
          {/* Checkered Tie */}
          <polygon points="84,148 96,148 99,204 90,214 81,204" fill="#000000" strokeWidth="1.6" />
          <path d="M83 160h14M82 172h16M82 184h16M83 196h14M90 148v64" strokeWidth="1" strokeOpacity="0.7" />
          {/* Face & Jaw */}
          <path d="M56 76 C56 122 70 140 90 142 C110 140 124 122 124 76 C124 46 110 34 90 34 C70 34 56 46 56 76 Z" fill="#000000" strokeWidth="2.4" />
          {/* Swept Hair */}
          <path d="M54 74 C48 48 64 24 92 22 C116 20 132 42 126 74 C122 54 106 46 90 48 C74 46 58 54 54 74 Z" fill="currentColor" fillOpacity="0.22" strokeWidth="2" />
          <path d="M68 34 L74 46M84 28 L88 44M102 28 L100 44M116 36 L110 48" strokeWidth="1.2" />
          {/* Brows, Eyes, Nose, Dry Smile */}
          <path d="M66 74 Q76 68 85 73M95 73 Q104 68 114 74" strokeWidth="2.2" />
          <ellipse cx="76" cy="82" rx="6" ry="3.2" strokeWidth="1.6" />
          <ellipse cx="104" cy="82" rx="6" ry="3.2" strokeWidth="1.6" />
          <circle cx="76" cy="82" r="2" fill="currentColor" stroke="none" />
          <circle cx="104" cy="82" r="2" fill="currentColor" stroke="none" />
          <path d="M90 80 L87 104 L95 106" strokeWidth="1.8" />
          <path d="M74 118 Q90 125 107 117" strokeWidth="2" />
          {/* Crosshatch Cheek & Neck Shading */}
          <path d="M62 94l6 8M65 102l6 8M118 94l-6 8M115 102l-6 8M74 134l-6 12M106 134l6 12" strokeWidth="1.1" strokeOpacity="0.7" />
        </svg>
      );
    case 'bemis':
      return (
        <svg viewBox="0 0 180 220" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" className={`pointer-events-none select-none ${className}`} aria-hidden="true">
          {/* Collar & Bow Tie */}
          <path d="M24 218 L38 158 L90 174 L142 158 L156 218" fill="#000000" strokeWidth="2.2" />
          <polygon points="72,162 90,171 72,180" fill="currentColor" fillOpacity="0.3" strokeWidth="1.6" />
          <polygon points="108,162 90,171 108,180" fill="currentColor" fillOpacity="0.3" strokeWidth="1.6" />
          <circle cx="90" cy="171" r="4" fill="#000000" strokeWidth="1.8" />
          {/* Head */}
          <path d="M54 84 C54 128 70 148 90 150 C110 148 126 128 126 84 C126 52 110 38 90 38 C70 38 54 52 54 84 Z" fill="#000000" strokeWidth="2.4" />
          {/* Messy Hair */}
          <path d="M54 78 C46 50 64 26 92 26 C120 26 134 50 126 78 C118 58 104 52 90 54 C76 52 62 58 54 78 Z" fill="currentColor" fillOpacity="0.25" strokeWidth="1.8" />
          {/* Iconic Thick Round Spectacles */}
          <circle cx="74" cy="92" r="15" strokeWidth="3.2" />
          <circle cx="106" cy="92" r="15" strokeWidth="3.2" />
          <line x1="89" y1="91" x2="91" y2="91" strokeWidth="3" />
          <line x1="55" y1="88" x2="59" y2="91" strokeWidth="2.4" />
          <line x1="121" y1="91" x2="125" y2="88" strokeWidth="2.4" />
          <circle cx="74" cy="92" r="2.6" fill="currentColor" stroke="none" />
          <circle cx="106" cy="92" r="2.6" fill="currentColor" stroke="none" />
          {/* Mustache & Worried Mouth */}
          <path d="M77 118 Q90 112 103 118" strokeWidth="2.2" />
          <path d="M81 127 Q90 124 99 127" strokeWidth="1.6" />
          {/* Ink Hatching */}
          <path d="M60 114l8 6M62 122l7 6M120 114l-8 6M118 122l-7 6" strokeWidth="1.1" strokeOpacity="0.65" />
        </svg>
      );
    case 'fedora':
      return (
        <svg viewBox="0 0 180 220" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" className={`pointer-events-none select-none ${className}`} aria-hidden="true">
          {/* Coat & Collar */}
          <path d="M18 218 L32 152 L66 138 L90 192 L114 138 L148 152 L162 218" fill="#000000" strokeWidth="2.4" />
          {/* Face */}
          <path d="M58 84 C58 124 72 142 90 144 C108 142 122 124 122 84" fill="#000000" strokeWidth="2.2" />
          {/* Classic Brim Fedora */}
          <path d="M40 74 Q90 62 140 74 Q90 82 40 74 Z" fill="#000000" strokeWidth="2.4" />
          <path d="M54 70 L62 28 Q90 20 118 28 L126 70" fill="#000000" strokeWidth="2.4" />
          <path d="M56 62 Q90 56 124 62" strokeWidth="4" />
          {/* Eyes, Mustache, Mystic Cup */}
          <path d="M68 88 L82 88M98 88 L112 88" strokeWidth="2" />
          <circle cx="75" cy="93" r="2.2" fill="currentColor" stroke="none" />
          <circle cx="105" cy="93" r="2.2" fill="currentColor" stroke="none" />
          <path d="M90 92 L88 109 L94 111" strokeWidth="1.6" />
          <path d="M76 120 Q90 116 104 120" strokeWidth="2.4" />
          <path d="M79 128 Q90 131 101 128" strokeWidth="1.5" />
          {/* Crosshatch */}
          <path d="M42 168l18 14M46 180l18 14M138 168l-18 14M134 180l-18 14" strokeWidth="1.2" strokeOpacity="0.6" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 180 220" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" className={`pointer-events-none select-none ${className}`} aria-hidden="true">
          {/* Two-character dramatic Twilight Mask & Observer bust */}
          <g transform="translate(-14, 18)">
            <path d="M44 82 C44 128 60 148 80 150 C100 148 116 128 116 82 C116 48 100 34 80 34 C60 34 44 48 44 82 Z" fill="#000000" strokeWidth="2.2" />
            <path d="M56 68 L74 74M104 68 L86 74" strokeWidth="2.6" />
            <ellipse cx="66" cy="84" rx="7" ry="4" strokeWidth="1.8" />
            <ellipse cx="94" cy="84" rx="7" ry="4" strokeWidth="1.8" />
            <path d="M62 114 Q80 132 98 112" strokeWidth="2.2" />
          </g>
          <g transform="translate(36, 48)">
            <path d="M52 78 C52 120 66 138 84 140 C102 138 116 120 116 78 C116 48 102 36 84 36 C66 36 52 48 52 78 Z" fill="#000000" strokeWidth="2.2" />
            <ellipse cx="72" cy="82" rx="5" ry="3.5" strokeWidth="1.6" />
            <ellipse cx="96" cy="82" rx="5" ry="3.5" strokeWidth="1.6" />
            <circle cx="72" cy="82" r="2" fill="currentColor" stroke="none" />
            <circle cx="96" cy="82" r="2" fill="currentColor" stroke="none" />
            <path d="M72 114 Q84 108 96 114" strokeWidth="1.8" />
            <path d="M56 96l8 6M58 104l7 6" strokeWidth="1.1" strokeOpacity="0.7" />
          </g>
        </svg>
      );
  }
};

export const StitchDivider: React.FC<{
  variant: 'running' | 'serger' | 'rule' | 'circuit';
  length?: 3 | 6 | 9;
  className?: string;
}> = ({ variant, length = 6, className = '' }) => {
  const width = length === 3 ? 260 : length === 6 ? 520 : 880;
  const height = 44;
  const cy = 22;

  if (variant === 'rule') {
    const gap = 16;
    return (
      <svg viewBox={`0 0 ${width} ${height}`} className={`w-full max-w-full h-11 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" aria-hidden="true">
        <line x1="8" y1={cy} x2={width / 2 - gap} y2={cy} />
        <line x1={width / 2 + gap} y1={cy} x2={width - 8} y2={cy} />
        <circle cx={width / 2} cy={cy} r="5" fill="#D9A72E" stroke="none" />
        <path d={`M${width / 2} ${cy - 10}V${cy - 6}M${width / 2} ${cy + 6}V${cy + 10}M${width / 2 - 10} ${cy}H${width / 2 - 6}M${width / 2 + 6} ${cy}H${width / 2 + 10}`} stroke="#D9A72E" strokeWidth="1.4" />
        {Array.from({ length: length - 1 }).map((_, idx) => {
          const offset = (idx + 1) * ((width / 2 - gap - 20) / length);
          return (
            <g key={idx}>
              <circle cx={width / 2 - gap - offset} cy={cy} r="1.8" fill="currentColor" stroke="none" opacity="0.6" />
              <circle cx={width / 2 + gap + offset} cy={cy} r="1.8" fill="currentColor" stroke="none" opacity="0.6" />
            </g>
          );
        })}
      </svg>
    );
  }

  if (variant === 'serger') {
    const waves = length * 3;
    const step = (width - 16) / waves;
    let d = `M8 ${cy}`;
    for (let i = 0; i < waves; i++) {
      const x1 = 8 + i * step + step * 0.5;
      const x2 = 8 + (i + 1) * step;
      const amp = i % 2 === 0 ? -9 : 9;
      d += ` Q${x1.toFixed(1)} ${cy + amp} ${x2.toFixed(1)} ${cy}`;
    }
    return (
      <svg viewBox={`0 0 ${width} ${height}`} className={`w-full max-w-full h-11 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" aria-hidden="true">
        <path d={d} />
        <line x1="8" y1={cy} x2={width - 8} y2={cy} strokeDasharray="4 6" opacity="0.45" />
        <circle cx={width / 2} cy={cy} r="3" fill="#CE3E4A" stroke="none" />
      </svg>
    );
  }

  if (variant === 'circuit') {
    const nodes = length;
    const seg = (width - 32) / nodes;
    return (
      <svg viewBox={`0 0 ${width} ${height}`} className={`w-full max-w-full h-11 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" aria-hidden="true">
        <line x1="16" y1={cy} x2={width - 16} y2={cy} strokeDasharray="1.5 6" strokeWidth="1.8" />
        {Array.from({ length: nodes }).map((_, i) => {
          const x = 16 + (i + 0.5) * seg;
          const isYellow = i === Math.floor(nodes / 2);
          return (
            <g key={i} className="animate-thread-sway">
              <line x1={x} y1={cy} x2={x} y2={i % 2 === 0 ? cy - 10 : cy + 10} strokeOpacity="0.6" />
              <circle cx={x} cy={i % 2 === 0 ? cy - 12 : cy + 12} r="2.8" fill={isYellow ? '#D9A72E' : '#3478C6'} stroke="none" />
            </g>
          );
        })}
      </svg>
    );
  }

  // running stitch
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={`w-full max-w-full h-11 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
      <line x1="10" y1={cy} x2={width - 10} y2={cy} strokeDasharray="12 8" />
      <circle cx={width / 2} cy={cy} r="3.2" fill="#2A9262" stroke="none" />
    </svg>
  );
};
