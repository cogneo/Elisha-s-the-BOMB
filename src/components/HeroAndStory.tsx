import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, EyeOff, Eye } from 'lucide-react';
import { BombEmblem, BrandWordmark, StitchDivider, TwilightFloatingElements, TwilightPortrait, TwilightSpiral } from './BrandMarks';
import {
  HERO_SLIDES,
  BOMB_WHISPERS,
  TAGLINE_GROUPS,
  TONE_ROWS,
  LEXICON_ITEMS,
} from '../data/brandData';

interface HeroAndStoryProps {
  onToast: (msg: string, whisper?: boolean) => void;
  onOpenLightbox: (index: number) => void;
}

export const HeroAndStory: React.FC<HeroAndStoryProps> = ({
  onToast,
  onOpenLightbox,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [hideOverlay, setHideOverlay] = useState(false);
  const [whisperIdx, setWhisperIdx] = useState(0);
  const [sparks, setSparks] = useState<number[]>([]);

  const currentSlide = HERO_SLIDES[slideIdx];

  const handleBombTap = () => {
    const id = Date.now() + Math.random();
    setSparks((prev) => [...prev, id]);
    setTimeout(() => {
      setSparks((prev) => prev.filter((s) => s !== id));
    }, 1550);
    const msg = BOMB_WHISPERS[whisperIdx % BOMB_WHISPERS.length];
    setWhisperIdx((prev) => prev + 1);
    onToast(msg, true);
  };

  return (
    <>
      {/* ================= 01 HERO & EASTER EGGS ================= */}
      <section
        id="hero"
        aria-labelledby="h-hero"
        className="chapter-band relative overflow-hidden bg-[var(--band-alt)] border-b border-[var(--line)] py-14 lg:py-24 px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-[1160px] mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--ink-soft)] mb-8 pb-3 border-b border-[var(--line)]">
            <span>Chapter 01 · Brand Style Guide &amp; Design System</span>
            <span className="font-mono-tabular text-[#D9A72E]">Concept D · All-Black Broadcast #000000</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-14 items-center">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#3478C6] mb-5">
                Submitted for your approval · Version 2.0
              </p>
              <h1 id="h-hero" className="text-[var(--ink)]">
                <BrandWordmark stacked bombHex="#D9A72E" />
              </h1>
              <p className="font-display text-2xl sm:text-3xl text-[#CE3E4A] mt-6 mb-4 leading-snug">
                The only bomb you actually want on your network.
              </p>
              <p className="text-base sm:text-lg text-[var(--ink-soft)] max-w-[54ch] leading-relaxed">
                An all-black Concept D brand book for <strong className="font-semibold text-[var(--ink)]">Elisha&rsquo;s the BOMB</strong>:
                paired with balanced <span className="text-[#3478C6] font-medium">Twilight Blue</span>,{' '}
                <span className="text-[#2A9262] font-medium">Atelier Green</span>,{' '}
                <span className="text-[#CE3E4A] font-medium">Spark Crimson</span>, and{' '}
                <span className="text-[#D9A72E] font-medium">Dimension Yellow</span> highlights, plus bespoke sewing (<span className="font-mono-tabular text-sm text-[#2A9262]">241 + 3 ½</span>),
                <em>You Don&rsquo;t Know Jack</em> trivia, homemade scones, and CSO Peluche.
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[var(--ink-soft)] mt-6">
                <span className="text-[#D9A72E]">All-Black Stage</span>
                <span aria-hidden="true">·</span>
                <span>TwyliteZone Display Font</span>
                <span aria-hidden="true">·</span>
                <span>CSO: Peluche</span>
                <span aria-hidden="true">·</span>
                <span>December 2026</span>
              </div>
            </div>

            {/* Animated Twilight Zone Spiral + Starfield Elements + Interactive Bomb */}
            <div className="relative aspect-square max-w-[440px] w-full mx-auto grid place-items-center">
              <TwilightFloatingElements className="absolute inset-0 w-full h-full" />
              <TwilightSpiral
                spin
                className="absolute inset-0 m-auto w-[86%] h-[86%] text-[#D9A72E]/35"
              />

              {sparks.map((id) => (
                <span
                  key={id}
                  className="absolute inset-0 m-auto w-[34%] h-[34%] rounded-full pointer-events-none animate-spark-wave"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(217,167,46,0.58) 0%, rgba(206,62,74,0.28) 45%, rgba(217,167,46,0) 75%)',
                  }}
                />
              ))}

              <button
                type="button"
                onClick={handleBombTap}
                aria-label="Tap the Elisha Bomb emblem to trigger a Concept D broadcast whisper"
                className="relative z-10 p-6 text-[var(--ink)] hover:text-[#D9A72E] transition-transform duration-300 hover:-translate-y-1 cursor-pointer focus-visible:outline-3 focus-visible:outline-[#D9A72E]"
                style={{
                  '--bomb-knockout': 'var(--band-alt)',
                  background: 'radial-gradient(circle, rgba(0,0,0,0.92) 38%, rgba(0,0,0,0) 72%)',
                } as React.CSSProperties}
              >
                <BombEmblem className="w-32 h-36 sm:w-36 sm:h-40" />
              </button>
              <span className="absolute bottom-2 text-xs font-medium text-[var(--ink-soft)]">
                Tap the Bomb for a broadcast transmission
              </span>
            </div>
          </div>

          {/* Hero Imagery Previewer */}
          <div className="mt-14 lg:mt-20">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-4">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl text-[#3478C6]">
                  Hero imagery preview
                </h2>
                <p className="text-sm text-[var(--ink-soft)] mt-1">
                  Switch between all six Concept D editorial scenes with headline and CTA overlay. Click the frame to inspect full size.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setHideOverlay((v) => !v)}
                  aria-pressed={hideOverlay}
                  className="inline-flex items-center gap-2 min-h-[42px] px-4 border border-[var(--line)] bg-[var(--surface)] text-xs font-semibold text-[var(--ink)] hover:border-[#D9A72E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {hideOverlay ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  {hideOverlay ? 'Show overlay' : 'Hide overlay'}
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIdx((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                  aria-label="Previous hero image"
                  className="w-10 h-10 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] grid place-items-center hover:border-[#D9A72E] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIdx((i) => (i + 1) % HERO_SLIDES.length)}
                  aria-label="Next hero image"
                  className="w-10 h-10 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] grid place-items-center hover:border-[#D9A72E] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="relative aspect-[16/9] max-h-[600px] w-full overflow-hidden bg-black border border-[var(--line)] group">
              <img
                src={currentSlide.src}
                alt={currentSlide.alt}
                referrerPolicy="no-referrer"
                onClick={() => onOpenLightbox(slideIdx)}
                className="w-full h-full object-cover cursor-zoom-in transition-transform duration-700 group-hover:scale-[1.015]"
              />
              <button
                type="button"
                onClick={() => onOpenLightbox(slideIdx)}
                className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 min-h-[38px] px-3.5 bg-black/80 text-[#F2EFE9] text-xs font-semibold border border-white/25 backdrop-blur-sm hover:border-[#D9A72E] transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#D9A72E]" />
                View full image
              </button>

              <div
                className={`absolute inset-x-0 bottom-0 p-6 sm:p-10 bg-gradient-to-t from-black/95 via-black/60 to-transparent flex flex-wrap items-end justify-between gap-6 transition-opacity duration-300 ${
                  hideOverlay ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
              >
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#D9A72E] mb-2">
                    {currentSlide.kicker}
                  </p>
                  <h3 className="font-display text-2xl sm:text-4xl text-[#F2EFE9] leading-tight">
                    {currentSlide.headline}
                  </h3>
                  <p className="text-sm sm:text-base text-[#D6D2C8] mt-2 max-w-[52ch] hidden sm:block">
                    {currentSlide.subcopy}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href="#ui"
                    className="inline-flex items-center justify-center min-h-[44px] px-6 bg-[#D9A72E] text-[#050608] font-semibold text-sm hover:bg-[#F2EFE9] transition-colors whitespace-nowrap"
                  >
                    Enter the Fifth Dimension
                  </a>
                  <a
                    href="#ydkj-widget"
                    className="inline-flex items-center justify-center min-h-[44px] px-4 text-sm font-semibold text-[#3478C6] hover:text-[#D9A72E] transition-colors whitespace-nowrap"
                  >
                    Play YDKJ Trivia →
                  </a>
                </div>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mt-4">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-pressed={idx === slideIdx}
                  aria-label={`Select slide ${idx + 1}: ${s.kicker}`}
                  className={`relative aspect-[16/9] overflow-hidden border-2 transition-all cursor-pointer ${
                    idx === slideIdx
                      ? 'border-[#D9A72E] opacity-100'
                      : 'border-transparent opacity-55 hover:opacity-95'
                  }`}
                >
                  <img
                    src={s.src}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-soft)] mt-3">
              <span>
                {slideIdx + 1} of {HERO_SLIDES.length} · {currentSlide.caption}
              </span>
              <span className="font-mono-tabular text-[#2A9262]">{currentSlide.id}.jpg</span>
            </div>
          </div>
        </div>
      </section>

      <div className="py-3 px-6 flex justify-center text-[#2A9262]">
        <StitchDivider variant="rule" length={9} />
      </div>

      {/* ================= 02 STORY, PHILOSOPHY & VOICE ================= */}
      <section
        id="story"
        aria-labelledby="h-story"
        className="chapter-band py-14 lg:py-24 px-5 sm:px-8 lg:px-12 bg-[var(--bg)]"
      >
        <div className="max-w-[1160px] mx-auto">
          <div className="flex items-baseline gap-5 mb-10">
            <span className="font-display text-5xl sm:text-6xl text-[#D9A72E] leading-none">
              02
            </span>
            <div>
              <h2 id="h-story" className="font-display text-3xl sm:text-5xl text-[#3478C6]">
                Brand story, philosophy &amp; voice
              </h2>
              <p className="text-[var(--ink-soft)] mt-1">
                An inside joke with a premium design budget—anchored in Concept D.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-14 items-start">
            <div className="relative overflow-hidden border border-[var(--line)] bg-black/50 p-6 sm:p-8">
              <TwilightPortrait
                character="serling"
                className="absolute -right-4 -bottom-4 w-48 h-56 text-[#3478C6]/20"
              />
              <div className="relative z-10">
                <blockquote className="font-display text-3xl sm:text-5xl leading-[1.08] tracking-tight text-[var(--ink)]">
                  &ldquo;Submitted for your approval: a breach-free network, a fresh tray of scones, and an engineer who cannot be defused.&rdquo;
                </blockquote>
                <p className="text-xs text-[#D9A72E] mt-4 font-medium">
                  Rod Serling Narration Register · Concept D Opening Slate
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <p className="dropcap text-base sm:text-lg text-[var(--ink-soft)] leading-relaxed">
                Elisha&rsquo;s the BOMB sits at the exact intersection of deeply nerdy technical rigor and endlessly creative craft. By day, she stitches up security holes before infrastructure unravels; by night, she tailors bespoke garments down to the half-inch (<span className="font-mono-tabular text-sm text-[#2A9262]">241 + 3 ½</span>), bakes Michelin-worthy scones and brownies, and devours literature across every genre.
              </p>
              <p className="text-base text-[var(--ink-soft)] leading-relaxed">
                Concept D reframes her world as a 1959 <em>Twilight Zone</em> broadcast interrupted by primary-colored sewing swatches, <em>You Don&rsquo;t Know Jack</em> bait-and-switch trivia, and the unblinking supervision of her Siamese cat, Peluche.
              </p>
              <div className="pt-4 mt-4 border-t border-b border-[var(--line)] py-4">
                <p className="font-display text-xl text-[#D9A72E]">
                  &ldquo;Half really nerdy, half really creative, 100% detail-oriented—and legally, mathematically, undeniably the bomb.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All-Black Signature Taglines Matrix */}
      <section className="relative overflow-hidden py-14 lg:py-20 px-5 sm:px-8 lg:px-12 bg-[var(--band-alt)] border-t border-[var(--line)]">
        <TwilightSpiral
          tilted
          spin
          className="absolute -right-24 -top-16 w-[440px] h-[440px] text-[#D9A72E]/10"
        />
        <div className="relative z-10 max-w-[1160px] mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-soft)] mb-6">
            <span>Approved Copy Library</span>
            <span className="font-mono-tabular text-[#D9A72E]">All-Black Stage · Primary Headings</span>
          </div>
          <h3 className="font-display text-3xl sm:text-4xl text-[#CE3E4A]">
            Signature taglines &amp; copy matrix
          </h3>
          <p className="text-[var(--ink-soft)] mt-2 mb-8 max-w-[65ch]">
            Every tagline from the Concept D brief, organized by deployment slot and matched to our four primary colors.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TAGLINE_GROUPS.map((grp) => (
              <div
                key={grp.category}
                className="border border-[var(--line)] bg-[var(--surface)] p-6"
              >
                <h4
                  className="font-display text-xl mb-3"
                  style={{ color: grp.accentHex }}
                >
                  {grp.category}
                </h4>
                <ul className="space-y-2.5 text-sm sm:text-base text-[var(--ink)]">
                  {grp.lines.map((line) => (
                    <li key={line} className="leading-snug pb-2 border-b border-[var(--line)] last:border-b-0 last:pb-0">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pitch Black Broadcast Pull Quote Band */}
      <section
        className="relative py-20 lg:py-28 px-5 sm:px-8 lg:px-12 bg-black text-[#F2EFE9] overflow-hidden border-t border-[var(--line)]"
      >
        <img
          src="/src/assets/images/hero_ydkj_studio_1797471489621.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/70 to-black/95" />
        <TwilightSpiral
          tilted
          spin
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] text-[#F2EFE9]/10"
        />
        <div className="relative z-10 max-w-[860px] mx-auto text-center">
          <p className="font-display text-xl text-[#D9A72E] mb-3">
            The Fifth Dimension · Broadcast Standard
          </p>
          <blockquote className="font-display text-3xl sm:text-5xl leading-tight text-[#F2EFE9]">
            &ldquo;Management attempted a de-escalation protocol in Q3. The response team was neutralized instantly by an unanswerable witty retort and a box of fresh scones.&rdquo;
          </blockquote>
          <p className="text-xs text-[#B4AFA6] mt-6">
            Pure black stage backdrop with measured scrim · Bone text maintains &gt;15:1 contrast
          </p>
        </div>
      </section>

      {/* Tone of Voice & Lexicon */}
      <section className="py-14 lg:py-24 px-5 sm:px-8 lg:px-12 bg-[var(--bg)] border-t border-b border-[var(--line)]">
        <div className="max-w-[1160px] mx-auto">
          <h3 className="font-display text-3xl text-[#2A9262] mb-2">
            Tone of voice: we are, we are not
          </h3>
          <p className="text-[var(--ink-soft)] mb-8">
            Deadpan Serling gravitas meets You Don&rsquo;t Know Jack wordplay and genuine warmth.
          </p>

          <div className="relative overflow-x-auto overflow-y-hidden border border-[var(--line)] bg-black">
            <img
              src="/assets/aistudio/images_b474e2be.jpg"
              alt=""
              referrerPolicy="no-referrer"
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-[50%_42%] scale-[1.14] grayscale invert contrast-125 opacity-[0.15]"
            />
            <div className="pointer-events-none absolute inset-0 bg-black/55" />
            <table className="relative z-10 w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--line)] text-xs uppercase tracking-wider text-[#D9A72E]">
                  <th className="py-3.5 px-4">Trait</th>
                  <th className="py-3.5 px-4">We are</th>
                  <th className="py-3.5 px-4">We are not</th>
                  <th className="py-3.5 px-4">Where</th>
                </tr>
              </thead>
              <tbody>
                {TONE_ROWS.map((row) => (
                  <tr key={row.trait} className="border-b border-[var(--line)] last:border-b-0 align-top">
                    <td className="py-4 px-4 font-display text-lg text-[#3478C6] whitespace-nowrap">
                      {row.trait}
                    </td>
                    <td className="py-4 px-4 text-[var(--ink)]">
                      <p>{row.weAre}</p>
                      <p className="text-[#2A9262] mt-1.5 font-medium">
                        &ldquo;{row.goodQuote}&rdquo;
                      </p>
                    </td>
                    <td className="py-4 px-4 text-[var(--ink-soft)]">
                      <p>{row.weAreNot}</p>
                      <p className="line-through text-[#CE3E4A]/80 mt-1.5">
                        &ldquo;{row.badQuote}&rdquo;
                      </p>
                    </td>
                    <td className="py-4 px-4 text-xs text-[var(--ink-soft)] whitespace-nowrap">
                      {row.context}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="font-display text-3xl text-[#D9A72E] mt-14 mb-2">
            Lexicon, easter eggs &amp; episode lore
          </h3>
          <p className="text-[var(--ink-soft)] mb-6">
            Canonical spellings, insider measurements, and family names woven into Twilight Zone literature twists.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LEXICON_ITEMS.map((item, idx) => {
              const headingColors = ['#3478C6', '#2A9262', '#CE3E4A', '#D9A72E'];
              return (
                <div
                  key={item.term}
                  className="border border-[var(--line)] bg-[var(--surface)] p-5"
                >
                  <h4
                    className="font-display text-xl mb-1.5"
                    style={{ color: headingColors[idx % headingColors.length] }}
                  >
                    {item.term}
                  </h4>
                  <p className="text-sm text-[var(--ink-soft)] leading-relaxed">
                    {item.definition}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
