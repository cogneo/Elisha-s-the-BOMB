import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { BombEmblem, BrandWordmark, DepartmentIcon, TwilightPortrait, TwilightSpiral } from './BrandMarks';
import {
  COLOR_FAMILIES,
  COLOR_HARMONIES,
  COLOR_MAP,
  CONCEPT_D_WORLDS,
  TYPE_SCALE,
  getBestInk,
  getContrastRatio,
  getRgbString,
  getWcagGrade,
} from '../data/brandData';

interface IdentityAndTypeProps {
  onToast: (msg: string, whisper?: boolean) => void;
}

const LOGO_SURFACES = [
  { name: 'Pitch Black', hex: '#000000' },
  { name: 'Void Black', hex: '#050608' },
  { name: 'Obsidian Surface', hex: '#0D0F14' },
  { name: 'Twilight Blue', hex: '#3478C6' },
  { name: 'Atelier Green', hex: '#2A9262' },
  { name: 'Spark Crimson', hex: '#CE3E4A' },
];

const LOGO_INKS = [
  { name: 'Broadcast Bone', hex: '#F2EFE9' },
  { name: 'Dimension Yellow', hex: '#D9A72E' },
  { name: 'Twilight Blue', hex: '#3478C6' },
  { name: 'Pitch Black', hex: '#000000' },
];

const DO_DONT_ITEMS = [
  { ok: true, title: 'Primary on Pitch Black', desc: 'Bone, Yellow, Blue, Green, or Red on deep black.', bg: '#000000', fg: '#D9A72E', extra: '' },
  { ok: true, title: 'Bone on Obsidian', desc: 'Crisp monochrome silhouette with gold-spark fuse.', bg: '#0D0F14', fg: '#F2EFE9', extra: '' },
  { ok: true, title: 'Keep clear space', desc: 'At least x (the bomb sphere radius) clear on every side.', bg: '#050608', fg: '#3478C6', extra: '' },
  { ok: true, title: 'Solid scrim backdrops', desc: 'Place over pure black gradients with >= 4.5:1 separation.', bg: 'linear-gradient(135deg, #000000, #0D0F14)', fg: '#2A9262', extra: '' },
  { ok: false, title: 'Stretch or squash', desc: 'Always scale the Bomb and flared "E" proportionally.', bg: '#050608', fg: '#F2EFE9', transform: 'scaleX(1.55)' },
  { ok: false, title: 'Tilt or invert', desc: 'The bomb stands upright with the fuse sparking top right.', bg: '#050608', fg: '#F2EFE9', transform: 'rotate(-26deg)' },
  { ok: false, title: 'Harsh neon outer glow', desc: 'Never wrap the mid-century silhouette in bright laser blur.', bg: '#000000', fg: '#F2EFE9', filter: 'drop-shadow(0 0 12px #00ffcc)' },
  { ok: false, title: 'Black-on-black ink', desc: 'Never place Pitch Black ink directly onto Void Black.', bg: '#050608', fg: '#000000', extra: '' },
];

