import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowUp,
  ChevronDown,
  ShieldCheck,
  X,
} from 'lucide-react';
import { BombEmblem, BrandWordmark, TwilightPortrait, TwilightSpiral } from './BrandMarks';
import { CAREER_OPENINGS } from '../data/brandData';
import { FAQ_ITEMS, LEGAL_DOCUMENTS } from '../data/websiteData';

const ROI_METRICS = [
  { quarter: 'Q1', metric: '241 + 3 ½ Seam Tolerance', result: '0.00 mm drift', badge: 'Atelier Certified', hex: '#2A9262' },
  { quarter: 'Q2', metric: 'Password123 Attempts Blocked', result: '1,402 rejected', badge: 'Zero-Day Hold', hex: '#CE3E4A' },
  { quarter: 'Q3', metric: 'De-escalation Scones Baked', result: '84 warm batches', badge: '100% Morale', hex: '#D9A72E' },
  { quarter: 'Q4', metric: 'Peluche Midnight Cursor Audits', result: '365 nights', badge: 'Treat Balanced', hex: '#3478C6' },
];

export const GovernanceAndLegal: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [rejectedRole, setRejectedRole] = useState<string | null>(null);
  const [activeLegalId, setActiveLegalId] = useState<'terms' | 'privacy' | 'disclaimer'>('terms');

  useEffect(() => {
    if (!rejectedRole) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setRejectedRole(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [rejectedRole]);

  const currentDoc = LEGAL_DOCUMENTS.find((d) => d.id === activeLegalId) || LEGAL_DOCUMENTS[0];

  return (
    <>
      {/* ================= 06 LEADERSHIP, GOVERNANCE & ROI(E) ================= */}
      <section
        id="governance"
        aria-labelledby="h-governance"
        className="relative overflow-hidden py-16 lg:py-24 px-5 sm:px-8 lg:px-12 bg-[var(--band-alt)] text-[#F2EFE9] border-b border-[var(--line)]"
      >
        <TwilightSpiral
          tilted
          spin
          className="absolute -right-24 top-1/2 -translate-y-1/2 w-[480px] h-[480px] text-[#D9A72E]/10"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto">
          <div className="flex items-baseline gap-5 mb-10">
            <span className="font-display text-5xl sm:text-6xl text-[#D9A72E] leading-none">
              06
            </span>
            <div>
              <h2 id="h-governance" className="font-display text-3xl sm:text-5xl text-[#2A9262]">
                Leadership, Governance &amp; ROI(E)
              </h2>
              <p className="text-[#B4AFA6] mt-1">
                Formal corporate hierarchy where every division reports directly back to Elisha, audited by Chief Security Officer Peluche.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Org Chart */}
            <div className="etb-box p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="font-display text-2xl text-[#D9A72E]">
                  Executive Org Chart
                </h3>
                <p className="text-sm text-[#B4AFA6] mt-1">
                  All roads lead back to Elisha; security enforced by one unblinking Siamese cat.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                <div className="bg-[#D9A72E] text-[#050608] rounded-[4px] shadow-[4px_6px_14px_rgba(0,0,0,0.8)] px-5 py-3.5 text-center w-full sm:w-auto">
                  <span className="font-mono-tabular text-sm uppercase tracking-widest block font-semibold">
                    Chair · CEO · Unquestionable Lead
                  </span>
                  <strong className="font-display text-xl">Elisha (&ldquo;The Bomb&rdquo;)</strong>
                </div>
                <div className="etb-box-inner text-[#F2EFE9] px-4 py-3.5 text-center w-full sm:w-auto">
                  <span className="font-mono-tabular text-sm uppercase tracking-widest block text-[#3478C6]">
                    Chief Security Officer
                  </span>
                  <strong className="font-display text-lg">Peluche (Siamese)</strong>
                </div>
              </div>

              <div className="h-5 w-px bg-white/25 mx-auto" aria-hidden="true" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {[
                  { dept: 'Zero-Day Defense', lead: 'Reports to Elisha', hex: '#3478C6' },
                  { dept: 'Atelier 241 + 3 ½', lead: 'Reports to Elisha', hex: '#2A9262' },
                  { dept: 'Bomb-Ass Bakery', lead: 'Reports to Elisha', hex: '#D9A72E' },
                  { dept: 'Fifth Dimension Press', lead: 'Reports to Elisha', hex: '#CE3E4A' },
                ].map((d) => (
                  <div key={d.dept} className="etb-box-inner p-3.5">
                    <strong className="font-display text-lg block" style={{ color: d.hex }}>
                      {d.dept}
                    </strong>
                    <span className="text-[#F2EFE9]/75 font-medium">{d.lead}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ROI(E) Table */}
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-2xl text-[#3478C6]">
                  ROI(E): Return on Elisha
                </h3>
                <p className="text-sm text-[#B4AFA6] mt-1">
                  Quarterly sewing tolerance, scone output, and threat prevention ledger.
                </p>
              </div>

              <div className="overflow-x-auto etb-box">
                <table className="w-full text-left border-collapse text-base">
                  <thead>
                    <tr className="border-b border-white/15 text-sm uppercase tracking-wider text-[#D9A72E]">
                      <th className="py-3.5 px-4">Period</th>
                      <th className="py-3.5 px-4">Audit Metric</th>
                      <th className="py-3.5 px-4">Output</th>
                      <th className="py-3.5 px-4">Status</th>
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
                        <td className="py-3.5 px-4 text-sm font-semibold whitespace-nowrap" style={{ color: row.hex }}>
                          {row.badge}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Compliance FAQ + Careers */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 mt-14 items-start">
            {/* Hazard FAQ */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[#CE3E4A]">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <h3 className="font-display text-2xl text-[#F2EFE9]">
                  Compliance &amp; Hazard FAQ
                </h3>
              </div>

              <div className="etb-box divide-y divide-white/10">
                {FAQ_ITEMS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                        aria-expanded={isOpen}
                        className="w-full p-4 text-left flex items-center justify-between gap-4 hover:bg-black/40 transition-colors cursor-pointer"
                      >
                        <div>
                          <span className="font-mono-tabular text-sm text-[#D9A72E] block mb-0.5">
                            {item.clearance}
                          </span>
                          <span className="text-base font-semibold text-[#F2EFE9]">
                            {item.question}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[#D9A72E] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 text-sm sm:text-base text-[#B4AFA6] leading-relaxed">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Careers */}
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-2xl text-[#CE3E4A]">
                  Careers &amp; Talent Acquisition
                </h3>
                <p className="text-sm text-[#B4AFA6] mt-1">
                  Open roles across baking, sewing, feline telemetry, and executive support.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CAREER_OPENINGS.map((job, idx) => {
                  const deptColors = ['#D9A72E', '#2A9262', '#3478C6', '#CE3E4A'];
                  return (
                    <div
                      key={job.title}
                      className="etb-box p-5 flex flex-col justify-between gap-4"
                    >
                      <div>
                        <span
                          className="text-sm font-semibold uppercase tracking-wider block mb-1"
                          style={{ color: deptColors[idx % deptColors.length] }}
                        >
                          {job.dept}
                        </span>
                        <h4 className="font-display text-xl text-[#F2EFE9]">
                          {job.title}
                        </h4>
                        <p className="text-sm text-[#B4AFA6] mt-1.5 leading-relaxed">
                          {job.summary}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setRejectedRole(job.title)}
                        className="self-start min-h-[38px] px-4 rounded-[4px] bg-[#3478C6] text-[#F2EFE9] text-sm font-semibold shadow-[3px_4px_10px_rgba(0,0,0,0.75)] hover:bg-[#D9A72E] hover:text-[#050608] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Apply now
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Elisha's Binding Legal Documents */}
          <div className="mt-14 relative overflow-hidden etb-box p-6 sm:p-8">
            <TwilightPortrait
              character="masks"
              className="hidden md:block absolute -right-4 -bottom-4 w-44 h-52 text-[#CE3E4A]/12"
            />
            <div className="relative z-10 max-w-3xl space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-[#2A9262]">
                  <ShieldCheck className="w-5 h-5 shrink-0" />
                  <h3 className="font-display text-2xl text-[#F2EFE9]">
                    Elisha&rsquo;s Documents
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {LEGAL_DOCUMENTS.map((doc) => (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => setActiveLegalId(doc.id)}
                      aria-pressed={activeLegalId === doc.id}
                      className={`px-3.5 py-1.5 text-sm font-semibold rounded-[4px] shadow-[3px_4px_10px_rgba(0,0,0,0.75)] cursor-pointer transition-colors whitespace-nowrap ${
                        activeLegalId === doc.id
                          ? 'bg-[#D9A72E] text-[#050608]'
                          : 'bg-[#181C26] text-[#B4AFA6] hover:text-[#F2EFE9]'
                      }`}
                    >
                      {doc.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/15 pt-4 space-y-3">
                <span className="font-mono-tabular text-sm text-[#D9A72E] block">
                  {currentDoc.code}
                </span>
                <ul className="space-y-2.5 text-sm sm:text-base text-[#B4AFA6] leading-relaxed">
                  {currentDoc.clauses.map((clause) => (
                    <li key={clause}>{clause}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= QUIET BROADCAST FOOTER ================= */}
      <footer className="bg-[#050608] text-[#F2EFE9] py-12 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4" style={{ '--bomb-knockout': '#050608' } as React.CSSProperties}>
            <BombEmblem className="w-10 h-12 text-[#D9A72E]" />
            <div>
              <BrandWordmark className="text-[#F2EFE9]" bombHex="#D9A72E" />
              <p className="text-sm text-[#B4AFA6] mt-1">
                The Elisha Zone · CSO: Peluche · Seam Spec: 241 + 3 ½
              </p>
            </div>
          </div>

          <a
            href="#top"
            className="inline-flex items-center gap-2 min-h-[42px] px-5 etb-box text-sm font-semibold text-[#F2EFE9] hover:text-[#D9A72E] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Back to top
          </a>
        </div>
      </footer>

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
            className="max-w-md w-full etb-box text-[#F2EFE9] p-6 sm:p-8 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono-tabular text-sm uppercase tracking-widest text-[#CE3E4A] font-semibold block mb-1">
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
                className="w-8 h-8 etb-box-inner grid place-items-center text-[#F2EFE9] hover:text-[#D9A72E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-base text-[#B4AFA6] leading-relaxed">
              Your application for <strong className="text-[#D9A72E]">{rejectedRole}</strong> cannot be processed:
            </p>
            <p className="font-display text-lg text-[#D9A72E] etb-box-inner p-4">
              &ldquo;Application rejected: Department capacity already maxed out by Elisha.&rdquo;
            </p>
            <p className="text-sm text-[#B4AFA6]">
              Countersigned by Peluche, Chief Security Officer. Console compensation: one imaginary lemon-berry scone.
            </p>
            <button
              type="button"
              onClick={() => setRejectedRole(null)}
              className="w-full min-h-[42px] rounded-[4px] bg-[#D9A72E] text-[#050608] text-sm font-semibold shadow-[3px_4px_10px_rgba(0,0,0,0.75)] hover:bg-[#F2EFE9] transition-colors cursor-pointer"
            >
              Acknowledge Elisha&rsquo;s Supremacy
            </button>
          </div>
        </div>
      )}
    </>
  );
};
