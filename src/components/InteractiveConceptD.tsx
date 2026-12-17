import React, { useEffect, useState } from 'react';
import {
  Scissors,
  ShieldCheck,
  Sparkles,
  Lock,
  Unlock,
  RotateCcw,
  ChevronDown,
  Menu,
  X,
  AlertTriangle,
  Cat,
} from 'lucide-react';
import { BombEmblem, BrandWordmark, TwilightPortrait, TwilightSpiral } from './BrandMarks';
import {
  CAREER_OPENINGS,
  DIS_OR_DAT_ITEMS,
  SITEMAP_BLUEPRINT,
  YDKJ_QUESTIONS,
} from '../data/brandData';

interface InteractiveConceptDProps {
  onToast: (msg: string, whisper?: boolean) => void;
}

const BOMB_HOTSPOTS = [
  {
    id: 'fuse',
    label: '01 · Sparking Fuse',
    posClass: 'top-2 right-2',
    title: 'Short Fuse Protocol',
    spec: 'Spark Crimson #CE3E4A core with Dimension Yellow #D9A72E rays.',
    detail: 'Zero tolerance for sketchy links, Password123, or unpatched production code.',
  },
  {
    id: 'monogram',
    label: '02 · Chiseled "E"',
    posClass: 'top-1/2 left-2 -translate-y-1/2',
    title: 'Twilight Zone Wedge "E"',
    spec: 'Hand-cut flared triangular serifs knocked cleanly into black space.',
    detail: 'Echoes the asymmetric geometry of 1959 Fifth Dimension title cards.',
  },
  {
    id: 'stitch',
    label: '03 · 241 + 3 ½ Ring',
    posClass: 'bottom-3 left-2',
    title: 'Atelier Stitch Perimeter',
    spec: 'Dashed 1.4px inner running stitch calibrated to 241 + 3 ½.',
    detail: 'Honors Elisha’s tailoring precision—stitching up firewall holes before they unravel.',
  },
  {
    id: 'collar',
    label: '04 · Vault Collar',
    posClass: 'top-10 left-3',
    title: 'Encrypted Neck Collar',
    spec: 'Sharp 90° structural collar locking fuse geometry to the sphere.',
    detail: 'Maintains a 1x sphere-radius clear zone around the silhouette at all times.',
  },
  {
    id: 'cso',
    label: '05 · Peluche Seal',
    posClass: 'bottom-3 right-2',
    title: 'Chief Security Officer Sign-Off',
    spec: 'Audited silently by Peluche the Siamese cat ("teddy bear" in Spanish).',
    detail: 'No deployment passes inspection until treats and zero-day audits balance out.',
  },
];

const THREAD_WIRES = [
  { id: 'blue', name: 'Twilight Blue Overlock', hex: '#3478C6', stitch: '241 + 3 ½' },
  { id: 'green', name: 'Atelier Green Firewall', hex: '#2A9262', stitch: 'Basting Lock' },
  { id: 'red', name: 'Spark Crimson Lead', hex: '#CE3E4A', stitch: 'Serge Bias' },
  { id: 'yellow', name: 'Dimension Yellow Twine', hex: '#D9A72E', stitch: 'Double Hem' },
];

const CONFETTI_SPECS = [
  { tx: '-88px', ty: '-74px', rot: '-210deg', color: '#D9A72E' },
  { tx: '-54px', ty: '-98px', rot: '160deg', color: '#CE3E4A' },
  { tx: '12px', ty: '-105px', rot: '-140deg', color: '#3478C6' },
  { tx: '64px', ty: '-88px', rot: '220deg', color: '#2A9262' },
  { tx: '96px', ty: '-52px', rot: '-190deg', color: '#D9A72E' },
  { tx: '-98px', ty: '28px', rot: '145deg', color: '#3478C6' },
  { tx: '-42px', ty: '72px', rot: '-260deg', color: '#2A9262' },
  { tx: '38px', ty: '68px', rot: '280deg', color: '#CE3E4A' },
  { tx: '88px', ty: '42px', rot: '-175deg', color: '#2A9262' },
  { tx: '0px', ty: '-68px', rot: '310deg', color: '#D9A72E' },
  { tx: '-68px', ty: '-22px', rot: '195deg', color: '#3478C6' },
  { tx: '58px', ty: '-14px', rot: '-235deg', color: '#CE3E4A' },
];

const ROI_METRICS = [
  { quarter: 'Q1', metric: '241 + 3 ½ Seam Tolerance', result: '0.00 mm drift', badge: 'Atelier Certified', hex: '#2A9262' },
  { quarter: 'Q2', metric: 'Password123 Attempts Blocked', result: '1,402 rejected', badge: 'Zero-Day Hold', hex: '#CE3E4A' },
  { quarter: 'Q3', metric: 'De-escalation Scones Baked', result: '84 warm batches', badge: '100% Morale', hex: '#D9A72E' },
  { quarter: 'Q4', metric: 'Peluche Midnight Cursor Audits', result: '365 nights', badge: 'Treat Balanced', hex: '#3478C6' },
];

function disemvowelText(input: string): string {
  return input.replace(/[aeiouAEIOU]/g, '');
}

