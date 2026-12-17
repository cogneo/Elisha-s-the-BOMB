import React, { useEffect, useMemo, useState } from 'react';
import {
  Cat,
  Gift,
  Lock,
  RotateCcw,
  Scissors,
  Sparkles,
  Unlock,
  X,
} from 'lucide-react';
import { BombEmblem, TwilightPortrait, TwilightSpiral } from './BrandMarks';
import { DIS_OR_DAT_SETS, YDKJ_QUESTION_SETS } from '../data/brandData';
import { BINGO_CARD_SETS, BingoCell } from '../data/websiteData';

interface TriviaAndDefusalProps {
  onToast: (msg: string, whisper?: boolean) => void;
}

const THREAD_WIRES = [
  { id: 'blue', name: 'Twilight Blue Overlock', hex: '#3478C6', stitch: '241 + 3 ½' },
  { id: 'green', name: 'Atelier Green Firewall', hex: '#2A9262', stitch: 'Basting Lock' },
  { id: 'red', name: 'Spark Crimson Lead', hex: '#CE3E4A', stitch: 'Serge Bias' },
  { id: 'yellow', name: 'Dimension Yellow Twine', hex: '#D9A72E', stitch: 'Double Hem' },
];

const CONFETTI_SPECS = [
  { tx: '-96px', ty: '-78px', rot: '-210deg', color: '#D9A72E' },
  { tx: '-54px', ty: '-104px', rot: '160deg', color: '#CE3E4A' },
  { tx: '12px', ty: '-110px', rot: '-140deg', color: '#3478C6' },
  { tx: '64px', ty: '-92px', rot: '220deg', color: '#2A9262' },
  { tx: '104px', ty: '-54px', rot: '-190deg', color: '#D9A72E' },
  { tx: '-108px', ty: '28px', rot: '145deg', color: '#3478C6' },
  { tx: '-42px', ty: '78px', rot: '-260deg', color: '#2A9262' },
  { tx: '42px', ty: '74px', rot: '280deg', color: '#CE3E4A' },
  { tx: '92px', ty: '44px', rot: '-175deg', color: '#2A9262' },
  { tx: '0px', ty: '-72px', rot: '310deg', color: '#D9A72E' },
];

const BINGO_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function disemvowelText(input: string): string {
  return input.replace(/[aeiouAEIOU]/g, '');
}

