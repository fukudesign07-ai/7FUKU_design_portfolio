import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Pause, Play, X } from 'lucide-react';
import { NO_BIG_DEAL_DATA, NoBigDealGalleryItem } from '../data/noBigDeal';

type NoBigDealPageProps = {
  onBackToPortfolio: () => void;
};

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function NoBigDealPage({ onBackToPortfolio }: NoBigDealPageProps) {
  const audioRefs = useRef<Record<string, HTMLAudioElement | null>>({});
  const [activeTrack, setActiveTrack] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [durations, setDurations] = useState<Record<string, number>>({});
  const [currentTimes, setCurrentTimes] = useState<Record<string, number>>({});
  const [jacketError, setJacketError] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState<'ALL' | 'ARTWORK' | 'GOODS'>('ALL');
  const [lightboxItem, setLightboxItem] = useState<NoBigDealGalleryItem | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Stop audio when unmounting special page
  useEffect(() => {
    return () => {
      Object.values(audioRefs.current).forEach((audio: HTMLAudioElement | null) => {
        if (audio) {
          audio.pause();
        }
      });
    };
  }, []);

  const handleToggleTrack = (trackNumber: string) => {
    const targetAudio = audioRefs.current[trackNumber];
    if (!targetAudio) return;

    // Pause all other tracks so only one track plays at a time
    Object.entries(audioRefs.current).forEach(([num, audio]: [string, HTMLAudioElement | null]) => {
      if (num !== trackNumber && audio && !audio.paused) {
        audio.pause();
      }
    });

    if (activeTrack === trackNumber && isPlaying) {
      targetAudio.pause();
      setIsPlaying(false);
      return;
    }

    setActiveTrack(trackNumber);
    try {
      if (targetAudio.readyState === 0) {
        targetAudio.load();
      }
      const playPromise = targetAudio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            // Silently handle missing or unloaded audio without showing error UI
            setIsPlaying(false);
          });
      } else {
        setIsPlaying(true);
      }
    } catch {
      setIsPlaying(false);
    }
  };

  const handleSeek = (trackNumber: string, value: number) => {
    const targetAudio = audioRefs.current[trackNumber];
    const duration = durations[trackNumber] || 0;
    if (!targetAudio || duration <= 0) return;

    targetAudio.currentTime = value;
    setCurrentTimes((prev) => ({ ...prev, [trackNumber]: value }));
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const galleryItems = NO_BIG_DEAL_DATA.artworkAndGoods.filter((item) =>
    galleryFilter === 'ALL' ? true : item.category === galleryFilter
  );

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-[#f3f1ec] relative overflow-x-hidden selection:bg-[#c22b2f] selection:text-[#f3f1ec]">
      {/* Subtle grit & halftone collage atmosphere */}
      <div className="fixed inset-0 punk-grit-bg pointer-events-none z-0 opacity-70" />
      <div className="fixed inset-0 punk-halftone pointer-events-none z-0 opacity-45" />

      {/* Top Navigation Bar - 3 zones */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#0c0c0c]/92 backdrop-blur-sm border-b border-white/15">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackToPortfolio();
            }}
            className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-[#f3f1ec]/80 hover:text-white transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#c22b2f]" />
            <span>7FUKU design</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-[11px] font-mono uppercase tracking-[0.22em] text-[#f3f1ec]/70">
            <button
              type="button"
              onClick={() => scrollToSection('nbd-player')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Music
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('nbd-lyrics')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Lyrics
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('nbd-artwork')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Artwork
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('nbd-credit')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Credit
            </button>
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection('nbd-player')}
            className="px-4 py-2 bg-[#c22b2f] hover:bg-[#d83439] text-[#f3f1ec] text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Listen
          </button>
        </div>
      </header>
      <div className="h-14 sm:h-16" aria-hidden="true" />

      {/* 1. HERO */}
      <section className="relative z-10 pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-32 px-4 sm:px-8 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Jacket Artwork — Visual Focal Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative order-1"
          >
            {/* Layered paper collage backings */}
            <div
              aria-hidden="true"
              className="absolute -inset-2 sm:-inset-3 bg-[#c22b2f] -rotate-2 torn-paper-strip opacity-90"
            />
            <div
              aria-hidden="true"
              className="absolute -inset-1.5 sm:-inset-2 bg-[#f3f1ec] rotate-1 opacity-95"
            />

            <div className="relative bg-[#111111] border-2 border-[#0c0c0c] overflow-hidden shadow-[14px_18px_0px_rgba(194,43,47,0.35)] aspect-square">
              {!jacketError ? (
                <img
                  src={NO_BIG_DEAL_DATA.jacketImage}
                  alt={NO_BIG_DEAL_DATA.fullTitle}
                  referrerPolicy="no-referrer"
                  onError={() => setJacketError(true)}
                  className="block w-full h-full object-cover select-none"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#141414] text-[#f3f1ec]">
                  <span className="font-[family-name:var(--font-punk)] text-4xl tracking-wider uppercase">
                    {NO_BIG_DEAL_DATA.artist}
                  </span>
                  <span className="mt-2 font-mono text-xs tracking-[0.25em] text-[#c22b2f]">
                    {NO_BIG_DEAL_DATA.title}
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Hero Typography & Concept */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="lg:col-span-6 order-2 flex flex-col items-start"
          >
            <div className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#f3f1ec]/65 mb-4 flex items-center gap-2.5">
              <span>Special Release</span>
              <span aria-hidden="true">/</span>
              <span className="text-[#c22b2f]">2027</span>
            </div>

            {/* Stencil Band Mark */}
            <div className="relative inline-block mb-4">
              <div className="bg-[#f3f1ec] text-[#0c0c0c] px-4 py-1.5 torn-paper-strip inline-block -rotate-1">
                <span className="font-[family-name:var(--font-punk)] text-2xl sm:text-3xl tracking-[0.14em] uppercase leading-none block">
                  {NO_BIG_DEAL_DATA.artist}
                </span>
              </div>
            </div>

            {/* Bold Punk Display Title */}
            <h1 className="font-[family-name:var(--font-punk)] text-[14vw] sm:text-6xl lg:text-7xl xl:text-[84px] uppercase leading-[0.94] tracking-[0.02em] text-[#f3f1ec] mb-6 [text-wrap:balance]">
              THE WORLD
              <br />
              <span className="inline-block bg-[#c22b2f] text-[#f3f1ec] px-3 py-1 mt-1.5 torn-paper-strip">
                IS WEIRD.
              </span>
            </h1>

            {/* Concept Strip */}
            <div className="w-full pt-5 border-t border-white/15 flex flex-col gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#f3f1ec]/50">
                Concept
              </span>
              <p className="font-sans text-lg sm:text-xl md:text-2xl font-normal tracking-[0.08em] text-[#f3f1ec]">
                {NO_BIG_DEAL_DATA.concept}
              </p>
            </div>

            {/* Quick Section Jump on Mobile */}
            <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6 font-mono text-[11px] uppercase tracking-[0.2em]">
              <button
                type="button"
                onClick={() => scrollToSection('nbd-player')}
                className="min-h-[44px] px-6 py-2.5 bg-[#f3f1ec] text-[#0c0c0c] hover:bg-[#c22b2f] hover:text-[#f3f1ec] font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Play Tracks
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('nbd-lyrics')}
                className="min-h-[44px] px-2 text-[#f3f1ec]/75 hover:text-white border-b border-white/25 hover:border-[#c22b2f] transition-colors cursor-pointer whitespace-nowrap"
              >
                Read Lyrics
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Torn Paper Transition into Light Paper Collage Section */}
      <div className="relative z-10 w-full h-6 bg-[#f3f1ec] torn-paper-top" />

      {/* 2. MUSIC PLAYER */}
      <section
        id="nbd-player"
        className="relative z-10 bg-[#f3f1ec] text-[#0c0c0c] py-16 sm:py-24 px-4 sm:px-8 punk-halftone-dark scroll-mt-14 sm:scroll-mt-16"
      >
        <div className="max-w-[1000px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-10 border-b-2 border-[#0c0c0c]">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#c22b2f] font-semibold mb-2">
                01 / Sound Track
              </div>
              <h2 className="font-[family-name:var(--font-punk)] text-4xl sm:text-5xl uppercase tracking-[0.04em] leading-none">
                Music Player
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#0c0c0c]/60">
              2 Versions · Single Track Playback
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {NO_BIG_DEAL_DATA.tracks.map((track) => {
              const isCurrent = activeTrack === track.number;
              const playingThis = isCurrent && isPlaying;
              const duration = durations[track.number] || 0;
              const currentTime = currentTimes[track.number] || 0;
              const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

              return (
                <div
                  key={track.number}
                  className={`relative bg-[#0c0c0c] text-[#f3f1ec] p-5 sm:p-8 border-2 transition-colors ${
                    playingThis
                      ? 'border-[#c22b2f] shadow-[8px_8px_0px_#c22b2f]'
                      : 'border-[#0c0c0c] shadow-[8px_8px_0px_rgba(12,12,12,0.18)]'
                  }`}
                >
                  {/* Hidden native audio element (no autoplay, silent on missing source) */}
                  <audio
                    ref={(el) => {
                      audioRefs.current[track.number] = el;
                    }}
                    src={track.src}
                    preload="metadata"
                    onLoadedMetadata={(e) => {
                      const audio = e.currentTarget;
                      if (Number.isFinite(audio.duration) && audio.duration > 0) {
                        setDurations((prev) => ({ ...prev, [track.number]: audio.duration }));
                      }
                    }}
                    onTimeUpdate={(e) => {
                      const audio = e.currentTarget;
                      setCurrentTimes((prev) => ({ ...prev, [track.number]: audio.currentTime }));
                    }}
                    onEnded={() => {
                      setIsPlaying(false);
                      setCurrentTimes((prev) => ({ ...prev, [track.number]: 0 }));
                      setActiveTrack(null);
                    }}
                    onError={() => {
                      // Intentionally silent: audio files may be added later
                    }}
                  />

                  <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7">
                    {/* Play / Pause Button (min 48px touch target for mobile) */}
                    <button
                      type="button"
                      onClick={() => handleToggleTrack(track.number)}
                      aria-label={
                        playingThis
                          ? `Pause ${track.title} ${track.version}`
                          : `Play ${track.title} ${track.version}`
                      }
                      className={`w-14 h-14 sm:w-16 sm:h-16 shrink-0 flex items-center justify-center transition-colors cursor-pointer ${
                        playingThis
                          ? 'bg-[#c22b2f] text-[#f3f1ec]'
                          : 'bg-[#f3f1ec] text-[#0c0c0c] hover:bg-[#c22b2f] hover:text-[#f3f1ec]'
                      }`}
                    >
                      {playingThis ? (
                        <Pause className="w-6 h-6 fill-current" />
                      ) : (
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      )}
                    </button>

                    {/* Track Meta & Seek Controls */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span className="font-[family-name:var(--font-punk)] text-2xl sm:text-3xl text-[#c22b2f] leading-none tabular-nums">
                            {track.number}
                          </span>
                          <h3 className="font-[family-name:var(--font-punk)] text-xl sm:text-2xl tracking-[0.04em] uppercase leading-none text-[#f3f1ec]">
                            {track.title}
                          </h3>
                          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#f3f1ec]/70">
                            {track.version}
                          </span>
                        </div>

                        <div className="font-[family-name:var(--font-mono-code)] text-xs tabular-nums tracking-wider text-[#f3f1ec]/75">
                          <span>{formatTime(currentTime)}</span>
                          <span className="mx-1.5 text-white/30">/</span>
                          <span>{duration > 0 ? formatTime(duration) : '--:--'}</span>
                        </div>
                      </div>

                      {/* Accessible Seek Bar with generous mobile touch target */}
                      <div className="relative py-3 flex items-center">
                        <div className="w-full h-2 bg-white/15 relative overflow-hidden">
                          <div
                            className="h-full bg-[#c22b2f] transition-[width] duration-100"
                            style={{ width: `${progressPct}%` }}
                          />
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={duration > 0 ? duration : 100}
                          step={0.1}
                          value={duration > 0 ? currentTime : 0}
                          disabled={duration <= 0}
                          onChange={(e) => handleSeek(track.number, Number(e.target.value))}
                          aria-label={`Seek ${track.title} ${track.version}`}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-default"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. LYRICS */}
      <section
        id="nbd-lyrics"
        className="relative z-10 bg-[#0c0c0c] text-[#f3f1ec] py-20 sm:py-28 px-4 sm:px-8 border-t border-white/15 scroll-mt-14 sm:scroll-mt-16"
      >
        <div className="max-w-[900px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-10 border-b border-white/20">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#c22b2f] font-semibold mb-2">
                02 / Words
              </div>
              <h2 className="font-[family-name:var(--font-punk)] text-4xl sm:text-5xl uppercase tracking-[0.04em] leading-none">
                Lyrics
              </h2>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#f3f1ec]/55">
              {NO_BIG_DEAL_DATA.title}
            </span>
          </div>

          {/* Paper Sheet Container */}
          <div className="relative bg-[#f3f1ec] text-[#0c0c0c] p-7 sm:p-12 md:p-16 shadow-[10px_10px_0px_#c22b2f]">
            <div className="max-w-2xl font-sans text-[14px] sm:text-[15.5px] md:text-[17px] leading-[1.75] sm:leading-[1.85] tracking-[0.03em] text-[#0c0c0c] flex flex-col gap-[3.25em] sm:gap-[3.5em]">
              {NO_BIG_DEAL_DATA.lyrics.split('\n\n\n').map((section, sectionIdx) => {
                const subBlocks = section.split('\n\n');
                if (subBlocks.length === 1) {
                  return (
                    <p key={sectionIdx} className="whitespace-pre-line">
                      {section}
                    </p>
                  );
                }
                return (
                  <div key={sectionIdx} className="flex flex-col gap-[1.65em] sm:gap-[1.75em]">
                    {subBlocks.map((block, blockIdx) => (
                      <p key={blockIdx} className="whitespace-pre-line">
                        {block}
                      </p>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. ARTWORK & GOODS */}
      <section
        id="nbd-artwork"
        className={`relative z-10 bg-[#f3f1ec] text-[#0c0c0c] px-4 sm:px-8 punk-halftone-dark scroll-mt-14 sm:scroll-mt-16 ${
          galleryItems.length > 0 ? 'py-20 sm:py-28' : 'py-12 sm:py-16'
        }`}
      >
        <div className="max-w-[1100px] mx-auto">
          <div
            className={`flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-[#0c0c0c] ${
              galleryItems.length > 0 ? 'pb-6 mb-10' : 'pb-4 mb-6'
            }`}
          >
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#c22b2f] font-semibold mb-2">
                03 / Visual Archive
              </div>
              <h2 className="font-[family-name:var(--font-punk)] text-4xl sm:text-5xl uppercase tracking-[0.04em] leading-none">
                ARTWORK &amp; GOODS
              </h2>
            </div>

            {NO_BIG_DEAL_DATA.artworkAndGoods.length > 0 && (
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em]">
                {(['ALL', 'ARTWORK', 'GOODS'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setGalleryFilter(tab)}
                    className={`min-h-[40px] px-4 py-1.5 border border-[#0c0c0c] transition-colors cursor-pointer ${
                      galleryFilter === tab
                        ? 'bg-[#0c0c0c] text-[#f3f1ec]'
                        : 'bg-transparent text-[#0c0c0c] hover:bg-[#0c0c0c]/10'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            )}
          </div>

          {galleryItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {galleryItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group text-left bg-[#0c0c0c] text-[#f3f1ec] border-2 border-[#0c0c0c] overflow-hidden shadow-[6px_6px_0px_rgba(12,12,12,0.2)] hover:shadow-[8px_8px_0px_#c22b2f] transition-shadow cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#141414]">
                    <img
                      src={item.src}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="block w-full h-full object-cover transition-transform duration-500 md:group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4 flex flex-col gap-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c22b2f]">
                      {item.category}
                    </span>
                    <span className="font-sans text-sm font-medium tracking-wide text-[#f3f1ec]">
                      {item.title}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5 py-1">
              <span className="font-[family-name:var(--font-punk)] text-2xl sm:text-3xl tracking-[0.08em] uppercase text-[#c22b2f] leading-none">
                COMING SOON
              </span>
              <p className="font-sans text-sm sm:text-[15px] text-[#0c0c0c]/75 tracking-wide">
                アートワークとグッズを準備中。
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 5. CREDIT & 6. BACK TO PORTFOLIO */}
      <footer
        id="nbd-credit"
        className="relative z-10 bg-[#0c0c0c] text-[#f3f1ec] pt-20 pb-20 sm:pt-28 sm:pb-24 px-4 sm:px-8 border-t border-white/15 scroll-mt-14 sm:scroll-mt-16"
      >
        <div className="max-w-[900px] mx-auto flex flex-col gap-16">
          {/* Credit */}
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#c22b2f] font-semibold mb-3">
              04 / Credit
            </div>
            <h2 className="font-[family-name:var(--font-punk)] text-3xl sm:text-4xl uppercase tracking-[0.04em] mb-8">
              Credits
            </h2>

            <div className="border-t border-white/15 divide-y divide-white/10 font-mono text-xs sm:text-sm tracking-[0.12em]">
              {NO_BIG_DEAL_DATA.credits.map((line, index) => (
                <div key={index} className="py-3.5 text-[#f3f1ec]/90">
                  {line}
                </div>
              ))}
            </div>
          </div>

          {/* 6. BACK TO PORTFOLIO */}
          <div className="pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackToPortfolio();
              }}
              className="inline-flex items-center justify-center gap-3 min-h-[48px] px-7 py-3 bg-[#f3f1ec] text-[#0c0c0c] hover:bg-[#c22b2f] hover:text-[#f3f1ec] font-mono text-xs uppercase tracking-[0.22em] font-semibold transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </a>

            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#f3f1ec]/45">
              7FUKU design — Airi Fukumoto
            </span>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal (for registered Artwork & Goods images) */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#0c0c0c] border border-white/20 p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 w-11 h-11 bg-[#c22b2f] text-white flex items-center justify-center hover:bg-[#d83439] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxItem.src}
              alt={lightboxItem.title}
              referrerPolicy="no-referrer"
              className="block w-full max-h-[75vh] object-contain mx-auto"
            />
            <div className="mt-4 flex flex-col gap-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c22b2f]">
                {lightboxItem.category}
              </span>
              <div className="font-sans text-base text-[#f3f1ec]">{lightboxItem.title}</div>
              {lightboxItem.note && (
                <p className="font-sans text-xs text-[#f3f1ec]/65">{lightboxItem.note}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
