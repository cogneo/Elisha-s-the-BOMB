import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BombEmblem, BrandWordmark } from './BrandMarks';

const NAV_LINKS = [
  { href: '#anomaly', label: 'The Anomaly' },
  { href: '#literature', label: 'Literature' },
  { href: '#artifacts', label: 'Artifacts' },
  { href: '#trivia', label: 'YDKJ Trivia' },
  { href: '#governance', label: 'Governance' },
];

export const SiteHeader: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur-md">
      <div className="max-w-[1200px] mx-auto h-16 px-4 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Title (single line) */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-[var(--ink)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D9A72E]"
          style={{ '--bomb-knockout': 'var(--bg)' } as React.CSSProperties}
        >
          <BombEmblem className="w-7 h-8 text-[#D9A72E] shrink-0" />
          <BrandWordmark compact className="text-[var(--ink)]" bombHex="#D9A72E" />
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium uppercase tracking-wider text-[var(--ink-soft)] hover:text-[#D9A72E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#elisha-zone"
            className="inline-flex items-center justify-center min-h-[40px] px-4 rounded-[4px] bg-[#D9A72E] text-[#050608] text-sm font-semibold uppercase tracking-wider shadow-[3px_4px_10px_rgba(0,0,0,0.75)] hover:bg-[#F2EFE9] transition-colors whitespace-nowrap shrink-0"
          >
            Defuse Bomb
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden w-10 h-10 etb-box-inner text-[var(--ink)] grid place-items-center cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[var(--line)] bg-[var(--surface)] px-4 py-3 space-y-1"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 text-sm font-medium uppercase tracking-wider text-[var(--ink)] hover:text-[#D9A72E] border-b border-[var(--line)] last:border-b-0"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