export const TriviaAndDefusal: React.FC<TriviaAndDefusalProps> = ({ onToast }) => {
  // Trivia mode
  const [ydkjMode, setYdkjMode] = useState<'disordat' | 'mashup' | 'bingo'>('disordat');

  // DisOrDat state
  const [dodSetIdx, setDodSetIdx] = useState(0);
  const [dodIndex, setDodIndex] = useState(0);
  const [dodScore, setDodScore] = useState(0);
  const [dodFeedback, setDodFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [dodDone, setDodDone] = useState(false);

  // Mashup & Screw state
  const [mashSetIdx, setMashSetIdx] = useState(0);
  const [mashIdx, setMashIdx] = useState(0);
  const [mashScore, setMashScore] = useState(0);
  const [mashFeedback, setMashFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [mashDone, setMashDone] = useState(false);
  const [screwActive, setScrewActive] = useState(true);
  const [vaultUnlocked, setVaultUnlocked] = useState(false);
  const [vaultPass, setVaultPass] = useState('');

  // Bingo state
  const [bingoSetIdx, setBingoSetIdx] = useState(0);
  const [stampedIds, setStampedIds] = useState<string[]>(['free-space']);
  const [activeBingoCell, setActiveBingoCell] = useState<BingoCell | null>(
    BINGO_CARD_SETS[0].cells[0]
  );
  const [bingoFeedback, setBingoFeedback] = useState<string | null>(null);

  // Defusal mini-game state
  const [cutWires, setCutWires] = useState<string[]>([]);
  const [confettiKey, setConfettiKey] = useState(0);

  // Peluche Patrol state
  const [patrolOn, setPatrolOn] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 40, y: 40 });

  // Private Christmas / Surprise Vault state
  const [secretUnlocked, setSecretUnlocked] = useState(false);
  const [secretInput, setSecretInput] = useState('');
  const [secretError, setSecretError] = useState<string | null>(null);
  const [secretConfettiKey, setSecretConfettiKey] = useState(0);

  useEffect(() => {
    if (!patrolOn) return;
    const onMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [patrolOn]);

  const currentDodSet = DIS_OR_DAT_SETS[dodSetIdx];
  const currentDodItems = currentDodSet.items;

  const currentMashSet = YDKJ_QUESTION_SETS[mashSetIdx];
  const currentMashQuestions = currentMashSet.questions;
  const currentMash = currentMashQuestions[mashIdx];

  const currentBingoSet = BINGO_CARD_SETS[bingoSetIdx];
  const currentBingoCells = currentBingoSet.cells;

  const hasBingo = useMemo(() => {
    return BINGO_LINES.some((line) =>
      line.every((cellIdx) => stampedIds.includes(currentBingoCells[cellIdx].id))
    );
  }, [stampedIds, currentBingoCells]);

  const handleDodGuess = (choice: 'sewing' | 'cyber') => {
    if (dodFeedback || dodDone) return;
    const item = currentDodItems[dodIndex];
    const ok = item.answer === choice;
    if (ok) setDodScore((s) => s + 1);
    setDodFeedback({
      ok,
      text: `${ok ? 'Correct!' : 'Screwed yourself!'} ${item.note}`,
    });
  };

  const nextDod = () => {
    setDodFeedback(null);
    if (dodIndex + 1 >= currentDodItems.length) {
      setDodDone(true);
    } else {
      setDodIndex((i) => i + 1);
    }
  };

  const resetDod = () => {
    setDodSetIdx((s) => (s + 1) % DIS_OR_DAT_SETS.length);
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
    if (mashIdx + 1 >= currentMashQuestions.length) {
      setMashDone(true);
    } else {
      setMashIdx((i) => i + 1);
    }
  };

  const resetMash = () => {
    setMashSetIdx((s) => (s + 1) % YDKJ_QUESTION_SETS.length);
    setMashIdx(0);
    setMashScore(0);
    setMashFeedback(null);
    setMashDone(false);
    setScrewActive(true);
    setVaultUnlocked(false);
    setVaultPass('');
  };

  const handleBingoAnswer = (cell: BingoCell, optIdx: number) => {
    if (optIdx === cell.answerIndex) {
      if (!stampedIds.includes(cell.id)) {
        setStampedIds((prev) => [...prev, cell.id]);
      }
      setBingoFeedback(`Stamped "${cell.stampLabel}"! Peluche approves.`);
    } else {
      setBingoFeedback('Not quite! Try another answer to claim this square.');
    }
  };

  const resetBingo = () => {
    const nextIdx = (bingoSetIdx + 1) % BINGO_CARD_SETS.length;
    setBingoSetIdx(nextIdx);
    setStampedIds(['free-space']);
    setActiveBingoCell(BINGO_CARD_SETS[nextIdx].cells[0]);
    setBingoFeedback(null);
  };

  const handleCutWire = (id: string) => {
    if (cutWires.includes(id)) return;
    setCutWires((prev) => [...prev, id]);
    setConfettiKey((k) => k + 1);
    onToast('Defusal Failed! Elisha remains legally and mathematically the bomb.', true);
  };

  const unlockPrivateVault = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (secretInput.trim() === 'ebomb') {
      setSecretError(null);
      setSecretUnlocked(true);
      setSecretConfettiKey((k) => k + 1);
      onToast('Confidential Christmas Vault unlocked!', true);
    } else {
      setSecretError('Incorrect passkey — access denied.');
    }
  };

  const defusalAttempted = cutWires.length > 0;

  return (
    <>
      {/* ================= 04 STUDIO 1959: YOU DON'T KNOW JACK TRIVIA & BINGO ================= */}
      <section
        id="trivia"
        aria-labelledby="h-trivia"
        className="relative overflow-hidden py-16 lg:py-24 px-5 sm:px-8 lg:px-12 bg-[var(--band-alt)] border-b border-[var(--line)]"
      >
        <TwilightPortrait
          character="bemis"
          className="hidden lg:block absolute -right-4 bottom-0 w-56 h-64 text-[#D9A72E]/10"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div className="flex items-baseline gap-5">
              <span className="font-display text-5xl sm:text-6xl text-[#CE3E4A] leading-none">
                04
              </span>
              <div>
                <h2 id="h-trivia" className="font-display text-3xl sm:text-5xl text-[#D9A72E]">
                  Studio 1959 · You Don&rsquo;t Know Jack
                </h2>
                <p className="text-[var(--ink-soft)] mt-1">
                  Bait-and-switch trivia colliding sewing, cybersecurity, cats, literature, and The Twilight Zone.
                </p>
              </div>
            </div>

            {/* Segmented Mode Tabs */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'disordat', label: 'DisOrDat' },
                { id: 'mashup', label: 'Mashups & Screw' },
                { id: 'bingo', label: 'Elisha Zone Bingo' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setYdkjMode(tab.id as typeof ydkjMode)}
                  aria-pressed={ydkjMode === tab.id}
                  className={`px-4 py-2 text-sm font-semibold rounded-[4px] shadow-[3px_4px_10px_rgba(0,0,0,0.8)] cursor-pointer transition-colors whitespace-nowrap ${
                    ydkjMode === tab.id
                      ? 'bg-[#CE3E4A] text-[#F2EFE9]'
                      : 'bg-[#12151D] text-[var(--ink)] hover:text-[#D9A72E]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="etb-box p-6 sm:p-8">
            {ydkjMode === 'disordat' && (
              <div className="max-w-2xl mx-auto space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm border-b border-white/15 pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold uppercase tracking-widest text-[#D9A72E]">
                      DisOrDat · {currentDodSet.label}
                    </span>
                    <button
                      type="button"
                      onClick={resetDod}
                      className="px-2.5 py-1 rounded-[4px] bg-[#181C26] text-sm font-mono-tabular text-[#B4AFA6] hover:text-[#D9A72E] transition-colors cursor-pointer"
                    >
                      Set {dodSetIdx + 1}/{DIS_OR_DAT_SETS.length} · Switch
                    </button>
                  </div>
                  <span className="font-mono-tabular text-[#B4AFA6]">
                    Score: {dodScore}/{currentDodItems.length}
                  </span>
                </div>

                {dodDone ? (
                  <div className="etb-box-inner p-8 text-center space-y-4">
                    <Sparkles className="w-8 h-8 text-[#D9A72E] mx-auto" />
                    <h3 className="font-display text-3xl sm:text-4xl text-[#D9A72E]">
                      You did great! (but not as good as Elisha!)
                    </h3>
                    <p className="text-base text-[#B4AFA6]">
                      Final DisOrDat tally: {dodScore} of {currentDodItems.length} stitches &amp; exploits identified.
                    </p>
                    <button
                      type="button"
                      onClick={resetDod}
                      className="inline-flex items-center gap-2 min-h-[42px] px-5 rounded-[4px] bg-[#D9A72E] text-[#050608] text-sm font-semibold shadow-[3px_4px_10px_rgba(0,0,0,0.75)] cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Play Next DisOrDat Set ({((dodSetIdx + 1) % DIS_OR_DAT_SETS.length) + 1}/{DIS_OR_DAT_SETS.length})
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div className="etb-box-inner p-8 text-center">
                      <span className="font-mono-tabular text-sm uppercase tracking-widest text-[#D9A72E] block mb-2">
                        Clue {dodIndex + 1} of {currentDodItems.length} · Sewing Stitch or Cyber Attack?
                      </span>
                      <p className="font-display text-4xl sm:text-5xl text-[#F2EFE9]">
                        {currentDodItems[dodIndex].term}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => handleDodGuess('sewing')}
                        disabled={!!dodFeedback}
                        className="min-h-[50px] rounded-[4px] bg-[#2A9262] text-[#F2EFE9] text-sm font-semibold shadow-[3px_4px_10px_rgba(0,0,0,0.75)] hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50"
                      >
                        Sewing Stitch
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDodGuess('cyber')}
                        disabled={!!dodFeedback}
                        className="min-h-[50px] rounded-[4px] bg-[#CE3E4A] text-[#F2EFE9] text-sm font-semibold shadow-[3px_4px_10px_rgba(0,0,0,0.75)] hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50"
                      >
                        Cyber Attack
                      </button>
                    </div>

                    {dodFeedback && (
                      <div className="etb-box-inner p-4 flex flex-wrap items-center justify-between gap-4 text-base">
                        <p className={dodFeedback.ok ? 'text-[#D9A72E] font-semibold' : 'text-[#F2EFE9]'}>
                          {dodFeedback.text}
                        </p>
                        <button
                          type="button"
                          onClick={nextDod}
                          className="min-h-[38px] px-5 rounded-[4px] bg-[#3478C6] text-[#F2EFE9] text-sm font-semibold shadow-[3px_4px_10px_rgba(0,0,0,0.75)] cursor-pointer whitespace-nowrap"
                        >
                          {dodIndex + 1 >= currentDodItems.length ? 'See Verdict →' : 'Next Clue →'}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {ydkjMode === 'mashup' && (
              <div className="max-w-2xl mx-auto space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm border-b border-white/15 pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold uppercase tracking-widest text-[#CE3E4A]">
                      {currentMashSet.label}
                    </span>
                    <button
                      type="button"
                      onClick={resetMash}
                      className="px-2.5 py-1 rounded-[4px] bg-[#181C26] text-sm font-mono-tabular text-[#B4AFA6] hover:text-[#D9A72E] transition-colors cursor-pointer"
                    >
                      Set {mashSetIdx + 1}/{YDKJ_QUESTION_SETS.length} · Switch
                    </button>
                  </div>
                  <span className="font-mono-tabular text-[#D9A72E]">
                    Prize Cash: ${mashScore}
                  </span>
                </div>

                {mashDone ? (
                  <div className="etb-box-inner p-8 text-center space-y-4">
                    <Sparkles className="w-8 h-8 text-[#D9A72E] mx-auto" />
                    <h3 className="font-display text-3xl sm:text-4xl text-[#D9A72E]">
                      You did great! (but not as good as Elisha!)
                    </h3>
                    <p className="text-base text-[#B4AFA6]">
                      Broadcast Payout: <span className="font-mono-tabular text-[#F2EFE9]">${mashScore}</span> · Elisha&rsquo;s Unbeatable Score: <span className="font-mono-tabular text-[#D9A72E]">$∞</span>
                    </p>
                    <button
                      type="button"
                      onClick={resetMash}
                      className="inline-flex items-center gap-2 min-h-[42px] px-5 rounded-[4px] bg-[#CE3E4A] text-[#F2EFE9] text-sm font-semibold shadow-[3px_4px_10px_rgba(0,0,0,0.75)] cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Play Next Mashup Reel ({((mashSetIdx + 1) % YDKJ_QUESTION_SETS.length) + 1}/{YDKJ_QUESTION_SETS.length})
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span className="font-semibold text-[#D9A72E] uppercase tracking-wider">
                        {currentMash.category}
                      </span>
                      {currentMash.screw && (
                        <button
                          type="button"
                          onClick={() => setScrewActive((s) => !s)}
                          className="px-3 py-1 rounded-[4px] bg-[#CE3E4A] text-[#F2EFE9] font-mono-tabular text-sm shadow-[3px_4px_10px_rgba(0,0,0,0.75)] cursor-pointer"
                        >
                          {screwActive ? `Screw Active: ${currentMash.screw}` : 'Screw: Off'}
                        </button>
                      )}
                    </div>

                    <p className="text-base sm:text-lg text-[#F2EFE9] leading-snug">
                      {currentMash.prompt}
                    </p>

                    {currentMash.subDetail && (
                      <p className="font-mono-tabular text-sm text-[#D9A72E] etb-box-inner p-3.5 leading-relaxed">
                        {currentMash.subDetail}
                      </p>
                    )}

                    {currentMash.screw === 'mirror' && !vaultUnlocked ? (
                      <div className="etb-box-inner p-5 space-y-3 text-sm">
                        <div className="flex items-center gap-2 font-semibold text-[#D9A72E]">
                          <Lock className="w-4 h-4" />
                          Peluche Password Screw Active
                        </div>
                        <p className="text-[#B4AFA6]">
                          Password123 is banned. Type Peluche&rsquo;s passkey (<span className="font-mono-tabular text-[#2A9262]">MEOW</span>) or ask CSO Peluche to unfreeze answers.
                        </p>
                        <div className="flex flex-wrap gap-2">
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
                            className="flex-1 min-w-[160px] px-3 py-2 rounded-[4px] bg-[#12151D] shadow-[inset_0_2px_6px_rgba(0,0,0,0.65)] text-sm font-mono-tabular text-[#F2EFE9]"
                          />
                          <button
                            type="button"
                            onClick={() => setVaultUnlocked(true)}
                            className="px-4 py-2 rounded-[4px] bg-[#D9A72E] text-[#050608] text-sm font-semibold shadow-[3px_4px_10px_rgba(0,0,0,0.75)] cursor-pointer whitespace-nowrap"
                          >
                            Ask Peluche
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {currentMash.options.map((opt) => {
                          const isDisemvowel = screwActive && currentMash.screw === 'disemvoweled';
                          const isMirror = screwActive && currentMash.screw === 'mirror';
                          return (
                            <button
                              key={opt.label}
                              type="button"
                              onClick={() => handleMashOption(opt)}
                              disabled={!!mashFeedback}
                              className="text-left px-4 py-3 etb-box-inner hover:bg-[#1E2330] text-base font-medium text-[#F2EFE9] transition-colors cursor-pointer disabled:opacity-60"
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
                      <div className="etb-box-inner p-4 flex flex-wrap items-center justify-between gap-4 text-base">
                        <span className={mashFeedback.ok ? 'text-[#2A9262] font-semibold' : 'text-[#F2EFE9]'}>
                          {mashFeedback.text}
                        </span>
                        <button
                          type="button"
                          onClick={nextMash}
                          className="min-h-[38px] px-5 rounded-[4px] bg-[#3478C6] text-[#F2EFE9] text-sm font-semibold shadow-[3px_4px_10px_rgba(0,0,0,0.75)] cursor-pointer whitespace-nowrap"
                        >
                          {mashIdx + 1 >= currentMashQuestions.length ? 'Final Scoreboard →' : 'Next Round →'}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {ydkjMode === 'bingo' && (
              <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8 items-start">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm mb-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold uppercase tracking-widest text-[#2A9262]">
                        {currentBingoSet.label}
                      </span>
                      <button
                        type="button"
                        onClick={resetBingo}
                        className="px-2.5 py-1 rounded-[4px] bg-[#181C26] text-sm font-mono-tabular text-[#B4AFA6] hover:text-[#D9A72E] transition-colors cursor-pointer"
                      >
                        Card {bingoSetIdx + 1}/{BINGO_CARD_SETS.length} · Switch
                      </button>
                    </div>
                    <span className="font-mono-tabular text-[#D9A72E]">
                      {stampedIds.length} / 9 Stamped
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    {currentBingoCells.map((cell) => {
                      const isStamped = stampedIds.includes(cell.id);
                      const isSelected = activeBingoCell?.id === cell.id;
                      return (
                        <button
                          key={cell.id}
                          type="button"
                          onClick={() => {
                            setActiveBingoCell(cell);
                            setBingoFeedback(null);
                          }}
                          className={`min-h-[108px] p-3 rounded-[4px] shadow-[4px_6px_14px_rgba(0,0,0,0.8)] text-left flex flex-col justify-between gap-2 transition-colors cursor-pointer ${
                            isStamped
                              ? 'bg-[#172B22] text-[#F2EFE9]'
                              : isSelected
                              ? 'bg-[#212736] text-[#F2EFE9]'
                              : 'bg-[#181C26] text-[#B4AFA6] hover:bg-[#1E2330]'
                          }`}
                        >
                          <span className="font-mono-tabular text-sm uppercase tracking-wider text-[#D9A72E]">
                            {cell.clue}
                          </span>
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-sm font-semibold">
                              {isStamped ? cell.stampLabel : 'Tap to answer'}
                            </span>
                            {isStamped && (
                              <BombEmblem className="w-5 h-6 text-[#D9A72E] shrink-0" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="etb-box-inner p-6 space-y-5">
                  {hasBingo ? (
                    <div className="space-y-4 text-center py-4">
                      <Sparkles className="w-8 h-8 text-[#D9A72E] mx-auto" />
                      <h3 className="font-display text-3xl text-[#D9A72E]">
                        BINGO! You did great! (but not as good as Elisha!)
                      </h3>
                      <p className="text-base text-[#B4AFA6]">
                        Row completed in Studio 1959. Claim one imaginary warm buttermilk scone from Master Elisha.
                      </p>
                      <button
                        type="button"
                        onClick={resetBingo}
                        className="inline-flex items-center gap-2 min-h-[40px] px-5 rounded-[4px] bg-[#D9A72E] text-[#050608] text-sm font-semibold shadow-[3px_4px_10px_rgba(0,0,0,0.75)] cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                        Play Next Bingo Card ({((bingoSetIdx + 1) % BINGO_CARD_SETS.length) + 1}/{BINGO_CARD_SETS.length})
                      </button>
                    </div>
                  ) : activeBingoCell ? (
                    <>
                      <div>
                        <span className="font-mono-tabular text-sm text-[#3478C6] block mb-1">
                          Selected Square · {activeBingoCell.clue}
                        </span>
                        <h3 className="font-display text-2xl text-[#F2EFE9]">
                          {activeBingoCell.prompt}
                        </h3>
                      </div>

                      <div className="space-y-2">
                        {activeBingoCell.options.map((opt, idx) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleBingoAnswer(activeBingoCell, idx)}
                            className="w-full text-left px-4 py-3 rounded-[4px] bg-[#12151D] hover:bg-[#1E2330] shadow-[3px_4px_10px_rgba(0,0,0,0.75)] text-base text-[#F2EFE9] cursor-pointer transition-colors"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>

                      {bingoFeedback && (
                        <p className="text-sm font-semibold text-[#D9A72E]">
                          {bingoFeedback}
                        </p>
                      )}
                    </>
                  ) : null}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================= 05 INTERACTIVE ELISHA ZONE MODULES ================= */}
      <section
        id="elisha-zone"
        aria-labelledby="h-elisha-zone"
        className="relative overflow-hidden py-16 lg:py-24 px-5 sm:px-8 lg:px-12 bg-[var(--bg)] border-b border-[var(--line)]"
      >
        <TwilightSpiral
          tilted
          spin
          className="absolute -left-24 top-1/2 -translate-y-1/2 w-[460px] h-[460px] text-[#3478C6]/10"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto">
          <div className="flex items-baseline gap-5 mb-10">
            <span className="font-display text-5xl sm:text-6xl text-[#2A9262] leading-none">
              05
            </span>
            <div>
              <h2 id="h-elisha-zone" className="font-display text-3xl sm:text-5xl text-[#3478C6]">
                The Elisha Zone · Interactive Modules
              </h2>
              <p className="text-[var(--ink-soft)] mt-1">
                Attempt the 241 + 3 ½ thread-cutting defusal panel, summon CSO Peluche, or unlock the confidential Christmas vault.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Retro 1960s Sci-Fi Control Panel Defusal Game */}
            <div className="lg:col-span-7 etb-box p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden">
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
                {/* Vacuum Tube Display Readout */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-white/15">
                  <span className="font-mono-tabular text-sm text-[#2A9262]">
                    1960S DEFUSAL CONSOLE · 241 + 3 ½
                  </span>
                  <span className="font-mono-tabular text-sm px-2.5 py-1 etb-box-inner text-[#D9A72E]">
                    {defusalAttempted ? 'OVERRIDE: UNDEFUSABLE' : 'STATUS: ARMED WITH SCONES'}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl text-[#F2EFE9]">
                  Cut the right thread to free the cat
                </h3>
                <p className="text-base text-[#B4AFA6] mt-1">
                  Select any tailored thread below to defuse Elisha. Warning: attempting defusal violates Elisha Zone physics.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {THREAD_WIRES.map((wire) => {
                  const isCut = cutWires.includes(wire.id);
                  return (
                    <button
                      key={wire.id}
                      type="button"
                      onClick={() => handleCutWire(wire.id)}
                      disabled={isCut}
                      className={`flex items-center justify-between gap-3 p-3.5 rounded-[4px] shadow-[4px_6px_14px_rgba(0,0,0,0.8)] text-left transition-colors cursor-pointer ${
                        isCut
                          ? 'bg-[#26161B] opacity-75 cursor-default'
                          : 'bg-[#181C26] hover:bg-[#1E2330]'
                      }`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 text-sm font-semibold text-[#F2EFE9] mb-1.5">
                          <span className="truncate">{wire.name}</span>
                          <span className="font-mono-tabular text-sm text-[#B4AFA6] shrink-0">
                            {wire.stitch}
                          </span>
                        </div>
                        <div className="h-3 flex items-center">
                          {isCut ? (
                            <div className="w-full flex items-center justify-between">
                              <span className="h-1 w-[38%]" style={{ backgroundColor: wire.hex }} />
                              <span className="font-mono-tabular text-sm text-[#CE3E4A] font-semibold">
                                SNIP
                              </span>
                              <span className="h-1 w-[38%]" style={{ backgroundColor: wire.hex }} />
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
                <div className="etb-box-inner p-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <strong className="font-display text-xl text-[#2A9262] block">
                      Defusal Failed &mdash; Elisha Remains The Bomb!
                    </strong>
                    <p className="text-sm text-[#B4AFA6]">
                      Confetti deployed. Peluche walked free from the fabric bolt and immediately audited your browser cookies.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCutWires([])}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D9A72E] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Re-thread sewing lock
                  </button>
                </div>
              ) : (
                <p className="text-sm font-mono-tabular text-[#B4AFA6] border-t border-white/15 pt-3">
                  CALIBRATION NOTE: 0 of 4 threads will disarm Elisha.
                </p>
              )}
            </div>

            {/* Right Column: Peluche Guardian + Confidential Christmas Vault */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Peluche Interdimensional Guardian */}
              <div className="etb-box p-6 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 etb-box-inner grid place-items-center shrink-0">
                      <Cat className="w-5 h-5 text-[#3478C6]" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl text-[var(--ink)]">
                        Peluche · CSO Guardian
                      </h3>
                      <span className="text-sm text-[var(--ink-soft)]">
                        Siamese cursor sentinel &amp; link auditor
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPatrolOn((p) => !p)}
                    aria-pressed={patrolOn}
                    className={`min-h-[38px] px-3.5 rounded-[4px] shadow-[3px_4px_10px_rgba(0,0,0,0.75)] text-sm font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                      patrolOn
                        ? 'bg-[#D9A72E] text-[#050608]'
                        : 'bg-[#181C26] text-[#F2EFE9] hover:text-[#D9A72E]'
                    }`}
                  >
                    {patrolOn ? 'Patrol Active' : 'Summon Peluche'}
                  </button>
                </div>
                <p className="text-sm text-[var(--ink-soft)] leading-relaxed">
                  Enable Peluche&rsquo;s cursor patrol to keep an unblinking Siamese watch over every button you hover across the site.
                </p>
              </div>

              {/* Confidential Friends & Family Christmas Vault */}
              <div className="flex-1 etb-box p-6 flex flex-col justify-between gap-4 relative overflow-hidden">
                {secretConfettiKey > 0 && (
                  <div
                    key={secretConfettiKey}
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

                {secretUnlocked ? (
                  <div className="space-y-3 relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tabular text-sm text-[#2A9262] uppercase tracking-widest">
                        Private Dispatch · Elisha Only
                      </span>
                      <Unlock className="w-4 h-4 text-[#D9A72E]" />
                    </div>
                    <h3 className="font-display text-2xl text-[#D9A72E]">
                      Confidential Christmas Surprise
                    </h3>
                    <p className="text-base text-[#F2EFE9] leading-relaxed">
                      Zero numbers shown—just pure confetti and an official executive memorandum: your brilliance, sewing craft, homemade scones, and unstoppable excellence deserve a celebration.
                    </p>
                    <p className="font-mono-tabular text-sm text-[#3478C6] pt-2 border-t border-white/15">
                      STATUS: PENDING BRIAN&rsquo;S FINAL STAMP · UNQUESTIONABLY DESERVED
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4 relative z-10">
                    <div className="flex items-center gap-2 text-[#D9A72E]">
                      <Gift className="w-4 h-4 shrink-0" />
                      <span className="font-mono-tabular text-sm uppercase tracking-widest">
                        Confidential Vault · Christmas File
                      </span>
                    </div>
                    <h3 className="font-display text-2xl text-[#F2EFE9]">
                      Private Page Just for Elisha
                    </h3>
                    <p className="text-sm text-[#B4AFA6] leading-relaxed">
                      A quiet surprise appreciation note.
                    </p>
                    <form onSubmit={unlockPrivateVault} className="space-y-2.5">
                      <div className="flex flex-wrap gap-2">
                        <input
                          type="password"
                          value={secretInput}
                          onChange={(e) => {
                            setSecretInput(e.target.value);
                            if (secretError) setSecretError(null);
                          }}
                          placeholder="Passkey..."
                          aria-label="Enter vault passkey"
                          autoComplete="off"
                          className="flex-1 min-w-[120px] px-3 py-2 rounded-[4px] bg-[#181C26] shadow-[inset_0_2px_6px_rgba(0,0,0,0.65)] text-sm font-mono-tabular text-[#F2EFE9]"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-[4px] bg-[#D9A72E] text-[#050608] text-sm font-semibold shadow-[3px_4px_10px_rgba(0,0,0,0.75)] hover:bg-[#F2EFE9] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Open Vault
                        </button>
                      </div>
                      {secretError && (
                        <p role="alert" className="text-sm text-[#CE3E4A] font-medium">
                          {secretError}
                        </p>
                      )}
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Peluche Cursor Sentinel */}
      {patrolOn && (
        <div
          aria-live="polite"
          className="fixed bottom-5 left-5 z-40 etb-box text-[#F2EFE9] px-4 py-3 flex items-center gap-3"
        >
          <div className="w-10 h-10 etb-box-inner grid place-items-center shrink-0">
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
          <div className="text-sm">
            <strong className="text-[#D9A72E] block">CSO Peluche on Patrol</strong>
            <span className="font-mono-tabular text-sm text-[#B4AFA6]">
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
    </>
  );
};
