import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react';
import { SiteHeader } from './components/SiteHeader';
import { HeroVortex } from './components/HeroVortex';
import { AnomalyAndLiterature } from './components/AnomalyAndLiterature';
import { ArtifactsGallery } from './components/ArtifactsGallery';
import { TriviaAndDefusal } from './components/TriviaAndDefusal';
import { GovernanceAndLegal } from './components/GovernanceAndLegal';
import { ARTIFACT_GALLERY } from './data/websiteData';

export default function App() {
  const [toast, setToast] = useState<{ msg: string; whisper?: boolean; key: number } | null>(null);
  const toastTimer = useRef<number | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light-script');
    root.classList.add('dark');
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i === null ? 0 : (i + 1) % ARTIFACT_GALLERY.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) =>
          i === null ? 0 : (i - 1 + ARTIFACT_GALLERY.length) % ARTIFACT_GALLERY.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  const handleToast = useCallback((msg: string, whisper = false) => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToast({ msg, whisper, key: Date.now() });
    toastTimer.current = window.setTimeout(() => {
      setToast(null);
    }, whisper ? 4200 : 2600);
  }, []);

  const currentArtifact = lightboxIdx !== null ? ARTIFACT_GALLERY[lightboxIdx] : null;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <SiteHeader />

      <main className="flex-1 min-w-0">
        <HeroVortex onToast={handleToast} />
        <AnomalyAndLiterature />
        <ArtifactsGallery onOpenLightbox={(idx) => setLightboxIdx(idx)} />
        <TriviaAndDefusal onToast={handleToast} />
        <GovernanceAndLegal />
      </main>

      {/* Global Toast / Broadcast Whisper */}
      {toast && (
        <div
          key={toast.key}
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm px-4 py-3 etb-box text-[#F2EFE9] flex items-start gap-3 transition-all"
        >
          {toast.whisper && <Sparkles className="w-4 h-4 text-[#D9A72E] mt-0.5 shrink-0" />}
          <span className={`text-sm sm:text-base leading-snug ${toast.whisper ? 'font-display' : 'font-medium'}`}>
            {toast.msg}
          </span>
        </div>
      )}

      {/* Fullscreen TV Artifact Lightbox */}
      {currentArtifact && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentArtifact.title}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="flex items-center justify-between gap-4 text-[#F2EFE9]"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <span className="text-sm font-semibold uppercase tracking-widest text-[#D9A72E] block">
                {currentArtifact.channel} · {currentArtifact.kicker}
              </span>
              <p className="text-sm text-[#B4AFA6] mt-0.5">
                {lightboxIdx + 1} of {ARTIFACT_GALLERY.length} · {currentArtifact.incident}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close artifact preview"
              className="w-10 h-10 etb-box text-[#F2EFE9] grid place-items-center hover:text-[#D9A72E] cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative flex-1 min-h-0 flex items-center justify-center my-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIdx((lightboxIdx - 1 + ARTIFACT_GALLERY.length) % ARTIFACT_GALLERY.length)
              }
              aria-label="Previous artifact"
              className="w-11 h-11 etb-box text-[#F2EFE9] grid place-items-center hover:text-[#D9A72E] cursor-pointer mr-3 shrink-0"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <img
              src={currentArtifact.src}
              alt={currentArtifact.alt}
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain rounded-[4px] shadow-[6px_8px_22px_rgba(0,0,0,0.92)]"
            />

            <button
              type="button"
              onClick={() => setLightboxIdx((lightboxIdx + 1) % ARTIFACT_GALLERY.length)}
              aria-label="Next artifact"
              className="w-11 h-11 etb-box text-[#F2EFE9] grid place-items-center hover:text-[#D9A72E] cursor-pointer ml-3 shrink-0"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="text-center text-sm text-[#B4AFA6]">
            Use arrow keys to navigate or press Escape to exit.
          </div>
        </div>
      )}
    </div>
  );
}
