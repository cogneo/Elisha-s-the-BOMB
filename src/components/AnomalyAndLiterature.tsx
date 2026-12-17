import React, { useState } from 'react';
import { DepartmentIcon, StitchDivider, TwilightPortrait, TwilightSpiral } from './BrandMarks';
import { ANOMALY_POWERS, BOOK_EPISODES } from '../data/websiteData';

export const AnomalyAndLiterature: React.FC = () => {
  const [episodeIdx, setEpisodeIdx] = useState(0);
  const currentEpisode = BOOK_EPISODES[episodeIdx];

  return (
    <>
      {/* ================= 01 THE ANOMALY & SERVICES ================= */}
      <section
        id="anomaly"
        aria-labelledby="h-anomaly"
        className="py-16 lg:py-24 px-5 sm:px-8 lg:px-12 bg-[var(--bg)] border-b border-[var(--line)]"
      >
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10">
            <div className="flex items-baseline gap-5">
              <span className="font-display text-5xl sm:text-6xl text-[#D9A72E] leading-none">
                01
              </span>
              <div>
                <h2 id="h-anomaly" className="font-display text-3xl sm:text-5xl text-[#3478C6]">
                  The Anomaly · Case File #001
                </h2>
                <p className="text-[var(--ink-soft)] mt-1">
                  Empirical evidence confirming Elisha operates at 100% precision while fueled by homemade scones and deadpan pep talks.
                </p>
              </div>
            </div>
            <span className="font-mono-tabular text-sm text-[#2A9262]">
              STATUS: UNDEFUSABLE · GUARANTEE: THE BOMB
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {ANOMALY_POWERS.map((power, idx) => {
              const iconId =
                idx === 0
                  ? 'bakery'
                  : idx === 1
                  ? 'basting-bias'
                  : idx === 2
                  ? 'zero-day'
                  : 'peluche-cso';

              return (
                <article
                  key={power.code}
                  className="etb-box p-6 sm:p-7 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className="font-mono-tabular text-sm font-semibold uppercase tracking-widest"
                        style={{ color: power.accentHex }}
                      >
                        {power.code}
                      </span>
                      <div style={{ color: power.accentHex }}>
                        <DepartmentIcon id={iconId} className="w-10 h-10" />
                      </div>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl text-[var(--ink)]">
                      {power.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#D9A72E]">
                      {power.subtitle}
                    </p>
                    <p className="text-base text-[var(--ink-soft)] leading-relaxed">
                      {power.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="font-mono-tabular text-[var(--ink-soft)]">
                      {power.evidence}
                    </span>
                    <span className="font-semibold text-[#2A9262]">
                      {power.finePrint}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Empirical Summary Banner */}
          <div className="etb-box p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6 items-center">
            <div>
              <p className="dropcap text-base text-[#D6D2C8] leading-relaxed">
                Half deeply nerdy, half endlessly creative, and obsessive about every stitch and list, Elisha bridges custom garment tailoring (<span className="font-mono-tabular text-base text-[#2A9262]">241 + 3 ½</span>), ruthless password hygiene, and generous hospitality. Management attempted a de-escalation protocol in Q3; the response team was neutralized instantly by an unanswerable witty retort and a box of fresh scones.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 border-t lg:border-t-0 lg:border-l border-white/15 pt-5 lg:pt-0 lg:pl-6 text-sm">
              <div>
                <span className="font-mono-tabular text-2xl font-semibold text-[#D9A72E] block">
                  241 + 3 ½
                </span>
                <span className="text-[#B4AFA6]">Atelier seam allowance</span>
              </div>
              <div>
                <span className="font-mono-tabular text-2xl font-semibold text-[#2A9262] block">
                  0.00 ms
                </span>
                <span className="text-[#B4AFA6]">Tolerance for Password123</span>
              </div>
              <div>
                <span className="font-mono-tabular text-2xl font-semibold text-[#3478C6] block">
                  100%
                </span>
                <span className="text-[#B4AFA6]">Peluche perimeter audit</span>
              </div>
              <div>
                <span className="font-mono-tabular text-2xl font-semibold text-[#CE3E4A] block">
                  375°F
                </span>
                <span className="text-[#B4AFA6]">Emergency scone dispatch</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 02 THE FIFTH DIMENSION BOOK TWISTS ================= */}
      <section
        id="literature"
        aria-labelledby="h-literature"
        className="relative overflow-hidden py-16 lg:py-24 px-5 sm:px-8 lg:px-12 bg-[var(--band-alt)] border-b border-[var(--line)]"
      >
        <TwilightSpiral
          tilted
          spin
          className="absolute -right-24 -top-16 w-[440px] h-[440px] text-[#3478C6]/10"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div className="flex items-baseline gap-5">
              <span className="font-display text-5xl sm:text-6xl text-[#CE3E4A] leading-none">
                02
              </span>
              <div>
                <h2 id="h-literature" className="font-display text-3xl sm:text-5xl text-[#D9A72E]">
                  The Fifth Dimension Book Club
                </h2>
                <p className="text-[var(--ink-soft)] mt-1">
                  Because Elisha reads everything—each favorite book gets a 1959 Rod Serling broadcast twist starring family cast lore.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {BOOK_EPISODES.map((ep, idx) => (
                <button
                  key={ep.id}
                  type="button"
                  onClick={() => setEpisodeIdx(idx)}
                  aria-pressed={idx === episodeIdx}
                  className={`px-4 py-2 text-sm font-semibold rounded-[4px] shadow-[3px_4px_10px_rgba(0,0,0,0.8)] cursor-pointer transition-colors whitespace-nowrap ${
                    idx === episodeIdx
                      ? 'bg-[#D9A72E] text-[#050608]'
                      : 'bg-[#12151D] text-[var(--ink)] hover:text-[#D9A72E]'
                  }`}
                >
                  Episode 0{idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-6 items-stretch">
            <article className="relative overflow-hidden etb-box p-6 sm:p-8 flex flex-col justify-between gap-6">
              <TwilightPortrait
                character={currentEpisode.portrait}
                className="absolute -right-4 -bottom-4 w-44 h-52 opacity-15"
              />

              <div className="relative z-10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span
                    className="font-mono-tabular font-semibold"
                    style={{ color: currentEpisode.accentHex }}
                  >
                    {currentEpisode.episodeNum}
                  </span>
                  <span className="text-[var(--ink-soft)]">{currentEpisode.genre}</span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl text-[var(--ink)]">
                  {currentEpisode.title}
                </h3>

                <blockquote className="font-display text-xl sm:text-2xl text-[#D9A72E] leading-snug py-2">
                  &ldquo;{currentEpisode.narration}&rdquo;
                </blockquote>

                <p className="text-base text-[var(--ink-soft)] leading-relaxed">
                  {currentEpisode.synopsis}
                </p>

                <div className="etb-box-inner p-4">
                  <span className="font-mono-tabular text-sm uppercase tracking-widest text-[#2A9262] block mb-1">
                    The Fifth Dimension Twist
                  </span>
                  <p className="text-base text-[#F2EFE9] leading-relaxed">
                    {currentEpisode.twist}
                  </p>
                </div>
              </div>

              <div className="relative z-10 pt-4 border-t border-[var(--line)]">
                <span className="text-sm font-semibold text-[#3478C6] block mb-2">
                  Featured Episode Cast
                </span>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--ink-soft)]">
                  {currentEpisode.cast.map((member, i) => (
                    <React.Fragment key={member}>
                      <span>{member}</span>
                      {i < currentEpisode.cast.length - 1 && <span aria-hidden="true">·</span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </article>

            <div className="etb-box overflow-hidden flex flex-col justify-between">
              <div className="relative flex-1 min-h-[260px] overflow-hidden">
                <img
                  src="/src/assets/images/hero_twilight_library_1797471489849.jpg"
                  alt="Dark oak library desk with a glowing brass clock, open manuscript, and a spool of red thread"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute bottom-4 inset-x-5">
                  <span className="font-mono-tabular text-sm text-[#D9A72E] block mb-1">
                    Reading Room &amp; Doors/Floors Archive
                  </span>
                  <p className="font-display text-xl text-[#F2EFE9]">
                    Favorite Genres: Everything.
                  </p>
                </div>
              </div>
              <div className="p-5 border-t border-white/15 space-y-3">
                <p className="text-sm text-[#B4AFA6] leading-relaxed">
                  From classic mystery to architectural Doors &amp; Floors inspiration, every volume in Elisha&rsquo;s stack gets cataloged alongside a spool of primary crimson thread.
                </p>
                <StitchDivider variant="running" length={3} className="text-[#2A9262]" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
