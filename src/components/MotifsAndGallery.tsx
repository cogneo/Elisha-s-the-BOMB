import React, { useState } from 'react';
import { Maximize2, ArrowUp, CheckCircle2, Ban } from 'lucide-react';
import { BombEmblem, BrandWordmark, StitchDivider, TwilightElementSpecimen, TwilightPortrait, TwilightSpiral } from './BrandMarks';
import { HERO_SLIDES } from '../data/brandData';

interface MotifsAndGalleryProps {
  onOpenLightbox: (index: number) => void;
}

const MOTIF_SURFACES = [
  { name: 'Pitch Black', bg: '#000000', ink: '#F2EFE9' },
  { name: 'Void Black', bg: '#050608', ink: '#F2EFE9' },
  { name: 'Obsidian Surface', bg: '#0D0F14', ink: '#D9A72E' },
  { name: 'Twilight Blue', bg: '#3478C6', ink: '#F2EFE9' },
];

const TESTIMONIALS = [
  {
    quote: 'Submitted for your approval: our quarterly pen-test came back cleaner than her blind-hem stitching.',
    author: 'Infrastructure Security',
    role: 'Red-Team Review Board',
    accent: '#3478C6',
  },
  {
    quote: 'Someone mentioned stale meeting morale. Within twenty minutes there were warm buttermilk scones and zero open tickets.',
    author: 'Studio 1959 Crew',
    role: 'Emergency De-escalation Log',
    accent: '#2A9262',
  },
  {
    quote: 'Meow. (Translates from Siamese: All firewall packets inspected, zero Password123 detected, request immediate chin scratches.)',
    author: 'Peluche',
    role: 'Chief Security Officer',
    accent: '#CE3E4A',
  },
];