export const IdentityAndType: React.FC<IdentityAndTypeProps> = ({ onToast }) => {
  const [surfIdx, setSurfIdx] = useState(0);
  const [inkIdx, setInkIdx] = useState(1);

  const [ttFont, setTtFont] = useState<'display' | 'quote' | 'body' | 'mono'>('display');
  const [ttSize, setTtSize] = useState(52);
  const [ttLightPaper, setTtLightPaper] = useState(false);
  const [ttSample, setTtSample] = useState("Submitted for your approval: Elisha's the BOMB.");
  const [copiedCss, setCopiedCss] = useState(false);

  const surf = LOGO_SURFACES[surfIdx];
  const ink = LOGO_INKS[inkIdx];
  const logoRatio = getContrastRatio(surf.hex, ink.hex);
  const logoApproved = logoRatio >= 3;

  const copyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      onToast(`Copied ${hex} to clipboard`);
    } catch {
      onToast(`Hex: ${hex}`);
    }
  };

  const copyTokensCss = async () => {
    const css = `@font-face {\n  font-family: 'TwyliteZone';\n  src: url('/fonts/twilight-zone.ttf') format('truetype');\n  font-display: swap;\n}\n\n:root {\n  --font-display: 'TwyliteZone', Georgia, serif;\n  --font-body: 'DM Sans', system-ui, sans-serif;\n  --font-mono: 'JetBrains Mono', monospace;\n  --black-void: #050608;\n  --blue-primary: #3478C6;\n  --green-primary: #2A9262;\n  --red-primary: #CE3E4A;\n  --yellow-highlight: #D9A72E;\n}`;
    try {
      await navigator.clipboard.writeText(css);
      setCopiedCss(true);
      setTimeout(() => setCopiedCss(false), 1800);
      onToast('Copied theme & font CSS tokens');
    } catch {
      onToast('Select and copy the CSS block manually');
    }
  };

  const textRefs = [
    { name: 'Broadcast Bone', hex: '#F2EFE9' },
    { name: 'Dimension Yellow', hex: '#D9A72E' },
    { name: 'Pitch Black', hex: '#000000' },
  ];

  return (
    <>
      {/* ================= 03 LOGO SYSTEM ================= */}
      <section
        id="logo"
        aria-labelledby="h-logo"
        className="chapter-band py-14 lg:py-24 px-5 sm:px-8 lg:px-12 bg-[var(--band-alt)]"
      >
        <div className="max-w-[1160px] mx-auto">
          <div className="flex items-baseline gap-5 mb-10">
            <span className="font-display text-5xl sm:text-6xl text-[#D9A72E] leading-none">
              03
            </span>
            <div>
              <h2 id="h-logo" className="font-display text-3xl sm:text-5xl text-[#CE3E4A]">
                Logo system
              </h2>
              <p className="text-[var(--ink-soft)] mt-1">
                Inspired by 1959 <em>Twilight Zone</em> flared-wedge lettering, pairing the Bomb-&ldquo;E&rdquo; emblem with stacked &amp; horizontal wordmarks.
              </p>
            </div>
          </div>

          {/* Lockups */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] gap-5">
            <div className="border border-[var(--line)] bg-[var(--surface)] p-6 flex flex-col justify-between gap-4">
              <div
                className="relative overflow-hidden min-h-[260px] bg-black text-[#F2EFE9] border border-white/10 grid place-items-center p-6"
                style={{ '--bomb-knockout': '#000000' } as React.CSSProperties}
              >
                <TwilightSpiral
                  spin
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 text-[#3478C6]/22"
                />
                <svg
                  viewBox="0 0 320 220"
                  className="absolute inset-0 w-full h-full pointer-events-none opacity-30"
                  fill="none"
                  aria-hidden="true"
                >
                  <g transform="rotate(-6 160 110)" stroke="#F2EFE9" strokeWidth="1.6">
                    <rect x="108" y="18" width="104" height="184" fill="#000000" fillOpacity="0.65" />
                    <rect x="120" y="30" width="34" height="62" strokeOpacity="0.7" />
                    <rect x="166" y="30" width="34" height="62" strokeOpacity="0.7" />
                    <rect x="120" y="108" width="34" height="76" strokeOpacity="0.7" />
                    <rect x="166" y="108" width="34" height="76" strokeOpacity="0.7" />
                  </g>
                </svg>
                <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6">
                  <BombEmblem className="w-24 h-28 text-[#3478C6] shrink-0" />
                  <BrandWordmark stacked className="text-[#F2EFE9]" bombHex="#D9A72E" />
                </div>
              </div>
              <div className="flex flex-wrap justify-between gap-2 text-xs text-[var(--ink-soft)]">
                <strong className="font-semibold text-[var(--ink)]">Stacked Twilight Zone lockup</strong>
                <span>Portal Door frame · Bone &amp; Yellow wordmark on Pitch Black</span>
              </div>
            </div>

            <div className="border border-[var(--line)] bg-[var(--surface)] p-6 flex flex-col justify-between gap-4">
              <div
                className="min-h-[260px] bg-[#050608] text-[#F2EFE9] border border-white/10 grid place-items-center p-6"
                style={{ '--bomb-knockout': '#050608' } as React.CSSProperties}
              >
                <div className="flex flex-wrap items-center justify-center gap-5">
                  <BombEmblem className="w-20 h-24 text-[#D9A72E]" />
                  <BrandWordmark className="text-[#F2EFE9]" bombHex="#CE3E4A" />
                </div>
              </div>
              <div className="flex flex-wrap justify-between gap-2 text-xs text-[var(--ink-soft)]">
                <strong className="font-semibold text-[var(--ink)]">Horizontal broadcast lockup</strong>
                <span>Dimension Yellow mark · Crimson &amp; Bone wordmark</span>
              </div>
            </div>
          </div>

          {/* Surface & Ink Switcher */}
          <h3 className="font-display text-2xl sm:text-3xl text-[#2A9262] mt-12 mb-1">
            Surface &amp; ink switcher
          </h3>
          <p className="text-sm text-[var(--ink-soft)] mb-5">
            Test every approved black ground and primary accent pair. Combinations below 3:1 contrast are blocked.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-5 items-stretch">
            <div
              className={`min-h-[340px] p-8 flex flex-col items-center justify-center gap-6 relative border border-[var(--line)] transition-colors duration-300 ${
                logoApproved ? '' : 'opacity-65'
              }`}
              style={{
                backgroundColor: surf.hex,
                color: ink.hex,
                '--bomb-knockout': surf.hex,
              } as React.CSSProperties}
            >
              <div className="absolute top-4 inset-x-4 flex flex-wrap justify-between gap-2 text-xs font-semibold">
                <span className="px-3 py-1 bg-black/80 text-[#F2EFE9] border border-white/15">
                  {ink.name} on {surf.name}
                </span>
                <span
                  className={`px-3 py-1 ${
                    logoApproved
                      ? 'bg-[#2A9262] text-[#F2EFE9]'
                      : 'bg-[#CE3E4A] text-[#F2EFE9]'
                  }`}
                >
                  {logoRatio.toFixed(1)}:1 · {logoApproved ? 'Approved' : 'Blocked (<3:1)'}
                </span>
              </div>
              <BombEmblem className="w-28 h-32" />
              <div className="flex items-center gap-3">
                <BombEmblem className="w-10 h-12" />
                <BrandWordmark bombHex={ink.hex === '#000000' ? '#000000' : '#D9A72E'} />
              </div>
            </div>

            <div className="border border-[var(--line)] bg-[var(--surface)] p-6 space-y-5">
              <div>
                <span className="text-xs uppercase tracking-widest font-semibold text-[var(--ink-soft)] block mb-2.5">
                  Surface
                </span>
                <div className="flex flex-wrap gap-2">
                  {LOGO_SURFACES.map((s, i) => (
                    <button
                      key={s.name}
                      type="button"
                      onClick={() => setSurfIdx(i)}
                      aria-pressed={i === surfIdx}
                      className={`inline-flex items-center gap-2 min-h-[40px] px-3 border text-xs font-medium cursor-pointer transition-colors ${
                        i === surfIdx
                          ? 'border-[#D9A72E] bg-black font-semibold text-[#F2EFE9]'
                          : 'border-[var(--line)] hover:border-[var(--ink-soft)]'
                      }`}
                    >
                      <span className="w-4 h-4 border border-white/25" style={{ backgroundColor: s.hex }} />
                      {s.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs uppercase tracking-widest font-semibold text-[var(--ink-soft)] block mb-2.5">
                  Ink
                </span>
                <div className="flex flex-wrap gap-2">
                  {LOGO_INKS.map((k, i) => (
                    <button
                      key={k.name}
                      type="button"
                      onClick={() => setInkIdx(i)}
                      aria-pressed={i === inkIdx}
                      className={`inline-flex items-center gap-2 min-h-[40px] px-3 border text-xs font-medium cursor-pointer transition-colors ${
                        i === inkIdx
                          ? 'border-[#D9A72E] bg-black font-semibold text-[#F2EFE9]'
                          : 'border-[var(--line)] hover:border-[var(--ink-soft)]'
                      }`}
                    >
                      <span className="w-4 h-4 border border-white/25" style={{ backgroundColor: k.hex }} />
                      {k.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs uppercase tracking-widest font-semibold text-[var(--ink-soft)] block mb-2.5">
                  Compatibility matrix
                </span>
                <div className="grid grid-cols-[auto_repeat(4,minmax(0,1fr))] gap-1.5 items-center text-[11px]">
                  <span />
                  {LOGO_INKS.map((k) => (
                    <span key={k.name} className="text-center font-semibold text-[var(--ink-soft)] truncate">
                      {k.name.split(' ')[1] || k.name}
                    </span>
                  ))}
                  {LOGO_SURFACES.map((s, si) => (
                    <React.Fragment key={s.name}>
                      <span className="font-medium text-[var(--ink-soft)] pr-1 truncate">
                        {s.name.split(' ')[0]}
                      </span>
                      {LOGO_INKS.map((k, ki) => {
                        const ok = getContrastRatio(s.hex, k.hex) >= 3;
                        const selected = si === surfIdx && ki === inkIdx;
                        return (
                          <button
                            key={k.name}
                            type="button"
                            onClick={() => {
                              setSurfIdx(si);
                              setInkIdx(ki);
                            }}
                            aria-label={`${k.name} on ${s.name}${ok ? '' : ' (blocked)'}`}
                            className={`relative h-9 grid place-items-center cursor-pointer border-2 ${
                              selected ? 'border-[#D9A72E]' : 'border-white/10'
                            }`}
                            style={{
                              backgroundColor: s.hex,
                              color: k.hex,
                              '--bomb-knockout': s.hex,
                            } as React.CSSProperties}
                          >
                            <BombEmblem className="w-5 h-6" />
                            {!ok && (
                              <span
                                className="absolute inset-0 pointer-events-none"
                                style={{
                                  background:
                                    'linear-gradient(to top right, transparent 46%, #CE3E4A 46%, #CE3E4A 54%, transparent 54%)',
                                }}
                              />
                            )}
                          </button>
                        );
                      })}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Clear Space & Minimum Size */}
          <h3 className="font-display text-2xl sm:text-3xl text-[#3478C6] mt-12 mb-4">
            Clear space &amp; minimum size
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-black p-8 grid place-items-center border border-[var(--line)]">
              <div
                className="relative p-10 border border-dashed border-[#CE3E4A]"
                style={{ '--bomb-knockout': '#000000' } as React.CSSProperties}
              >
                <span className="absolute top-2 left-1/2 -translate-x-1/2 text-xs font-mono-tabular font-semibold text-[#D9A72E]">
                  x (sphere radius)
                </span>
                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs font-mono-tabular font-semibold text-[#D9A72E]">
                  x
                </span>
                <BombEmblem className="w-28 h-32 text-[#3478C6]" />
              </div>
            </div>
            <div className="relative overflow-hidden border border-[var(--line)] bg-[var(--surface)] p-6">
              <TwilightPortrait
                character="fedora"
                className="absolute -right-4 -bottom-4 w-40 h-48 text-[#3478C6]/15"
              />
              <div className="relative z-10">
                <p className="text-sm text-[var(--ink-soft)] mb-4">
                  Maintain clear space equal to <strong className="text-[#D9A72E]">x</strong> (the radius of the Bomb sphere) on all four sides. Never crowd headlines or Peluche sprites inside the safe zone.
                </p>
                <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[var(--line)] text-xs text-[#D9A72E]">
                    <th className="py-2 text-left">Artwork</th>
                    <th className="py-2 text-left">Digital min.</th>
                    <th className="py-2 text-left">Print min.</th>
                  </tr>
                </thead>
                <tbody className="font-mono-tabular text-xs sm:text-sm">
                  <tr className="border-b border-[var(--line)]">
                    <td className="py-2.5 font-body font-medium">Bomb Emblem alone</td>
                    <td className="py-2.5">32 px</td>
                    <td className="py-2.5">12 mm</td>
                  </tr>
                  <tr className="border-b border-[var(--line)]">
                    <td className="py-2.5 font-body font-medium">Wordmark alone</td>
                    <td className="py-2.5">120 px</td>
                    <td className="py-2.5">30 mm</td>
                  </tr>
                  <tr className="border-b border-[var(--line)]">
                    <td className="py-2.5 font-body font-medium">Stacked / Horizontal lockup</td>
                    <td className="py-2.5">160 px</td>
                    <td className="py-2.5">40 mm</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-body font-medium">Favicon / Browser tab</td>
                    <td className="py-2.5">16 px+</td>
                    <td className="py-2.5">n/a</td>
                  </tr>
                </tbody>
              </table>
              </div>
            </div>
          </div>

          {/* Do & Don't */}
          <h3 className="font-display text-2xl sm:text-3xl text-[#D9A72E] mt-12 mb-4">
            Do &amp; don&rsquo;t
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {DO_DONT_ITEMS.map((item) => (
              <figure
                key={item.title}
                className="border border-[var(--line)] bg-[var(--surface)] overflow-hidden"
              >
                <div
                  className="h-32 grid place-items-center relative overflow-hidden"
                  style={{
                    background: item.bg,
                    color: item.fg,
                    '--bomb-knockout': item.bg.startsWith('#') ? item.bg : '#000000',
                  } as React.CSSProperties}
                >
                  <div
                    style={{
                      transform: item.transform,
                      filter: item.filter,
                    }}
                  >
                    <BombEmblem className="w-16 h-20" />
                  </div>
                  {!item.ok && (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(to top right, transparent 48.5%, rgba(206,62,74,0.85) 48.5%, rgba(206,62,74,0.85) 51.5%, transparent 51.5%)',
                      }}
                    />
                  )}
                </div>
                <figcaption className="p-3.5 text-xs leading-relaxed">
                  <strong
                    className={`block uppercase tracking-wider font-semibold mb-1 ${
                      item.ok ? 'text-[#2A9262]' : 'text-[#CE3E4A]'
                    }`}
                  >
                    {item.ok ? '✓ Do' : '✕ Don’t'}
                  </strong>
                  <span className="font-medium text-[var(--ink)]">{item.title}.</span>{' '}
                  <span className="text-[var(--ink-soft)]">{item.desc}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 04 COLOUR PALETTE ================= */}
      <section
        id="color"
        aria-labelledby="h-color"
        className="chapter-band py-14 lg:py-24 px-5 sm:px-8 lg:px-12 bg-[var(--bg)] border-t border-[var(--line)]"
      >
        <div className="max-w-[1160px] mx-auto">
          <div className="flex items-baseline gap-5 mb-10">
            <span className="font-display text-5xl sm:text-6xl text-[#D9A72E] leading-none">
              04
            </span>
            <div>
              <h2 id="h-color" className="font-display text-3xl sm:text-5xl text-[#2A9262]">
                Official colour palette
              </h2>
              <p className="text-[var(--ink-soft)] mt-1">
                All-black stage surfaces paired with balanced mid-tone primary headings: 1 Blue, 1 Green, 1 Red, and 1 Yellow Highlight. Click any swatch to copy.
              </p>
            </div>
          </div>

          <div className="space-y-10">
            {COLOR_FAMILIES.map((fam) => (
              <div key={fam.name}>
                <div className="flex flex-wrap items-baseline gap-3 mb-4">
                  <h3 className="font-display text-2xl text-[#D9A72E]">{fam.name}</h3>
                  <span className="text-sm text-[var(--ink-soft)]">{fam.description}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {fam.colors.map((c) => {
                    const rBlack = getContrastRatio(c.hex, '#050608');
                    const rBone = getContrastRatio(c.hex, '#F2EFE9');
                    const gBlack = getWcagGrade(rBlack);
                    const gBone = getWcagGrade(rBone);
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => copyHex(c.hex)}
                        className="text-left border border-[var(--line)] bg-[var(--surface)] overflow-hidden hover:-translate-y-0.5 hover:border-[#D9A72E] transition-all cursor-pointer group"
                      >
                        <div
                          className="h-28 p-4 flex flex-col justify-between border-b border-white/10"
                          style={{ backgroundColor: c.hex, color: getBestInk(c.hex) }}
                        >
                          <span className="text-xs font-medium opacity-80">{fam.name.split(' ')[0]}</span>
                          <span className="font-display text-2xl">{c.name}</span>
                        </div>
                        <div className="p-4 space-y-2.5">
                          <div className="flex items-center justify-between font-mono-tabular text-xs">
                            <strong className="text-[#D9A72E]">{c.hex}</strong>
                            <span className="text-[var(--ink-soft)]">RGB {getRgbString(c.hex)}</span>
                          </div>
                          <p className="text-xs text-[var(--ink-soft)] leading-relaxed min-h-[3rem]">
                            {c.role}
                          </p>
                          <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-medium text-[var(--ink-soft)] border-t border-[var(--line)]">
                            <span>
                              on Black {rBlack.toFixed(1)}:1 ·{' '}
                              <strong className={gBlack.tier === 'pass' ? 'text-[#2A9262]' : ''}>
                                {gBlack.label}
                              </strong>
                            </span>
                            <span aria-hidden="true">/</span>
                            <span>
                              on Bone {rBone.toFixed(1)}:1 ·{' '}
                              <strong className={gBone.tier === 'pass' ? 'text-[#3478C6]' : ''}>
                                {gBone.label}
                              </strong>
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Harmonies */}
          <h3 className="font-display text-2xl sm:text-3xl text-[#3478C6] mt-14 mb-2">
            Colour harmonies
          </h3>
          <p className="text-sm text-[var(--ink-soft)] mb-5">
            Balanced black dominance punctuated by focused mid-tone Blue, Green, Red, and Yellow highlights.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {COLOR_HARMONIES.map((h) => (
              <div key={h.name} className="border border-[var(--line)] bg-[var(--surface)] overflow-hidden">
                <div className="grid grid-cols-[2.2fr_1fr_1fr_1fr] h-28 border-b border-white/10">
                  {h.colors.map((cn, idx) => (
                    <div
                      key={cn}
                      className="p-3 flex items-end font-display text-sm"
                      style={{ backgroundColor: COLOR_MAP[cn], color: getBestInk(COLOR_MAP[cn]) }}
                    >
                      {idx === 0 ? cn : ''}
                    </div>
                  ))}
                </div>
                <div className="p-5">
                  <h4 className="font-display text-xl text-[#D9A72E] mb-1">{h.name}</h4>
                  <p className="text-sm text-[var(--ink-soft)] leading-relaxed">{h.note}</p>
                  <p className="text-xs font-medium text-[var(--ink-soft)] mt-3">
                    {h.colors.join(' · ')}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Every color as background */}
          <h3 className="font-display text-2xl sm:text-3xl text-[#CE3E4A] mt-14 mb-2">
            Every colour as a surface
          </h3>
          <p className="text-sm text-[var(--ink-soft)] mb-5">
            Verified text inks for each surface color (4.5:1+ for body text, 3:1+ for display headlines).
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COLOR_FAMILIES.flatMap((f) => f.colors).map((c) => {
              const passing = textRefs
                .filter((t) => t.hex !== c.hex)
                .map((t) => ({ ...t, r: getContrastRatio(c.hex, t.hex) }))
                .filter((t) => t.r >= 3)
                .sort((a, b) => b.r - a.r);
              const best = passing[0];
              return (
                <div
                  key={c.name}
                  className="p-5 min-h-[140px] flex flex-col justify-between border border-white/15"
                  style={{ backgroundColor: c.hex, color: best?.hex || '#F2EFE9' }}
                >
                  <div>
                    <span className="text-[11px] uppercase tracking-widest font-semibold opacity-80 block">
                      {best && best.r < 4.5 ? 'Large Text Only' : 'Surface'}
                    </span>
                    <strong className="font-display text-2xl">{c.name}</strong>
                  </div>
                  <div className="space-y-1 mt-3 text-xs font-medium">
                    {passing.map((p) => (
                      <div key={p.name} style={{ color: p.hex }}>
                        <span className="font-display text-base mr-2">Aa</span>
                        {p.name.split(' ')[1] || p.name} ({p.r.toFixed(1)}:1)
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Spotlight Yellow Highlight Callout on Pitch Black */}
      <section className="relative overflow-hidden py-14 lg:py-20 px-5 sm:px-8 lg:px-12 bg-black border-t border-[var(--line)]">
        <TwilightSpiral
          tilted
          spin
          className="absolute -right-12 top-1/2 -translate-y-1/2 w-[380px] h-[380px] text-[#D9A72E]/18"
        />
        <div className="relative z-10 max-w-[1160px] mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#D9A72E] mb-3">
            Yellow Highlight Standard · Dimension Yellow #D9A72E on Pitch Black #000000
          </p>
          <p className="font-display text-3xl sm:text-5xl leading-tight max-w-[26ch] text-[#D9A72E]">
            Balanced mid-tone warmth—illuminating black broadcast silence without neon glare.
          </p>
          <p className="text-sm sm:text-base mt-3 text-[#B4AFA6] max-w-[60ch]">
            Dimension Yellow delivers 8.9:1 contrast on Void Black and anchors active chapter indicators, spotlight buttons, and focus outlines.
          </p>
        </div>
      </section>

      {/* ================= 05 THE 6 CONCEPT D WORLDS ================= */}
      <section
        id="worlds"
        aria-labelledby="h-worlds"
        className="chapter-band py-14 lg:py-24 px-5 sm:px-8 lg:px-12 bg-[var(--band-alt)] border-t border-[var(--line)]"
      >
        <div className="max-w-[1160px] mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-soft)] mb-6">
            <span>Chapter 05 · Thematic Pillars</span>
            <span className="font-mono-tabular text-[#2A9262]">All-Black Cards · Primary Pillars</span>
          </div>
          <div className="flex items-baseline gap-5 mb-10">
            <span className="font-display text-5xl sm:text-6xl text-[#2A9262] leading-none">
              05
            </span>
            <div>
              <h2 id="h-worlds" className="font-display text-3xl sm:text-5xl text-[#F2EFE9]">
                The six Concept D worlds
              </h2>
              <p className="text-[var(--ink-soft)] mt-1">
                Every page weaves together Elisha&rsquo;s six signature interests using Pitch Black stages and primary Blue, Green, Red, and Yellow headings.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CONCEPT_D_WORLDS.map((w) => {
              const pHex = COLOR_MAP[w.primary];
              const sHex = COLOR_MAP[w.secondary];
              return (
                <article
                  key={w.id}
                  className="overflow-hidden bg-[var(--surface)] text-[var(--ink)] flex flex-col border border-[var(--line)]"
                >
                  <div
                    className="h-36 grid place-items-center bg-black border-b border-[var(--line)]"
                    style={{ color: pHex }}
                  >
                    <DepartmentIcon id={w.id} className="w-16 h-16" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-display text-2xl" style={{ color: pHex }}>
                      {w.name}
                    </h3>
                    <p className="font-display text-base text-[#D9A72E] mb-3">
                      {w.subtitle}
                    </p>
                    <p className="text-sm text-[var(--ink-soft)] leading-relaxed mb-4">
                      {w.description}
                    </p>
                    <div className="mt-auto pt-3 border-t border-[var(--line)] flex items-center gap-4 text-xs font-medium text-[var(--ink-soft)]">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-3 h-3 border border-white/20" style={{ backgroundColor: pHex }} />
                        {w.primary}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-3 h-3 border border-white/20" style={{ backgroundColor: sHex }} />
                        {w.secondary}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 06 TYPOGRAPHY SYSTEM ================= */}
      <section
        id="type"
        aria-labelledby="h-type"
        className="chapter-band py-14 lg:py-24 px-5 sm:px-8 lg:px-12 bg-[var(--bg)] border-t border-[var(--line)]"
      >
        <div className="max-w-[1160px] mx-auto">
          <div className="flex items-baseline gap-5 mb-10">
            <span className="font-display text-5xl sm:text-6xl text-[#3478C6] leading-none">
              06
            </span>
            <div>
              <h2 id="h-type" className="font-display text-3xl sm:text-5xl text-[#D9A72E]">
                Typography system
              </h2>
              <p className="text-[var(--ink-soft)] mt-1">
                2+1 Font Discipline: <strong>TwyliteZone</strong> (custom TrueType) for Twilight Zone headings &amp; logo, <strong>DM Sans</strong> for clean UI copy, <strong>JetBrains Mono</strong> for cyber specs.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="border border-[var(--line)] bg-[var(--surface)] p-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#D9A72E]">
                Headings &amp; Wordmark
              </span>
              <div className="font-display text-5xl my-3 text-[#3478C6]">Tt Zz Ee</div>
              <p className="font-display text-sm text-[var(--ink-soft)] mb-3">
                THE TWILIGHT ZONE · ELISHA&rsquo;S THE BOMB
              </p>
              <strong className="font-semibold text-sm text-[var(--ink)] block">
                TwyliteZone (Custom TrueType Display)
              </strong>
              <p className="text-xs text-[var(--ink-soft)] mt-1">
                Authentic 1959 TV title-card wedge serifs and asymmetric crossbars loaded via <span className="font-mono-tabular">@font-face</span>.
              </p>
            </div>

            <div className="border border-[var(--line)] bg-[var(--surface)] p-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2A9262]">
                Body Copy &amp; Interface
              </span>
              <div className="font-body font-semibold text-5xl my-3 text-[#2A9262]">Aa Gg</div>
              <p className="font-body text-sm text-[var(--ink-soft)] mb-3">
                ABCDEFGHIJKLM abcdefghijklm 0123456789
              </p>
              <strong className="font-semibold text-sm text-[var(--ink)] block">
                DM Sans (400, 500, 600, 700)
              </strong>
              <p className="text-xs text-[var(--ink-soft)] mt-1">
                Optical clarity on true-black grounds for navigation, trivia choices, prose, and forms.
              </p>
            </div>

            <div className="border border-[var(--line)] bg-[var(--surface)] p-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#CE3E4A]">
                Cyber &amp; Pattern Telemetry
              </span>
              <div className="font-mono-tabular font-medium text-5xl my-3 text-[#CE3E4A]">0x E</div>
              <p className="font-mono-tabular text-xs text-[var(--ink-soft)] mb-3">
                241 + 3.5 · #3478C6 · ZERO-DAY
              </p>
              <strong className="font-semibold text-sm text-[var(--ink)] block">
                JetBrains Mono (400, 500, 600)
              </strong>
              <p className="text-xs text-[var(--ink-soft)] mt-1">
                Tabular numerals, sewing seam measurements, leaked browser logs, and hex tokens.
              </p>
            </div>
          </div>

          {/* Copyable Token Box */}
          <div className="mt-6 bg-black text-[#F2EFE9] overflow-hidden border border-[var(--line)]">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <strong className="text-sm font-semibold text-[#D9A72E]">Font &amp; primary color tokens</strong>
              <button
                type="button"
                onClick={copyTokensCss}
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 border border-white/25 text-xs font-semibold hover:border-[#D9A72E] transition-colors cursor-pointer"
              >
                {copiedCss ? <Check className="w-3.5 h-3.5 text-[#2A9262]" /> : <Copy className="w-3.5 h-3.5 text-[#D9A72E]" />}
                {copiedCss ? 'Copied' : 'Copy CSS'}
              </button>
            </div>
            <pre className="p-5 text-xs sm:text-sm font-mono-tabular overflow-x-auto leading-relaxed text-[#F2EFE9]">
{`@font-face {
  font-family: 'TwyliteZone';
  src: url('/fonts/twilight-zone.ttf') format('truetype');
  font-display: swap;
}

:root {
  --font-display:     'TwyliteZone', Georgia, serif;
  --font-body:        'DM Sans', system-ui, sans-serif;
  --font-mono:        'JetBrains Mono', ui-monospace, monospace;
  --black-void:       #050608;
  --blue-primary:     #3478C6;
  --green-primary:    #2A9262;
  --red-primary:      #CE3E4A;
  --yellow-highlight: #D9A72E;
}`}
            </pre>
          </div>

          {/* Type Scale */}
          <h3 className="font-display text-2xl sm:text-3xl text-[#2A9262] mt-12 mb-4">
            Type scale
          </h3>
          <div className="relative overflow-hidden border-t-2 border-[#D9A72E] bg-black/40">
            <TwilightPortrait
              character="bemis"
              className="absolute right-4 top-6 w-52 h-64 text-[#D9A72E]/14"
            />
            <TwilightPortrait
              character="serling"
              className="absolute right-48 bottom-2 w-48 h-56 text-[#3478C6]/12 hidden lg:block"
            />
            {TYPE_SCALE.map((row) => (
              <div
                key={row.name}
                className="relative z-10 grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] gap-3 md:gap-6 py-4 px-2 border-b border-[var(--line)] items-baseline"
              >
                <div>
                  <strong className="text-sm font-semibold text-[#D9A72E] block">
                    {row.name}
                  </strong>
                  <span className="font-mono-tabular text-xs text-[var(--ink-soft)]">
                    {row.token}
                  </span>
                </div>
                <div
                  className={
                    row.font === 'display'
                      ? 'font-display leading-[1.08]'
                      : row.font === 'quote'
                      ? 'font-display leading-snug text-[#3478C6]'
                      : row.font === 'mono'
                      ? 'font-mono-tabular text-[#2A9262]'
                      : 'font-body'
                  }
                  style={{ fontSize: `clamp(16px, ${row.size / 14}vw, ${row.size}px)` }}
                >
                  {row.sample}
                </div>
              </div>
            ))}
          </div>

          {/* Live Type Tester */}
          <h3 className="font-display text-2xl sm:text-3xl text-[#CE3E4A] mt-12 mb-4">
            Live type tester
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-5 items-stretch">
            <div
              className={`border border-[var(--line)] min-h-[260px] p-6 sm:p-8 flex items-center transition-colors ${
                ttLightPaper ? 'bg-[#F2EFE9] text-[#050608]' : 'bg-black text-[#D9A72E]'
              }`}
            >
              <textarea
                value={ttSample}
                onChange={(e) => setTtSample(e.target.value)}
                aria-label="Editable type specimen"
                rows={3}
                className={`w-full bg-transparent border-0 focus:outline-none resize-none leading-[1.12] ${
                  ttFont === 'display'
                    ? 'font-display'
                    : ttFont === 'quote'
                    ? 'font-display tracking-wide'
                    : ttFont === 'mono'
                    ? 'font-mono-tabular'
                    : 'font-body font-medium'
                }`}
                style={{ fontSize: `${ttSize}px` }}
              />
            </div>

            <div className="border border-[var(--line)] bg-[var(--surface)] p-5 space-y-4">
              <div>
                <span className="text-xs uppercase tracking-widest font-semibold text-[var(--ink-soft)] block mb-2">
                  Typeface
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'display', label: 'TwyliteZone' },
                    { id: 'quote', label: 'Broadcast' },
                    { id: 'body', label: 'DM Sans' },
                    { id: 'mono', label: 'JetBrains Mono' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setTtFont(f.id as typeof ttFont)}
                      aria-pressed={ttFont === f.id}
                      className={`px-3 py-1.5 text-xs font-medium border cursor-pointer ${
                        ttFont === f.id
                          ? 'border-[#D9A72E] bg-black font-semibold text-[#D9A72E]'
                          : 'border-[var(--line)]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="tt-size-range"
                  className="flex items-center justify-between text-xs uppercase tracking-widest font-semibold text-[var(--ink-soft)] mb-2"
                >
                  <span>Size</span>
                  <span className="font-mono-tabular text-[#D9A72E]">{ttSize}px</span>
                </label>
                <input
                  id="tt-size-range"
                  type="range"
                  min={14}
                  max={96}
                  value={ttSize}
                  onChange={(e) => setTtSize(Number(e.target.value))}
                  className="w-full accent-[#D9A72E]"
                />
              </div>

              <div>
                <span className="text-xs uppercase tracking-widest font-semibold text-[var(--ink-soft)] block mb-2">
                  Surface
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setTtLightPaper(false)}
                    className={`flex-1 py-2 text-xs font-semibold border cursor-pointer ${
                      !ttLightPaper ? 'border-[#D9A72E] bg-black text-[#D9A72E]' : 'border-[var(--line)]'
                    }`}
                  >
                    Pitch Black
                  </button>
                  <button
                    type="button"
                    onClick={() => setTtLightPaper(true)}
                    className={`flex-1 py-2 text-xs font-semibold border cursor-pointer ${
                      ttLightPaper ? 'border-[#3478C6] bg-[#F2EFE9] text-[#050608]' : 'border-[var(--line)]'
                    }`}
                  >
                    Script Bone
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setTtSample("Submitted for your approval: Elisha's the BOMB.");
                  setTtFont('display');
                  setTtSize(52);
                  setTtLightPaper(false);
                }}
                className="w-full min-h-[40px] border border-[var(--line)] text-xs font-semibold hover:border-[#D9A72E] transition-colors cursor-pointer"
              >
                Reset sample
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
