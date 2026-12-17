import React, { useState } from 'react';
import { ChevronRight, Tv } from 'lucide-react';
import {
  BombEmblem,
  BrandWordmark,
  StitchDivider,
  TwilightFloatingElements,
  TwilightSpiral,
} from './BrandMarks';
import { BOMB_WHISPERS, TAGLINE_GROUPS } from '../data/brandData';

interface HeroVortexProps {
  onToast: (msg: string, whisper?: boolean) => void;
}

const PORTAL_SCENES = [
  {
    src: '/src/assets/images/hero_siamese_cso_1797471488291.jpg',
    label: 'CSO Peluche & The Hotline',
    alt: 'Seal-point Siamese cat sitting alertly on a walnut desk beside a vintage rotary phone and leather-bound books',
  },
  {
    src: '/src/assets/images/hero_twilight_atelier_1797471489645.jpg',
    label: 'The 241 + 3 ½ Cyber Atelier',
    alt: 'Vintage black sewing machine beside an illuminated blue silk drape and monochrome CRT terminal',
  },
  {
    src: '/src/assets/images/hero_bakery_scones_1797471489706.jpg',
    label: 'The Bomb-Ass Bakery',
    alt: 'Freshly baked scones and dark chocolate brownies beside an open hardcover book and reading glasses',
  },
];