export const MotifsAndGallery: React.FC<MotifsAndGalleryProps> = ({ onOpenLightbox }) => {
  const [motifSurfIdx, setMotifSurfIdx] = useState(0);
  const surf = MOTIF_SURFACES[motifSurfIdx];

  return (
    <>
      {/* ================= 08 GRAPHIC PAGE ELEMENTS & MOTIFS ================= */}
      <section
        id="graphics"
        aria-labelledby="h-graphics"
        className="chapter-band py-14 lg:py-24 px-5 sm:px-8 lg:px-12 bg-[var(--band-alt)]"
      >
        <div className="max-w-[1160px] mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div className="flex items-baseline gap-5">
              <span className="font-display text-5xl sm:text-6xl text-[#2A9262] leading-none">
                08
              </span>
              <div>
                <h2 id="h-graphics" className="font-display text-3xl sm:text-5xl text-[#D9A72E]">
                  Graphic page elements &amp; motifs
                </h2>
                <p className="text-[var(--ink-soft)] mt-1">
                  Stitched hairline dividers, 1959 lower-horizon silhouettes, and twilight reading-list vignettes on pure black grounds.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {MOTIF_SURFACES.map((s, i) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => setMotifSurfIdx(i)}
                  aria-pressed={i === motifSurfIdx}
                  className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 border text-xs font-medium cursor-pointer transition-colors ${
                    i === motifSurfIdx
                      ? 'border-[#D9A72E] bg-black font-semibold text-[#D9A72E]'
                      : 'border-[var(--line)]'
                  }`}
                >
                  <span className="w-3 h-3 border border-white/25" style={{ backgroundColor: s.bg }} />
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          {/* Stitch & Circuit Dividers */}
          <div
            className="border border-[var(--line)] p-6 sm:p-8 space-y-6 transition-colors duration-300"
            style={{ backgroundColor: surf.bg, color: surf.ink }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs opacity-75">
              <span>Live Divider System · Surface: {surf.name}</span>
              <span>3 · 6 · 9 Rhythmic Lengths</span>
            </div>

            {[
              { variant: 'running' as const, label: 'Running Basting Stitch (Atelier Green #2A9262)' },
              { variant: 'serger' as const, label: 'Serger Overlock Wave (Spark Crimson #CE3E4A)' },
              { variant: 'rule' as const, label: 'Dimension Broadcast Rule (Dimension Yellow #D9A72E)' },
              { variant: 'circuit' as const, label: 'Encrypted Circuit Trace (Twilight Blue #3478C6)' },
            ].map((item) => (
              <div key={item.variant} className="space-y-2 border-t border-current/15 pt-4 first:border-t-0 first:pt-0">
                <div className="flex items-center justify-between text-xs font-medium opacity-85">
                  <span>{item.label}</span>
                  <span className="font-mono-tabular">length = 9</span>
                </div>
                <StitchDivider variant={item.variant} length={9} />
              </div>
            ))}
          </div>

          {/* Twilight Zone Graphic Element Specimens */}
          <h3 className="font-display text-2xl sm:text-3xl text-[#3478C6] mt-12 mb-2">
            Twilight Zone graphic elements
          </h3>
          <p className="text-sm text-[var(--ink-soft)] mb-5">
            Iconic 1959 opening-sequence motifs—portal doors, watchful eyes, pendulum clocks, casement windows, hypnotic saucers, and <span className="font-mono-tabular">E=mc²</span>—rendered on pure black with sharp 90° edges.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { name: 'The Floating Portal Door', kind: 'door' as const, fg: '#D9A72E', role: 'Chapter portals & hero framing' },
              { name: 'The Watchful Broadcast Eye', kind: 'eye' as const, fg: '#3478C6', role: 'CSO Peluche telemetry & security audits' },
              { name: 'The Pendulum Timepiece', kind: 'clock' as const, fg: '#CE3E4A', role: 'Countdown & literature twist beats' },
              { name: 'E = mc² & 241 + 3 ½ Block', kind: 'emc2' as const, fg: '#2A9262', role: 'Technical specs & atelier calibration' },
              { name: 'Starfield Casement Window', kind: 'window' as const, fg: '#3478C6', role: 'Editorial frames & book chapter vignettes' },
              { name: 'Hypnotic Vortex & Saucer', kind: 'saucer' as const, fg: '#D9A72E', role: 'YDKJ bait-and-switch & bakery domes' },
            ].map((el) => (
              <div key={el.name} className="border border-[var(--line)] overflow-hidden bg-[var(--surface)]">
                <div className="p-4 bg-black border-b border-[var(--line)]" style={{ color: el.fg }}>
                  <TwilightElementSpecimen kind={el.kind} className="w-full h-28" />
                </div>
                <div className="px-4 py-3 flex items-baseline justify-between gap-2">
                  <strong className="text-xs font-semibold text-[var(--ink)]">{el.name}</strong>
                  <span className="text-[11px] text-[var(--ink-soft)] text-right">{el.role}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Motifs in Use (6 Concept D Mockups) */}
          <h3 className="font-display text-2xl sm:text-3xl text-[#CE3E4A] mt-12 mb-2">
            Motifs in use
          </h3>
          <p className="text-sm text-[var(--ink-soft)] mb-5">
            Six production card patterns combining Concept D lore—family episode casting, YDKJ twists, and binding decrees.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Mockup 1 */}
            <article className="relative overflow-hidden border border-[var(--line)] bg-[var(--surface)] p-6 flex flex-col justify-between gap-4">
              <TwilightPortrait
                character="serling"
                className="z-0 absolute -right-4 -bottom-4 w-36 h-44 text-[#3478C6]/15"
              />
              <div className="relative z-10">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#3478C6] block mb-1">
                  Literature · Episode 02
                </span>
                <h4 className="font-display text-xl text-[#D9A72E]">
                  The Midnight Ledger Twist
                </h4>
                <p className="text-xs text-[var(--ink-soft)] mt-2 leading-relaxed">
                  In this Twilight Zone re-imagining of Elisha&rsquo;s favorite mystery, accountant <strong className="text-[var(--ink)]">Brian Lee</strong> discovers his grandfather <strong className="text-[var(--ink)]">Don</strong>&rsquo;s encrypted reading log—co-signed by <strong className="text-[var(--ink)]">Lisa</strong>, <strong className="text-[var(--ink)]">James</strong>, and young <strong className="text-[var(--ink)]">Landon</strong>—predicts every plot twist before sunrise.
                </p>
              </div>
              <StitchDivider variant="rule" length={3} className="relative z-10 text-[#D9A72E]" />
            </article>

            {/* Mockup 2 */}
            <article className="bg-black border border-[#CE3E4A]/50 text-[#F2EFE9] p-6 flex flex-col justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#CE3E4A] block mb-1">
                  YDKJ Game Pattern
                </span>
                <h4 className="font-display text-xl text-[#F2EFE9]">
                  The Disemvoweled Screw
                </h4>
                <p className="text-xs text-[#B4AFA6] mt-2 leading-relaxed">
                  Triggered mid-round when players hesitate. Answer labels strip vowels (<span className="font-mono-tabular text-[#D9A72E]">Th Blck Ct</span>) or flip 180° horizontally until unlocked by CSO Peluche.
                </p>
              </div>
              <div className="font-mono-tabular text-xs text-[#CE3E4A] pt-2 border-t border-white/15">
                STATUS: SCREW READY
              </div>
            </article>

            {/* Mockup 3 */}
            <article className="border-2 border-[#D9A72E] bg-black text-[#F2EFE9] p-6 flex flex-col justify-between gap-3">
              <div className="text-center space-y-2">
                <span className="font-mono-tabular text-[10px] uppercase tracking-widest text-[#CE3E4A] font-semibold">
                  Fifth Dimension Decree
                </span>
                <h4 className="font-display text-2xl text-[#D9A72E]">Certificate of Unquestionable Bomb Status</h4>
                <p className="text-xs text-[#B4AFA6]">
                  Awarded exclusively to Elisha. Zero appeals accepted.
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-white/15 text-[11px] font-semibold">
                <span className="text-[#3478C6]">Ref: 241 + 3 ½</span>
                <span className="text-[#2A9262]">Signed: CSO Peluche</span>
              </div>
            </article>

            {/* Mockup 4 */}
            <article className="border border-[var(--line)] bg-[var(--surface)] p-6 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[var(--ink-soft)]">
                  Mobile Breakpoint
                </span>
                <span className="font-mono-tabular text-xs text-[#2A9262]">375px</span>
              </div>
              <div
                className="bg-black border border-white/15 text-[#F2EFE9] p-4 flex items-center justify-between"
                style={{ '--bomb-knockout': '#000000' } as React.CSSProperties}
              >
                <div className="flex items-center gap-2.5">
                  <BombEmblem className="w-7 h-8 text-[#D9A72E]" />
                  <BrandWordmark compact bombHex="#D9A72E" />
                </div>
                <span className="text-[11px] font-mono-tabular text-[#3478C6]">MENU</span>
              </div>
              <p className="text-xs text-[var(--ink-soft)]">
                Compact lockup keeps the chiseled Bomb emblem at 32px minimum legibility on black mobile headers.
              </p>
            </article>

            {/* Mockup 5 */}
            <article className="border border-[var(--line)] bg-[var(--surface)] p-6 flex flex-col justify-between gap-4">
              <div className="text-center space-y-2 py-2" style={{ '--bomb-knockout': 'var(--surface)' } as React.CSSProperties}>
                <BombEmblem className="w-12 h-14 mx-auto text-[#3478C6] opacity-90" />
                <h4 className="font-display text-lg text-[#F2EFE9]">
                  Zero breached endpoints found
                </h4>
                <p className="text-xs text-[var(--ink-soft)]">
                  Peluche checked under the sofa cushions. Nothing compromised.
                </p>
              </div>
              <span className="text-[11px] font-mono-tabular text-center text-[#2A9262] border-t border-[var(--line)] pt-2">
                Empty State Pattern
              </span>
            </article>

            {/* Mockup 6 */}
            <article className="bg-black border border-[#D9A72E]/50 text-[#F2EFE9] p-6 flex flex-col justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#2A9262] block mb-1">
                  De-escalation Spec
                </span>
                <h4 className="font-display text-xl text-[#D9A72E]">
                  The Bomb-Ass Bakery Dispatch
                </h4>
                <p className="text-xs mt-2 leading-relaxed text-[#B4AFA6]">
                  Healthy homemade breads, muffins, scones, brownies, and cookies paired with a calm pep talk—the official antidote to Q3 deployment stress.
                </p>
              </div>
              <span className="font-mono-tabular text-xs font-semibold text-[#D9A72E] pt-2 border-t border-white/15">
                BATCH TEMPERATURE: 375°F
              </span>
            </article>
          </div>
        </div>
      </section>

      {/* ================= 09 IMAGERY, GALLERY & MOTION ================= */}
      <section
        id="imagery"
        aria-labelledby="h-imagery"
        className="chapter-band py-14 lg:py-24 px-5 sm:px-8 lg:px-12 bg-[var(--bg)] border-t border-[var(--line)]"
      >
        <div className="max-w-[1160px] mx-auto">
          <div className="flex items-baseline gap-5 mb-10">
            <span className="font-display text-5xl sm:text-6xl text-[#CE3E4A] leading-none">
              09
            </span>
            <div>
              <h2 id="h-imagery" className="font-display text-3xl sm:text-5xl text-[#3478C6]">
                Imagery, photography &amp; motion
              </h2>
              <p className="text-[var(--ink-soft)] mt-1">
                Editorial chiaroscuro photography, mid-tone primary accents, and calm, deliberate motion physics.
              </p>
            </div>
          </div>

          {/* 6-Image Gallery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {HERO_SLIDES.map((slide, idx) => (
              <figure
                key={slide.id}
                className="border border-[var(--line)] bg-[var(--surface)] overflow-hidden group"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-black">
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    referrerPolicy="no-referrer"
                    onClick={() => onOpenLightbox(idx)}
                    className="w-full h-full object-cover cursor-zoom-in transition-transform duration-500 group-hover:scale-105"
                  />
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(idx)}
                    aria-label={`Inspect full image: ${slide.kicker}`}
                    className="absolute bottom-3 right-3 w-8 h-8 bg-black/80 text-[#D9A72E] grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <figcaption className="p-4 space-y-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D9A72E] block">
                    {slide.kicker}
                  </span>
                  <p className="text-xs text-[var(--ink-soft)] leading-relaxed">{slide.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Shoot For / Avoid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            <div className="border border-[var(--line)] bg-[var(--surface)] p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#2A9262]">
                <CheckCircle2 className="w-5 h-5" />
                <h3 className="font-display text-2xl">Shoot for</h3>
              </div>
              <ul className="space-y-2 text-sm text-[var(--ink-soft)]">
                <li>1959 chiaroscuro studio shadows pierced by balanced Blue, Green, Red, and Yellow focal props.</li>
                <li>Tactile craft honesty: cast-iron Singer machines, brushed shears, flour-dusted scones, leather-bound books.</li>
                <li>Peluche the Siamese cat stationed calmly beside rotary phones or terminals with razor-sharp blue-eyed focus.</li>
              </ul>
            </div>

            <div className="border border-[var(--line)] bg-[var(--surface)] p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#CE3E4A]">
                <Ban className="w-5 h-5" />
                <h3 className="font-display text-2xl">Avoid</h3>
              </div>
              <ul className="space-y-2 text-sm text-[var(--ink-soft)]">
                <li>Over-saturated neon cyber glows or blinding fluorescent highlights that fight the all-black mood.</li>
                <li>Harsh flat white flash or sterile stock conference rooms devoid of personality.</li>
                <li>Cartoon clipart explosives—our Bomb is sculpted mid-century editorial ironwork with a Twilight-Zone flared &ldquo;E&rdquo;.</li>
              </ul>
            </div>
          </div>

          {/* Motion Principles */}
          <h3 className="font-display text-2xl sm:text-3xl text-[#D9A72E] mb-2">
            Motion &amp; micro-interactions
          </h3>
          <p className="text-sm text-[var(--ink-soft)] mb-5">
            Measured broadcast ease (<span className="font-mono-tabular">cubic-bezier(0.16, 1, 0.3, 1)</span>) respecting{' '}
            <span className="font-mono-tabular">prefers-reduced-motion: reduce</span>.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="border border-[var(--line)] bg-[var(--surface)] p-6 text-center space-y-4">
              <div className="h-28 grid place-items-center relative overflow-hidden bg-black border border-white/10">
                <TwilightSpiral spin className="w-24 h-24 text-[#D9A72E]/85" />
                <span className="w-10 h-10 rounded-full border border-[#CE3E4A]/70 animate-pulse-ring absolute" />
              </div>
              <div>
                <h4 className="font-display text-xl text-[#3478C6]">Hypnotic Spiral Vortex</h4>
                <p className="text-xs text-[var(--ink-soft)] mt-1">
                  36s hypnotic Archimedes spiral paired with outward fifth-dimension signal rings.
                </p>
              </div>
            </div>

            <div className="border border-[var(--line)] bg-[var(--surface)] p-6 text-center space-y-4 relative overflow-hidden">
              <div className="h-28 grid place-items-center relative overflow-hidden bg-black border border-white/10">
                <span className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#D9A72E] to-[#F2EFE9] animate-glint-shoot absolute -top-4 -left-16" />
                <span className="font-mono-tabular text-xs text-[#D9A72E]">7s Periodic Glint</span>
              </div>
              <div>
                <h4 className="font-display text-xl text-[#D9A72E]">Fuse Spark Glint</h4>
                <p className="text-xs text-[var(--ink-soft)] mt-1">
                  Rare 7-second diagonal light sweep across pure-black stage headers.
                </p>
              </div>
            </div>

            <div className="border border-[var(--line)] bg-[var(--surface)] p-6 text-center space-y-4">
              <div className="h-28 grid place-items-center bg-black border border-white/10">
                <svg viewBox="0 0 56 56" className="w-14 h-14 text-[#2A9262] animate-cso-breathe" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <circle cx="28" cy="28" r="20" />
                  <circle cx="28" cy="28" r="11" stroke="#3478C6" />
                  <polygon points="28,19 31,28 28,37 25,28" fill="#D9A72E" stroke="none" />
                </svg>
              </div>
              <div>
                <h4 className="font-display text-xl text-[#2A9262]">Watchful CSO Eye</h4>
                <p className="text-xs text-[var(--ink-soft)] mt-1">
                  Calm 3s scale-and-opacity pulse indicating active Peluche supervision.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= INTERNAL ENDORSEMENTS BAND (ALL-BLACK + PRIMARY ACCENTS) ================= */}
      <section className="relative overflow-hidden py-14 lg:py-20 px-5 sm:px-8 lg:px-12 bg-black text-[#F2EFE9] border-t border-[var(--line)]">
        <TwilightSpiral
          tilted
          spin
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] text-[#F2EFE9]/10"
        />
        <TwilightPortrait
          character="fedora"
          className="hidden lg:block absolute left-4 bottom-0 w-44 h-52 text-[#3478C6]/15"
        />
        <TwilightPortrait
          character="bemis"
          className="hidden lg:block absolute right-4 bottom-0 w-44 h-52 text-[#D9A72E]/15"
        />
        <div className="relative z-10 max-w-[1160px] mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#B4AFA6] mb-6">
            <span>Internal Endorsements</span>
            <span className="font-mono-tabular text-[#D9A72E]">Pitch Black #000000 · Primary Accents</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.author}
                className="border border-white/15 bg-[#0D0F14] p-6 flex flex-col justify-between gap-4"
              >
                <p className="font-display text-lg leading-snug text-[#F2EFE9]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="text-xs border-t border-white/15 pt-3">
                  <strong className="block" style={{ color: t.accent }}>{t.author}</strong>
                  <span className="text-[#B4AFA6]">{t.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CLOSING FOOTER ================= */}
      <footer className="bg-[#050608] text-[#F2EFE9] py-12 px-5 sm:px-8 lg:px-12 border-t border-white/15">
        <div className="max-w-[1160px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4" style={{ '--bomb-knockout': '#050608' } as React.CSSProperties}>
            <BombEmblem className="w-10 h-12 text-[#D9A72E]" />
            <div>
              <BrandWordmark className="text-[#F2EFE9]" bombHex="#D9A72E" />
              <p className="text-xs text-[#B4AFA6] mt-1">
                Concept D: All-Black Broadcast · Blue / Green / Red / Yellow · Measured at 241 + 3 ½
              </p>
            </div>
          </div>

          <a
            href="#hero"
            className="no-print inline-flex items-center gap-2 min-h-[42px] px-5 border border-white/25 text-xs font-semibold text-[#F2EFE9] hover:border-[#D9A72E] hover:text-[#D9A72E] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Back to top
          </a>
        </div>
      </footer>
    </>
  );
};
