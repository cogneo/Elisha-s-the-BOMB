import React, { useState } from 'react';
import { Maximize2, Tv } from 'lucide-react';
import { ARTIFACT_GALLERY } from '../data/websiteData';
import { StitchDivider } from './BrandMarks';

interface ArtifactsGalleryProps {
  onOpenLightbox: (index: number) => void;
}

export const ArtifactsGallery: React.FC<ArtifactsGalleryProps> = ({ onOpenLightbox }) => {
  const [forceColor, setForceColor] = useState(false);

  return (
    <section
      id="artifacts"
      aria-labelledby="h-artifacts"
      className="py-16 lg:py-24 px-5 sm:px-8 lg:px-12 bg-[var(--bg)] border-b border-[var(--line)]"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div className="flex items-baseline gap-5">
            <span className="font-display text-5xl sm:text-6xl text-[#2A9262] leading-none">
              03
            </span>
            <div>
              <h2 id="h-artifacts" className="font-display text-3xl sm:text-5xl text-[#3478C6]">
                Dimensional Artifacts
              </h2>
              <p className="text-[var(--ink-soft)] mt-1">
                Captured inside 1959 studio broadcast monitors. Hover any screen to shatter monochrome into primary color and inspect the incident.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setForceColor((c) => !c)}
            aria-pressed={forceColor}
            className="inline-flex items-center gap-2 min-h-[42px] px-4 etb-box text-sm font-semibold text-[var(--ink)] hover:text-[#D9A72E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Tv className="w-4 h-4 text-[#D9A72E]" />
            {forceColor ? 'Return to B&W Broadcast' : 'Reveal All Color'}
          </button>
        </div>

        {/* 1950s TV Set Monitor Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ARTIFACT_GALLERY.map((item, idx) => (
            <figure
              key={item.id}
              className="etb-box p-4 flex flex-col justify-between gap-4 group"
            >
              {/* Vintage TV Bezel + Screen */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-mono-tabular text-[#B4AFA6] pb-2.5 mb-3 border-b border-white/10">
                  <span style={{ color: item.accentHex }} className="font-semibold">
                    {item.channel}
                  </span>
                  <span>UHF · 1959 MONITOR</span>
                </div>

                <div className="relative aspect-[16/10] bg-[#080A0E] rounded-[4px] shadow-[4px_6px_14px_rgba(0,0,0,0.8)] overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    onClick={() => onOpenLightbox(idx)}
                    className={`w-full h-full object-cover cursor-zoom-in transition-all duration-500 ${
                      forceColor
                        ? 'grayscale-0 contrast-100 scale-[1.01]'
                        : 'grayscale contrast-125 group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-105'
                    }`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(idx)}
                    aria-label={`Inspect full artifact: ${item.title}`}
                    className="absolute bottom-2.5 right-2.5 w-8 h-8 etb-box-inner text-[#D9A72E] grid place-items-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Incident Caption */}
              <figcaption className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span
                    className="font-mono-tabular font-semibold uppercase tracking-wider"
                    style={{ color: item.accentHex }}
                  >
                    {item.kicker}
                  </span>
                </div>
                <h3 className="font-display text-xl text-[#F2EFE9] group-hover:text-[#D9A72E] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-[#B4AFA6] leading-relaxed">
                  {item.incident}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="pt-12 text-[#3478C6]">
          <StitchDivider variant="circuit" length={9} />
        </div>
      </div>
    </section>
  );
};