export const HeroVortex: React.FC<HeroVortexProps> = ({ onToast }) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [monochromeSignal, setMonochromeSignal] = useState(false);
  const [sparks, setSparks] = useState<number[]>([]);
  const [whisperIdx, setWhisperIdx] = useState(0);
  const [taglineGroupIdx, setTaglineGroupIdx] = useState(0);

  const currentScene = PORTAL_SCENES[sceneIdx];
  const currentTagGroup = TAGLINE_GROUPS[taglineGroupIdx];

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
    <div id="top" className="bg-black border-b border-[var(--line)]">
      {/* ================= MAIN FULL-BLEED HERO BANNER ================= */}
      <section
        aria-labelledby="hero-heading"
        className="relative bg-[#050608] border-b border-[var(--line)] overflow-hidden"
      >
        {/* Full uncropped 16:9 hero video with zero overlays */}
        <video
          src="/assets/aistudio/elisha-hero-2_5012183f.mp4"
          poster="/assets/aistudio/elisha-hero-2_a75efdfc.jpeg"
          autoPlay
          loop
          muted
          playsInline
          aria-label="Animated Twilight Zone vortex behind Elisha working at her laptop with Peluche the Siamese cat and sewing patterns"
          className="w-full h-auto block"
        />

        {/* Hero Copy: stacked cleanly below on mobile/tablet, positioned over the dark left sky on desktop */}
        <div className="lg:absolute lg:inset-0 lg:flex lg:items-center">
          <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-8 lg:py-0">
            <div className="max-w-[540px] lg:max-w-[410px] xl:max-w-[480px] space-y-4 xl:space-y-5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#B4AFA6]">
                <span className="font-semibold uppercase tracking-[0.16em] text-[#3478C6]">
                  The Elisha Zone
                </span>
              </div>

              <h1 id="hero-heading" className="text-[#F2EFE9]">
                <BrandWordmark stacked bombHex="#D9A72E" />
              </h1>

              <blockquote className="text-base xl:text-lg text-[#E5E1D8] leading-relaxed">
                A standard Tuesday morning at the office. Ordinary spreadsheets. Routine meetings. Until one woman walked through the door&mdash;armed with a fresh batch of homemade scones, a Siamese cat named <strong className="text-[#D9A72E] font-semibold">Peluche</strong>, and a level of excellence that shattered the space-time continuum. You are now entering&hellip; <em className="text-[#F2EFE9] font-medium not-italic">The Elisha Zone.</em>
              </blockquote>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#anomaly"
                  className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-[4px] bg-[#2A9262] text-[#F2EFE9] font-semibold text-sm shadow-[4px_6px_14px_rgba(0,0,0,0.8)] hover:bg-[#D9A72E] hover:text-[#050608] transition-colors whitespace-nowrap shrink-0"
                >
                  Investigate the Anomaly
                </a>
                <a
                  href="#trivia"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3 text-sm font-semibold text-[#D9A72E] hover:text-[#3478C6] transition-colors whitespace-nowrap shrink-0"
                >
                  Play YDKJ Trivia
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#B4AFA6] pt-3 border-t border-white/15">
                <span className="text-[#D9A72E]">1959 Broadcast Noir</span>
                <span aria-hidden="true">·</span>
                <span>Cybersecurity &amp; Sewing</span>
                <span aria-hidden="true">·</span>
                <span>Homemade Scones</span>
                <span aria-hidden="true">·</span>
                <span>CSO: Peluche</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECONDARY BROADCAST PORTAL & TAGLINE DECK ================= */}
      <section className="py-12 lg:py-16 px-5 sm:px-8 lg:px-12 bg-[#050608]">
        <div className="max-w-[1200px] mx-auto space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 items-stretch">
            {/* Interactive Broadcast Portal Viewport */}
            <div className="relative min-h-[340px] etb-box overflow-hidden flex flex-col justify-between p-5 sm:p-6">
              <TwilightFloatingElements className="absolute inset-0 w-full h-full opacity-70" />
              <TwilightSpiral
                spin
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[115%] h-[115%] text-[#F2EFE9]/10"
              />

              <div className="relative z-10 flex items-center justify-between gap-2 text-sm">
                <span className="font-mono-tabular text-[#D9A72E]">
                  {currentScene.label}
                </span>
                <button
                  type="button"
                  onClick={() => setMonochromeSignal((m) => !m)}
                  aria-pressed={monochromeSignal}
                  className="inline-flex items-center gap-1.5 min-h-[34px] px-3 etb-box-inner text-sm font-semibold text-[#F2EFE9] hover:text-[#D9A72E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Tv className="w-3.5 h-3.5 text-[#3478C6]" />
                  {monochromeSignal ? 'Restore Color Signal' : '1959 B&W Signal'}
                </button>
              </div>

              <div className="relative z-10 my-4 aspect-[16/9] w-full rounded-[4px] bg-[#080A0E] shadow-[6px_8px_18px_rgba(0,0,0,0.88)] overflow-hidden group">
                <img
                  src={currentScene.src}
                  alt={currentScene.alt}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover transition-all duration-500 ${
                    monochromeSignal
                      ? 'grayscale contrast-125 group-hover:grayscale-0 group-hover:contrast-100'
                      : 'grayscale-0'
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />

                {sparks.map((id) => (
                  <span
                    key={id}
                    className="absolute inset-0 m-auto w-28 h-28 rounded-full pointer-events-none animate-spark-wave"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(217,167,46,0.65) 0%, rgba(206,62,74,0.3) 45%, rgba(217,167,46,0) 75%)',
                    }}
                  />
                ))}

                <button
                  type="button"
                  onClick={handleBombTap}
                  aria-label="Tap the E-Bomb seal for a broadcast whisper"
                  className="absolute bottom-3 right-3 p-2 etb-box-inner text-[#D9A72E] hover:bg-[#D9A72E] hover:text-[#050608] transition-colors cursor-pointer"
                  style={{ '--bomb-knockout': '#181C26' } as React.CSSProperties}
                >
                  <BombEmblem className="w-8 h-9" />
                </button>

                <span className="absolute bottom-3 left-3 font-mono-tabular text-sm text-[#F2EFE9] etb-box-inner px-2.5 py-1">
                  {monochromeSignal ? 'HOVER TO SHATTER B&W' : 'TECHNICOLOR ANOMALY'}
                </span>
              </div>

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {PORTAL_SCENES.map((sc, idx) => (
                    <button
                      key={sc.label}
                      type="button"
                      onClick={() => setSceneIdx(idx)}
                      aria-pressed={idx === sceneIdx}
                      className={`px-3 py-1.5 text-sm font-mono-tabular rounded-[4px] shadow-[3px_4px_10px_rgba(0,0,0,0.8)] cursor-pointer transition-colors whitespace-nowrap ${
                        idx === sceneIdx
                          ? 'bg-[#D9A72E] text-[#050608] font-semibold'
                          : 'bg-[#181C26] text-[#B4AFA6] hover:text-[#D9A72E]'
                      }`}
                    >
                      CH 0{idx + 1}
                    </button>
                  ))}
                </div>
                <span className="text-sm text-[#B4AFA6]">
                  Tap Bomb seal for transmission
                </span>
              </div>
            </div>

            {/* Interactive Tagline Deck */}
            <div className="etb-box p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-[var(--line)]">
                  <span className="font-display text-2xl text-[#D9A72E]">
                    Broadcast Taglines
                  </span>
                  <span className="font-mono-tabular text-sm text-[#2A9262]">
                    SEAM: 241 + 3 ½
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {TAGLINE_GROUPS.map((grp, idx) => (
                    <button
                      key={grp.category}
                      type="button"
                      onClick={() => setTaglineGroupIdx(idx)}
                      aria-pressed={idx === taglineGroupIdx}
                      className={`px-3 py-1.5 text-sm font-medium rounded-[4px] shadow-[3px_4px_10px_rgba(0,0,0,0.75)] cursor-pointer transition-colors whitespace-nowrap ${
                        idx === taglineGroupIdx
                          ? 'bg-[#D9A72E] text-[#050608] font-semibold'
                          : 'bg-[#181C26] text-[var(--ink-soft)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {grp.category.split(' (')[0]}
                    </button>
                  ))}
                </div>

                <div className="space-y-3">
                  {currentTagGroup.lines.map((line, i) => (
                    <div
                      key={line}
                      className="flex items-baseline gap-3 pb-2.5 border-b border-[var(--line)] last:border-b-0 last:pb-0"
                    >
                      <span
                        className="font-mono-tabular text-sm font-semibold shrink-0"
                        style={{ color: currentTagGroup.accentHex }}
                      >
                        0{i + 1}
                      </span>
                      <p className="text-base text-[var(--ink)] leading-snug">{line}</p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-sm text-[var(--ink-soft)] pt-3 border-t border-[var(--line)]">
                Click the Bomb emblem on the monitor to cycle live Fifth Dimension transmissions.
              </p>
            </div>
          </div>

          <div className="text-[#2A9262]">
            <StitchDivider variant="rule" length={9} />
          </div>
        </div>
      </section>
    </div>
  );
};