export const InteractiveConceptD: React.FC<InteractiveConceptDProps> = ({ onToast }) => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [activeHotspot, setActiveHotspot] = useState(BOMB_HOTSPOTS[0].id);

  const [ydkjTab, setYdkjTab] = useState<'disordat' | 'mashup'>('disordat');
  const [dodIndex, setDodIndex] = useState(0);
  const [dodScore, setDodScore] = useState(0);
  const [dodFeedback, setDodFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [dodDone, setDodDone] = useState(false);

  const [mashIdx, setMashIdx] = useState(0);
  const [mashScore, setMashScore] = useState(0);
  const [mashFeedback, setMashFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [mashDone, setMashDone] = useState(false);
  const [screwActive, setScrewActive] = useState(true);
  const [vaultUnlocked, setVaultUnlocked] = useState(false);
  const [vaultPass, setVaultPass] = useState('');

  const [cutWires, setCutWires] = useState<string[]>([]);
  const [confettiKey, setConfettiKey] = useState(0);

  const [patrolOn, setPatrolOn] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 40, y: 40 });

  const [rejectedRole, setRejectedRole] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setRejectedRole(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!patrolOn) return;
    const onMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [patrolOn]);

  const handleDodGuess = (choice: 'sewing' | 'cyber') => {
    if (dodFeedback || dodDone) return;
    const item = DIS_OR_DAT_ITEMS[dodIndex];
    const ok = item.answer === choice;
    if (ok) setDodScore((s) => s + 1);
    setDodFeedback({
      ok,
      text: `${ok ? 'Correct!' : 'Screwed yourself!'} ${item.note}`,
    });
  };

  const nextDod = () => {
    setDodFeedback(null);
    if (dodIndex + 1 >= DIS_OR_DAT_ITEMS.length) {
      setDodDone(true);
    } else {
      setDodIndex((i) => i + 1);
    }
  };

  const resetDod = () => {
    setDodIndex(0);
    setDodScore(0);
    setDodFeedback(null);
    setDodDone(false);
  };

  const handleMashOption = (opt: { label: string; correct: boolean; feedback: string }) => {
    if (mashFeedback || mashDone) return;
    if (opt.correct) setMashScore((s) => s + 1000);
    setMashFeedback({ ok: opt.correct, text: opt.feedback });
  };

  const nextMash = () => {
    setMashFeedback(null);
    if (mashIdx + 1 >= YDKJ_QUESTIONS.length) {
      setMashDone(true);
    } else {
      setMashIdx((i) => i + 1);
    }
  };

  const resetMash = () => {
    setMashIdx(0);
    setMashScore(0);
    setMashFeedback(null);
    setMashDone(false);
  };

  const handleCutWire = (id: string) => {
    if (cutWires.includes(id)) return;
    setCutWires((prev) => [...prev, id]);
    setConfettiKey((k) => k + 1);
    onToast('Defusal Failed! Elisha remains legally and mathematically the bomb.', true);
  };

  const currentHotspot = BOMB_HOTSPOTS.find((h) => h.id === activeHotspot) || BOMB_HOTSPOTS[0];
  const currentMash = YDKJ_QUESTIONS[mashIdx];
  const defusalAttempted = cutWires.length > 0;

  return (
    <>
      {/* ================= 07 WEB UI, SITEMAP & INTERACTIVE CONCEPT D ================= */}
      <section
        id="ui"
        aria-labelledby="h-ui"
        className="chapter-band py-14 lg:py-24 px-5 sm:px-8 lg:px-12 bg-[var(--band-alt)] border-t border-[var(--line)]"
      >
        <div className="max-w-[1160px] mx-auto">
          <div className="flex items-baseline gap-5 mb-10">
            <span className="font-display text-5xl sm:text-6xl text-[#D9A72E] leading-none">
              07
            </span>
            <div>
              <h2 id="h-ui" className="font-display text-3xl sm:text-5xl text-[#3478C6]">
                Web UI, sitemap &amp; interactive Concept D
              </h2>
              <p className="text-[var(--ink-soft)] mt-1">
                Information architecture, all-black component states, YDKJ trivia with Screw mechanics, and the undefusable thread puzzle.
              </p>
            </div>
          </div>

          {/* 9-Page Site Map Blueprint */}
          <h3 className="font-display text-2xl sm:text-3xl text-[#2A9262] mb-2">
            Concept D nine-page site architecture
          </h3>
          <p className="text-sm text-[var(--ink-soft)] mb-5">
            Every page pairs Rod Serling broadcast gravity with corporate parody governance and sewing-atelier precision.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {SITEMAP_BLUEPRINT.map((pg, idx) => {
              const titleColors = ['#3478C6', '#2A9262', '#CE3E4A', '#D9A72E'];
              return (
                <div
                  key={pg.code}
                  className="border border-[var(--line)] bg-[var(--surface)] p-5 flex flex-col justify-between gap-2"
                >
                  <div>
                    <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-widest text-[#D9A72E] block mb-1">
                      {pg.code}
                    </span>
                    <h4
                      className="font-display text-xl"
                      style={{ color: titleColors[idx % titleColors.length] }}
                    >
                      {pg.title}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--ink-soft)] leading-relaxed">
                    {pg.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Primary Navigation Bar Prototype */}
          <h3 className="font-display text-2xl sm:text-3xl text-[#CE3E4A] mb-2">
            Primary navigation bar prototype
          </h3>
          <p className="text-sm text-[var(--ink-soft)] mb-4">
            Single-row navigation on black ground with broadcast dropdowns, keyboard Escape dismissal, and mobile collapse.
          </p>
          <div className="border border-[var(--line)] bg-[var(--surface)] overflow-visible mb-12">
            <div className="px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4 border-b border-[var(--line)]">
              <div className="flex items-center gap-3 shrink-0" style={{ '--bomb-knockout': 'var(--surface)' } as React.CSSProperties}>
                <BombEmblem className="w-8 h-9 text-[#D9A72E]" />
                <BrandWordmark compact className="text-[var(--ink)]" bombHex="#D9A72E" />
              </div>

              <nav aria-label="Concept D prototype navigation" className="hidden lg:flex items-center gap-1 relative">
                {[
                  {
                    id: 'dimension',
                    label: 'Fifth Dimension',
                    links: ['Episode 01: Time Enough at Last', 'The Brian Lee & Lisa Casebook', 'Reading List Twists'],
                  },
                  {
                    id: 'atelier',
                    label: 'Atelier & Cyber',
                    links: ['241 + 3 ½ Pattern Specs', 'Firewall Seams', 'Ban Password123 Policy'],
                  },
                  {
                    id: 'governance',
                    label: 'Governance',
                    links: ['Org Chart (All Roads -> Elisha)', 'CSO Peluche Briefings', 'ROI(E) Investor Report'],
                  },
                ].map((menu) => (
                  <div
                    key={menu.id}
                    className="relative"
                    onMouseEnter={() => setOpenMenu(menu.id)}
                    onMouseLeave={() => setOpenMenu(null)}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenMenu((m) => (m === menu.id ? null : menu.id))}
                      aria-expanded={openMenu === menu.id}
                      className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-[var(--ink)] hover:text-[#D9A72E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {menu.label}
                      <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                    </button>
                    {openMenu === menu.id && (
                      <div className="absolute left-0 top-full pt-1.5 z-30 min-w-[240px]">
                        <div className="border border-[var(--line)] bg-black shadow-2xl p-2 space-y-1">
                          {menu.links.map((lk) => (
                            <button
                              key={lk}
                              type="button"
                              onClick={() => {
                                setOpenMenu(null);
                                onToast(`Navigated to: ${lk}`);
                              }}
                              className="w-full text-left px-3 py-2 text-xs font-medium text-[var(--ink-soft)] hover:text-[#D9A72E] hover:bg-white/5 transition-colors cursor-pointer"
                            >
                              {lk}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                <a
                  href="#ydkj-widget"
                  className="px-3 py-2 text-sm font-medium text-[var(--ink)] hover:text-[#3478C6] transition-colors whitespace-nowrap shrink-0"
                >
                  YDKJ Trivia
                </a>
                <a
                  href="#bakery-spec"
                  className="px-3 py-2 text-sm font-medium text-[var(--ink)] hover:text-[#2A9262] transition-colors whitespace-nowrap shrink-0"
                >
                  Bakery
                </a>
              </nav>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="#defusal-widget"
                  className="hidden sm:inline-flex items-center justify-center min-h-[38px] px-4 bg-[#D9A72E] text-[#050608] text-xs font-semibold hover:bg-[#F2EFE9] transition-colors whitespace-nowrap shrink-0"
                >
                  Cut the Thread
                </a>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((v) => !v)}
                  aria-label="Toggle mobile navigation prototype"
                  className="lg:hidden w-9 h-9 border border-[var(--line)] grid place-items-center text-[var(--ink)] cursor-pointer"
                >
                  {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </button>
              </div>
            </div>
            {mobileMenuOpen && (
              <div className="lg:hidden p-4 bg-black border-t border-[var(--line)] space-y-2 text-sm">
                <p className="font-semibold text-[#D9A72E]">Fifth Dimension · Atelier &amp; Cyber · Governance</p>
                <p className="text-xs text-[var(--ink-soft)]">
                  Mobile drawer preview collapsed cleanly under 1024px breakpoint.
                </p>
              </div>
            )}
          </div>

          {/* Buttons & Interactive States */}
          <h3 className="font-display text-2xl sm:text-3xl text-[#D9A72E] mb-2">
            Buttons &amp; interactive states
          </h3>
          <p className="text-sm text-[var(--ink-soft)] mb-4">
            Minimum 44px touch targets pairing pitch black grounds with balanced Blue, Green, Red, and Yellow highlight CTAs.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-14">
            <div className="border border-[var(--line)] bg-black text-[#F2EFE9] p-6 space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-[#D9A72E]">
                <span>Pitch Black Primary Stage</span>
                <span>#000000</span>
              </div>
              <div className="flex flex-wrap gap-3 items-center">
                <button
                  type="button"
                  onClick={() => onToast('Yellow Highlight CTA triggered')}
                  className="min-h-[44px] px-5 bg-[#D9A72E] text-[#050608] text-sm font-semibold hover:bg-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Yellow Highlight
                </button>
                <button
                  type="button"
                  onClick={() => onToast('Twilight Blue CTA triggered')}
                  className="min-h-[44px] px-5 bg-[#3478C6] text-[#F2EFE9] text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
                >
                  Blue Action
                </button>
                <button
                  type="button"
                  onClick={() => onToast('Spark Crimson focus state active')}
                  className="min-h-[44px] px-5 bg-[#CE3E4A] text-[#F2EFE9] text-sm font-semibold ring-3 ring-[#D9A72E] ring-offset-2 ring-offset-black cursor-pointer whitespace-nowrap shrink-0"
                >
                  Red + Focus
                </button>
                <button
                  type="button"
                  disabled
                  className="min-h-[44px] px-5 bg-white/10 text-white/35 text-sm font-semibold cursor-not-allowed whitespace-nowrap shrink-0"
                >
                  Disabled
                </button>
              </div>
            </div>

            <div className="border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] p-6 space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-[#2A9262]">
                <span>Obsidian Surface Secondary</span>
                <span>#0D0F14</span>
              </div>
              <div className="flex flex-wrap gap-3 items-center">
                <button
                  type="button"
                  onClick={() => onToast('Atelier Green pass triggered')}
                  className="min-h-[44px] px-5 bg-[#2A9262] text-[#F2EFE9] text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
                >
                  Green Pass
                </button>
                <button
                  type="button"
                  onClick={() => onToast('Monochrome outline triggered')}
                  className="min-h-[44px] px-5 border border-[var(--line)] text-[var(--ink)] text-sm font-semibold hover:border-[#D9A72E] hover:text-[#D9A72E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Outline
                </button>
                <button
                  type="button"
                  onClick={() => onToast('Ghost broadcast link clicked')}
                  className="min-h-[44px] px-3 text-sm font-semibold text-[#3478C6] hover:text-[#D9A72E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Ghost Link →
                </button>
                <button
                  type="button"
                  disabled
                  className="min-h-[44px] px-5 border border-[var(--line)] text-[var(--ink-soft)] opacity-45 text-sm font-semibold cursor-not-allowed whitespace-nowrap shrink-0"
                >
                  Disabled
                </button>
              </div>
            </div>
          </div>

          {/* 3-Column Interactive Concept D Widgets */}
          <h3 className="font-display text-2xl sm:text-3xl text-[#3478C6] mb-2">
            Interactive Concept D modules
          </h3>
          <p className="text-sm text-[var(--ink-soft)] mb-6">
            Inspect the chiseled Bomb emblem, play the You Don&rsquo;t Know Jack trivia engine, or attempt to cut a thread and defuse the Bomb.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* WIDGET 1: ANATOMY OF THE E-BOMB */}
            <div className="lg:col-span-4 relative overflow-hidden border border-[var(--line)] bg-[var(--surface)] p-6 flex flex-col justify-between gap-5">
              <TwilightPortrait
                character="fedora"
                className="z-0 absolute -right-5 -bottom-4 w-36 h-44 text-[#3478C6]/12"
              />
              <div className="relative z-10">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#3478C6] block mb-1">
                  Interactive Inspector
                </span>
                <h4 className="font-display text-2xl text-[var(--ink)]">
                  Anatomy of the E-Bomb
                </h4>
                <p className="text-xs text-[var(--ink-soft)] mt-1">
                  Select any numbered marker to inspect construction rules and easter eggs.
                </p>
              </div>

              <div
                className="relative z-10 h-64 bg-black border border-[var(--line)] grid place-items-center"
                style={{ '--bomb-knockout': '#000000' } as React.CSSProperties}
              >
                <BombEmblem className="w-28 h-32 text-[#3478C6]" />
                {BOMB_HOTSPOTS.map((spot, idx) => {
                  const active = spot.id === activeHotspot;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspot(spot.id)}
                      aria-pressed={active}
                      className={`absolute ${spot.posClass} min-h-[28px] px-2.5 text-[11px] font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-[#D9A72E] text-[#050608] scale-105'
                          : 'bg-[#0D0F14] text-[#F2EFE9] border border-white/20 hover:border-[#D9A72E]'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="relative z-10 bg-black/90 p-4 border border-[var(--line)] space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <strong className="font-display text-lg text-[#D9A72E]">
                    {currentHotspot.title}
                  </strong>
                  <span className="font-mono-tabular text-[11px] text-[#2A9262]">
                    {currentHotspot.label}
                  </span>
                </div>
                <p className="font-mono-tabular text-[11px] text-[#B4AFA6]">
                  {currentHotspot.spec}
                </p>
                <p className="text-xs text-[#B4AFA6] leading-relaxed pt-1">
                  {currentHotspot.detail}
                </p>
              </div>
            </div>

            {/* WIDGET 2: YDKJ TRIVIA ENGINE */}
            <div
              id="ydkj-widget"
              className="lg:col-span-4 relative overflow-hidden border border-[var(--line)] bg-black text-[#F2EFE9] p-6 flex flex-col justify-between gap-5"
            >
              <TwilightPortrait
                character="bemis"
                className="z-0 absolute -right-4 bottom-8 w-44 h-52 text-[#D9A72E]/14"
              />
              <div className="relative z-10 flex flex-col justify-between gap-5 flex-1">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#D9A72E]">
                    Broadcast Studio 1959
                  </span>
                  <span className="font-mono-tabular text-xs text-[#B4AFA6]">
                    {ydkjTab === 'disordat' ? `Score: ${dodScore}/${DIS_OR_DAT_ITEMS.length}` : `$${mashScore}`}
                  </span>
                </div>
                <h4 className="font-display text-2xl text-[#CE3E4A]">
                  You Don&rsquo;t Know Jack: Concept D
                </h4>

                <div className="flex gap-2 mt-3">
                  <button
                    type="button"
                    onClick={() => setYdkjTab('disordat')}
                    className={`flex-1 py-2 px-3 text-xs font-semibold border cursor-pointer transition-colors whitespace-nowrap ${
                      ydkjTab === 'disordat'
                        ? 'bg-[#D9A72E] text-[#050608] border-[#D9A72E]'
                        : 'border-white/20 text-[#F2EFE9]/80 hover:border-[#D9A72E]'
                    }`}
                  >
                    DisOrDat
                  </button>
                  <button
                    type="button"
                    onClick={() => setYdkjTab('mashup')}
                    className={`flex-1 py-2 px-3 text-xs font-semibold border cursor-pointer transition-colors whitespace-nowrap ${
                      ydkjTab === 'mashup'
                        ? 'bg-[#CE3E4A] text-[#F2EFE9] border-[#CE3E4A]'
                        : 'border-white/20 text-[#F2EFE9]/80 hover:border-[#CE3E4A]'
                    }`}
                  >
                    Mashups &amp; Screw
                  </button>
                </div>
              </div>

              {ydkjTab === 'disordat' ? (
                dodDone ? (
                  <div className="bg-[#0D0F14] border border-[#D9A72E]/50 p-5 text-center space-y-3 my-auto">
                    <Sparkles className="w-7 h-7 text-[#D9A72E] mx-auto" />
                    <p className="font-display text-2xl text-[#D9A72E]">
                      You did great! (but not as good as Elisha!)
                    </p>
                    <p className="text-xs text-[#B4AFA6]">
                      Final DisOrDat tally: {dodScore} of {DIS_OR_DAT_ITEMS.length} stitches &amp; exploits identified.
                    </p>
                    <button
                      type="button"
                      onClick={resetDod}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-4 bg-[#D9A72E] text-[#050608] text-xs font-semibold cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Play DisOrDat again
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4 my-auto">
                    <div className="bg-[#0D0F14] border border-white/10 p-5 text-center">
                      <span className="font-mono-tabular text-[11px] uppercase tracking-widest text-[#D9A72E] block mb-2">
                        Item {dodIndex + 1} of {DIS_OR_DAT_ITEMS.length} · Stitch or Cyber Attack?
                      </span>
                      <p className="font-display text-3xl text-[#F2EFE9]">
                        {DIS_OR_DAT_ITEMS[dodIndex].term}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => handleDodGuess('sewing')}
                        disabled={!!dodFeedback}
                        className="min-h-[46px] bg-[#2A9262] text-[#F2EFE9] text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50"
                      >
                        Sewing Stitch
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDodGuess('cyber')}
                        disabled={!!dodFeedback}
                        className="min-h-[46px] bg-[#CE3E4A] text-[#F2EFE9] text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50"
                      >
                        Cyber Attack
                      </button>
                    </div>
                    {dodFeedback && (
                      <div className="bg-[#0D0F14] border border-white/15 p-3.5 space-y-2.5 text-xs">
                        <p className={dodFeedback.ok ? 'text-[#D9A72E] font-semibold' : 'text-[#F2EFE9]'}>
                          {dodFeedback.text}
                        </p>
                        <button
                          type="button"
                          onClick={nextDod}
                          className="w-full min-h-[36px] bg-[#3478C6] text-[#F2EFE9] font-semibold cursor-pointer"
                        >
                          {dodIndex + 1 >= DIS_OR_DAT_ITEMS.length ? 'See Verdict →' : 'Next Clue →'}
                        </button>
                      </div>
                    )}
                  </div>
                )
              ) : mashDone ? (
                <div className="bg-[#0D0F14] border border-[#D9A72E]/50 p-5 text-center space-y-3 my-auto">
                  <Sparkles className="w-7 h-7 text-[#D9A72E] mx-auto" />
                  <p className="font-display text-2xl text-[#D9A72E]">
                    You did great! (but not as good as Elisha!)
                  </p>
                  <p className="text-xs text-[#B4AFA6]">
                    Broadcast Payout: <span className="font-mono-tabular">${mashScore}</span> · Elisha’s High Score: <span className="font-mono-tabular">$∞</span>
                  </p>
                  <button
                    type="button"
                    onClick={resetMash}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-4 bg-[#D9A72E] text-[#050608] text-xs font-semibold cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Replay Mashup Rounds
                  </button>
                </div>
              ) : (
                <div className="space-y-3 my-auto">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold text-[#D9A72E] uppercase tracking-wider truncate">
                      {currentMash.category}
                    </span>
                    {currentMash.screw && (
                      <button
                        type="button"
                        onClick={() => setScrewActive((s) => !s)}
                        className="px-2 py-0.5 bg-[#CE3E4A] text-[#F2EFE9] font-mono-tabular text-[10px] cursor-pointer shrink-0"
                      >
                        {screwActive ? `Screw: ${currentMash.screw}` : 'Screw: Off'}
                      </button>
                    )}
                  </div>

                  <p className="text-sm text-[#F2EFE9] leading-snug">
                    {currentMash.prompt}
                  </p>
                  {currentMash.subDetail && (
                    <p className="font-mono-tabular text-[11px] text-[#D9A72E] bg-[#0D0F14] border border-white/10 p-2.5 leading-relaxed">
                      {currentMash.subDetail}
                    </p>
                  )}

                  {currentMash.screw === 'mirror' && !vaultUnlocked ? (
                    <div className="bg-[#0D0F14] border border-[#CE3E4A]/50 p-3 space-y-2 text-xs">
                      <div className="flex items-center gap-1.5 font-semibold text-[#D9A72E]">
                        <Lock className="w-3.5 h-3.5" />
                        Peluche Password Screw Active
                      </div>
                      <p className="text-[#B4AFA6]">
                        Password123 is banned. Enter Peluche’s passkey (<span className="font-mono-tabular text-[#2A9262]">MEOW</span>) or ask CSO Peluche to unfreeze options.
                      </p>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={vaultPass}
                          onChange={(e) => {
                            const val = e.target.value;
                            setVaultPass(val);
                            if (val.trim().toUpperCase() === 'MEOW') {
                              setVaultUnlocked(true);
                              onToast('Peluche unlocked the trivia console!');
                            }
                          }}
                          placeholder="Type MEOW..."
                          aria-label="Enter CSO password MEOW"
                          className="flex-1 px-2.5 py-1.5 bg-black border border-white/20 text-xs font-mono-tabular text-[#F2EFE9]"
                        />
                        <button
                          type="button"
                          onClick={() => setVaultUnlocked(true)}
                          className="px-3 py-1.5 bg-[#D9A72E] text-[#050608] font-semibold cursor-pointer whitespace-nowrap"
                        >
                          Ask Peluche
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      {currentMash.options.map((opt) => {
                        const isDisemvowel = screwActive && currentMash.screw === 'disemvoweled';
                        const isMirror = screwActive && currentMash.screw === 'mirror';
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => handleMashOption(opt)}
                            disabled={!!mashFeedback}
                            className="w-full text-left px-3 py-2 bg-[#0D0F14] border border-white/10 hover:border-[#3478C6] text-xs font-medium text-[#F2EFE9] transition-colors cursor-pointer disabled:opacity-60"
                          >
                            <span
                              className="inline-block"
                              style={isMirror ? { transform: 'scaleX(-1)' } : undefined}
                            >
                              {isDisemvowel ? disemvowelText(opt.label) : opt.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {mashFeedback && (
                    <div className="bg-[#0D0F14] border border-white/15 p-3 space-y-2 text-xs">
                      <span className={mashFeedback.ok ? 'text-[#2A9262] font-semibold block' : 'text-[#F2EFE9] block'}>
                        {mashFeedback.text}
                      </span>
                      <button
                        type="button"
                        onClick={nextMash}
                        className="w-full min-h-[34px] bg-[#3478C6] text-[#F2EFE9] font-semibold cursor-pointer"
                      >
                        {mashIdx + 1 >= YDKJ_QUESTIONS.length ? 'Final Scoreboard →' : 'Next Round →'}
                      </button>
                    </div>
                  )}
                </div>
              )}

              <p className="text-[11px] text-[#B4AFA6] border-t border-white/10 pt-3">
                Canonical Rule: Every trivia session concludes by affirming Elisha remains unbeatable.
              </p>
              </div>
            </div>

            {/* WIDGET 3: THREAD-CUTTING DEFUSAL MINI-GAME + PELUCHE PATROL */}
            <div
              id="defusal-widget"
              className="lg:col-span-4 border border-[var(--line)] bg-[var(--surface)] p-6 flex flex-col justify-between gap-5 relative overflow-hidden"
            >
              {confettiKey > 0 && (
                <div
                  key={confettiKey}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 grid place-items-center z-20"
                >
                  {CONFETTI_SPECS.map((c, idx) => (
                    <span
                      key={idx}
                      className="absolute w-2.5 h-2.5 animate-confetti"
                      style={
                        {
                          backgroundColor: c.color,
                          '--tx': c.tx,
                          '--ty': c.ty,
                          '--rot': c.rot,
                        } as React.CSSProperties
                      }
                    />
                  ))}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#2A9262]">
                    241 + 3 ½ Calibration Puzzle
                  </span>
                  <span className="font-mono-tabular text-[11px] text-[var(--ink-soft)]">
                    CSO: Peluche
                  </span>
                </div>
                <h4 className="font-display text-2xl text-[var(--ink)]">
                  Cut the right thread to free the cat
                </h4>
                <p className="text-xs text-[var(--ink-soft)] mt-1">
                  Choose a thread to defuse the network bomb. Warning: attempting defusal violates Concept D physics.
                </p>
              </div>

              <div className="bg-black border border-[var(--line)] p-4 space-y-2.5">
                {THREAD_WIRES.map((wire) => {
                  const isCut = cutWires.includes(wire.id);
                  return (
                    <button
                      key={wire.id}
                      type="button"
                      onClick={() => handleCutWire(wire.id)}
                      disabled={isCut}
                      className={`w-full flex items-center justify-between gap-3 p-2.5 border text-left transition-all cursor-pointer ${
                        isCut
                          ? 'border-dashed border-[#CE3E4A]/60 bg-[#CE3E4A]/10 opacity-70 cursor-default'
                          : 'border-white/15 bg-[#0D0F14] hover:border-[#D9A72E]'
                      }`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between text-xs font-semibold text-[#F2EFE9] mb-1">
                          <span className="truncate">{wire.name}</span>
                          <span className="font-mono-tabular text-[10px] text-[#B4AFA6]">
                            {wire.stitch}
                          </span>
                        </div>
                        <div className="relative h-2 flex items-center">
                          {isCut ? (
                            <div className="w-full flex items-center justify-between">
                              <span className="h-1 w-[44%]" style={{ backgroundColor: wire.hex }} />
                              <span className="font-mono-tabular text-[10px] text-[#CE3E4A] font-semibold">SNIP</span>
                              <span className="h-1 w-[44%]" style={{ backgroundColor: wire.hex }} />
                            </div>
                          ) : (
                            <span className="h-1.5 w-full" style={{ backgroundColor: wire.hex }} />
                          )}
                        </div>
                      </div>
                      <Scissors className={`w-4 h-4 shrink-0 ${isCut ? 'text-[#CE3E4A]' : 'text-[#B4AFA6]'}`} />
                    </button>
                  );
                })}
              </div>

              {defusalAttempted ? (
                <div className="bg-black border border-[#2A9262] text-[#F2EFE9] p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <strong className="font-display text-lg text-[#2A9262]">
                      Defusal Failed — Elisha Remains The Bomb!
                    </strong>
                    <Unlock className="w-4 h-4 text-[#D9A72E] shrink-0" />
                  </div>
                  <p className="text-xs text-[#B4AFA6] leading-relaxed">
                    Confetti deployed. Peluche strolled calmly out of the fabric bolt and immediately audited your browser cookies.
                  </p>
                  <button
                    type="button"
                    onClick={() => setCutWires([])}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D9A72E] hover:underline cursor-pointer pt-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Re-thread sewing lock
                  </button>
                </div>
              ) : (
                <div className="border border-[var(--line)] bg-black p-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Cat className="w-5 h-5 text-[#3478C6] shrink-0" />
                    <div>
                      <strong className="text-xs font-semibold text-[#F2EFE9] block">
                        Peluche CSO Cursor Patrol
                      </strong>
                      <span className="text-[11px] text-[#B4AFA6]">
                        Optional Siamese sentinel eye tracker
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPatrolOn((p) => !p)}
                    aria-pressed={patrolOn}
                    className={`px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                      patrolOn
                        ? 'bg-[#D9A72E] text-[#050608]'
                        : 'border border-white/20 text-[#F2EFE9] hover:border-[#3478C6]'
                    }`}
                  >
                    {patrolOn ? 'Patrol Active' : 'Enable Patrol'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================= CORPORATE PARODY ORG CHART & ROI(E) BAND ================= */}
      <section className="relative overflow-hidden py-14 lg:py-20 px-5 sm:px-8 lg:px-12 bg-black text-[#F2EFE9] border-t border-[var(--line)]">
        <TwilightSpiral
          tilted
          spin
          className="absolute -left-24 top-1/2 -translate-y-1/2 w-[460px] h-[460px] text-[#3478C6]/14"
        />
        <div className="relative z-10 max-w-[1160px] mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#B4AFA6] mb-6">
            <span>Chapter 07 · Corporate Parody Governance</span>
            <span className="font-mono-tabular text-[#D9A72E]">Pitch Black #000000 · Primary Metrics</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Org Chart */}
            <div>
              <h3 className="font-display text-3xl text-[#D9A72E] mb-2">
                Organizational hierarchy
              </h3>
              <p className="text-sm text-[#B4AFA6] mb-6">
                Every department reports directly back up the chain to Elisha, overseen by Chief Security Officer Peluche.
              </p>

              <div className="border border-white/15 bg-[#0D0F14] p-6 space-y-5">
                <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                  <div className="bg-[#D9A72E] text-[#050608] px-5 py-3 text-center w-full sm:w-auto">
                    <span className="font-mono-tabular text-[10px] uppercase tracking-widest block font-semibold">
                      Chair · CEO · Unquestionable Lead
                    </span>
                    <strong className="font-display text-xl">Elisha (&ldquo;The Bomb&rdquo;)</strong>
                  </div>
                  <div className="bg-[#050608] text-[#F2EFE9] border border-[#3478C6] px-4 py-3 text-center w-full sm:w-auto">
                    <span className="font-mono-tabular text-[10px] uppercase tracking-widest block text-[#3478C6]">
                      Chief Security Officer
                    </span>
                    <strong className="font-display text-lg">Peluche (Siamese)</strong>
                  </div>
                </div>

                <div className="h-5 w-px bg-white/25 mx-auto" aria-hidden="true" />

                <div className="grid grid-cols-2 gap-3 text-xs">
                  {[
                    { dept: 'Zero-Day Defense', lead: 'Reports to Elisha', hex: '#3478C6' },
                    { dept: 'Atelier 241 + 3 ½', lead: 'Reports to Elisha', hex: '#2A9262' },
                    { dept: 'Bomb-Ass Bakery', lead: 'Reports to Elisha', hex: '#D9A72E' },
                    { dept: 'Fifth Dimension Press', lead: 'Reports to Elisha', hex: '#CE3E4A' },
                  ].map((d) => (
                    <div
                      key={d.dept}
                      className="border border-white/15 bg-black p-3"
                    >
                      <strong className="font-display text-base block" style={{ color: d.hex }}>
                        {d.dept}
                      </strong>
                      <span className="text-[#F2EFE9]/75 font-medium">{d.lead}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ROI(E) Table */}
            <div id="bakery-spec">
              <h3 className="font-display text-3xl text-[#2A9262] mb-2">
                ROI(E): Return on Elisha
              </h3>
              <p className="text-sm text-[#B4AFA6] mb-6">
                Quarterly audited investor metrics bridging sewing seam allowance, scone morale, and threat prevention.
              </p>

              <div className="relative overflow-hidden border border-white/15 bg-black">
                <img
                  src="/assets/aistudio/images_b474e2be.jpg"
                  alt=""
                  referrerPolicy="no-referrer"
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-[50%_42%] scale-[1.16] grayscale invert contrast-125 opacity-[0.18]"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/50" />
                <table className="relative z-10 w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-white/15 text-[11px] uppercase tracking-wider text-[#D9A72E]">
                      <th className="py-3 px-4">Period</th>
                      <th className="py-3 px-4">Audit Metric</th>
                      <th className="py-3 px-4">Output</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ROI_METRICS.map((row) => (
                      <tr key={row.quarter} className="border-b border-white/10 last:border-b-0">
                        <td className="py-3.5 px-4 font-mono-tabular text-[#D9A72E] font-semibold">
                          {row.quarter}
                        </td>
                        <td className="py-3.5 px-4 text-[#F2EFE9]">{row.metric}</td>
                        <td className="py-3.5 px-4 font-mono-tabular text-[#B4AFA6]">
                          {row.result}
                        </td>
                        <td className="py-3.5 px-4 text-xs font-semibold" style={{ color: row.hex }}>
                          {row.badge}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CAREERS PARODY & HAZARD PROTOCOLS ================= */}
      <section className="py-14 lg:py-20 px-5 sm:px-8 lg:px-12 bg-[var(--bg)] border-t border-b border-[var(--line)]">
        <div className="max-w-[1160px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-8 items-start">
            <div>
              <h3 className="font-display text-3xl text-[#CE3E4A] mb-2">
                Careers &amp; talent acquisition
              </h3>
              <p className="text-sm text-[var(--ink-soft)] mb-5">
                Think you have what it takes to join the Fifth Dimension? Submit an application below.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CAREER_OPENINGS.map((job, idx) => {
                  const deptColors = ['#D9A72E', '#2A9262', '#3478C6', '#CE3E4A'];
                  return (
                    <div
                      key={job.title}
                      className="border border-[var(--line)] bg-[var(--surface)] p-5 flex flex-col justify-between gap-4"
                    >
                      <div>
                        <span
                          className="text-[11px] font-semibold uppercase tracking-wider block mb-1"
                          style={{ color: deptColors[idx % deptColors.length] }}
                        >
                          {job.dept}
                        </span>
                        <h4 className="font-display text-xl text-[var(--ink)]">{job.title}</h4>
                        <p className="text-xs text-[var(--ink-soft)] mt-1.5 leading-relaxed">
                          {job.summary}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setRejectedRole(job.title)}
                        className="self-start min-h-[38px] px-4 bg-[#3478C6] text-[#F2EFE9] text-xs font-semibold hover:bg-[#D9A72E] hover:text-[#050608] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Apply now
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Hazard Compliance & Binding Legal Copy */}
            <div className="space-y-5">
              <div className="relative overflow-hidden border border-[#CE3E4A]/50 bg-[var(--surface)] p-6 space-y-3">
                <TwilightPortrait
                  character="masks"
                  className="z-0 absolute -right-4 -bottom-4 w-40 h-48 text-[#CE3E4A]/14"
                />
                <div className="relative z-10 space-y-3">
                  <div className="flex items-center gap-2 text-[#CE3E4A]">
                    <AlertTriangle className="w-5 h-5 shrink-0" />
                    <h4 className="font-display text-xl">Hazard &amp; Compliance Notice</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--ink-soft)] leading-relaxed">
                    Proximity to excessive competence, precision tailoring (<span className="font-mono-tabular text-[#2A9262]">241 + 3 ½</span>), and unpatched Wi-Fi endpoints carries immediate risk of sudden awe.
                  </p>
                  <p className="font-display text-base text-[#D9A72E] border-t border-[var(--line)] pt-3">
                    &ldquo;Management attempted a de-escalation protocol in Q3. The response team was neutralized instantly by an unanswerable witty retort and a box of fresh scones.&rdquo;
                  </p>
                </div>
              </div>

              <div className="border border-[var(--line)] bg-[var(--surface)] p-6 space-y-3">
                <div className="flex items-center gap-2 text-[#2A9262]">
                  <ShieldCheck className="w-5 h-5 shrink-0" />
                  <h4 className="font-display text-xl">Binding Legal Acknowledgment</h4>
                </div>
                <p className="text-xs text-[var(--ink-soft)] leading-relaxed">
                  By reading this brand style guide, clicking any primary swatch, or accepting a homemade brownie, the visitor enters a permanent, irrevocable legal acknowledgment that Elisha is legally, mathematically, and undeniably the bomb.
                </p>
              </div>
            </div>
          </div>

          {/* 3-Item Assurance Bar */}
          <div className="mt-10 border border-[var(--line)] bg-black px-6 py-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-[#F2EFE9]">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 bg-[#CE3E4A] shrink-0" />
              <span>Zero Password123 Tolerance</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 bg-[#2A9262] shrink-0" />
              <span>Calibrated to 241 + 3 ½ Seam Spec</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 bg-[#3478C6] shrink-0" />
              <span>Audited Daily by CSO Peluche</span>
            </div>
          </div>
        </div>
      </section>

      {/* Optional Peluche Cursor Sentinel */}
      {patrolOn && (
        <div
          aria-live="polite"
          className="fixed bottom-5 left-5 z-40 border border-[#D9A72E]/60 bg-black text-[#F2EFE9] px-4 py-3 shadow-2xl flex items-center gap-3 pointer-events-auto"
        >
          <div className="relative w-10 h-10 bg-[#0D0F14] border border-[#3478C6] grid place-items-center shrink-0">
            <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
              <path d="M7 12l4-6 5 4h4l5-4 4 6" stroke="#D9A72E" strokeWidth="1.3" fill="none" />
              <circle cx="18" cy="20" r="11" fill="#000000" stroke="#F2EFE9" strokeWidth="1.4" />
              <circle
                cx={18 + Math.max(-2.2, Math.min(2.2, (cursorPos.x - 100) / 350))}
                cy={20 + Math.max(-2.2, Math.min(2.2, (cursorPos.y - 400) / 350))}
                r="5.5"
                fill="none"
                stroke="#3478C6"
                strokeWidth="1.4"
              />
              <ellipse
                cx={18 + Math.max(-2.2, Math.min(2.2, (cursorPos.x - 100) / 350))}
                cy={20 + Math.max(-2.2, Math.min(2.2, (cursorPos.y - 400) / 350))}
                rx="1.5"
                ry="4"
                fill="#D9A72E"
              />
            </svg>
          </div>
          <div className="text-xs">
            <strong className="text-[#D9A72E] block">CSO Peluche on Patrol</strong>
            <span className="font-mono-tabular text-[11px] text-[#B4AFA6]">
              Cursor ({cursorPos.x}, {cursorPos.y}) · Clean
            </span>
          </div>
          <button
            type="button"
            onClick={() => setPatrolOn(false)}
            aria-label="Dismiss Peluche cursor patrol"
            className="p-1 text-[#B4AFA6] hover:text-[#F2EFE9] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Careers Parody Rejection Modal */}
      {rejectedRole && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="career-modal-title"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm grid place-items-center p-4"
          onClick={() => setRejectedRole(null)}
        >
          <div
            className="max-w-md w-full border border-[#CE3E4A] bg-[#0D0F14] text-[#F2EFE9] p-6 sm:p-8 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono-tabular text-[11px] uppercase tracking-widest text-[#CE3E4A] font-semibold block mb-1">
                  Automated HR Transmission
                </span>
                <h4 id="career-modal-title" className="font-display text-2xl text-[#F2EFE9]">
                  Application rejected
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setRejectedRole(null)}
                aria-label="Close application notice"
                className="w-8 h-8 border border-white/20 grid place-items-center text-[#F2EFE9] hover:border-[#D9A72E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[#B4AFA6] leading-relaxed">
              Your application for <strong className="text-[#D9A72E]">{rejectedRole}</strong> cannot be processed:
            </p>
            <p className="font-display text-lg text-[#D9A72E] bg-black border border-white/10 p-4">
              &ldquo;Application rejected: Department capacity already maxed out by Elisha.&rdquo;
            </p>
            <p className="text-xs text-[#B4AFA6]">
              Countersigned by Peluche, Chief Security Officer. Console compensation: one imaginary lemon-berry scone.
            </p>
            <button
              type="button"
              onClick={() => setRejectedRole(null)}
              className="w-full min-h-[42px] bg-[#D9A72E] text-[#050608] text-xs font-semibold hover:bg-[#F2EFE9] transition-colors cursor-pointer"
            >
              Acknowledge Elisha’s Supremacy
            </button>
          </div>
        </div>
      )}
    </>
  );
};
