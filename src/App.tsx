/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import Loader from './components/Loader';
import Hero from './components/Hero';
import Works from './components/Works';
import About from './components/About';
import Contact from './components/Contact';
import NoBigDealPage from './components/NoBigDealPage';
import NextStagePage from './components/NextStagePage';

const DEFAULT_TITLE = '7FUKU design｜AIRI FUKUMOTO';
const DEFAULT_DESCRIPTION =
  'グラフィックデザイナー・福本愛梨（7FUKU design）のポートフォリオサイト。想いや空気感を丁寧にすくい取り、ブランドの輪郭を整えるブランドビジュアル制作やアートディレクション、Instagram運用を行っています。';

const NBD_TITLE = 'THE WORLD IS WEIRD. | AIRI FUKUMOTO';
const NBD_DESCRIPTION =
  'AIRI FUKUMOTOによるNO BIG DEALの音楽作品。MELODIC ROCK VER. と LATIN FUNK ROCK VER. を公開中。';

const NEXT_STAGE_TITLE = 'NEXT STAGE — TOKYO GAME SHOW 2026｜7FUKU design';
const NEXT_STAGE_DESCRIPTION =
  '東京ゲームショウ2026の公式Tシャツデザイン「NEXT STAGE」および1点限定アートパネル（1 OF 1 / SOLD）の制作アーカイブ。7FUKU design（福本愛梨）。';

function normalizePath(pathname: string): string {
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

function updateMetaTag(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) {
    el.content = content;
  }
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [loading, setLoading] = useState<boolean>(
    () => normalizePath(window.location.pathname) === '/'
  );

  const isNoBigDeal = currentPath === '/no-big-deal';
  const isNextStage = currentPath === '/next-stage';

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (isNoBigDeal) {
      document.title = NBD_TITLE;
      updateMetaTag('meta[name="description"]', NBD_DESCRIPTION);
      updateMetaTag('meta[property="og:title"]', NBD_TITLE);
      updateMetaTag('meta[property="og:description"]', NBD_DESCRIPTION);
      updateMetaTag('meta[name="twitter:title"]', NBD_TITLE);
      updateMetaTag('meta[name="twitter:description"]', NBD_DESCRIPTION);
    } else if (isNextStage) {
      document.title = NEXT_STAGE_TITLE;
      updateMetaTag('meta[name="description"]', NEXT_STAGE_DESCRIPTION);
      updateMetaTag('meta[property="og:title"]', NEXT_STAGE_TITLE);
      updateMetaTag('meta[property="og:description"]', NEXT_STAGE_DESCRIPTION);
      updateMetaTag('meta[name="twitter:title"]', NEXT_STAGE_TITLE);
      updateMetaTag('meta[name="twitter:description"]', NEXT_STAGE_DESCRIPTION);
    } else {
      document.title = DEFAULT_TITLE;
      updateMetaTag('meta[name="description"]', DEFAULT_DESCRIPTION);
      updateMetaTag('meta[property="og:title"]', DEFAULT_TITLE);
      updateMetaTag('meta[property="og:description"]', DEFAULT_DESCRIPTION);
      updateMetaTag('meta[name="twitter:title"]', DEFAULT_TITLE);
      updateMetaTag('meta[name="twitter:description"]', DEFAULT_DESCRIPTION);
    }
  }, [isNoBigDeal, isNextStage]);

  const navigateTo = (path: string, scrollTargetId?: string) => {
    const next = normalizePath(path);
    if (next !== currentPath) {
      window.history.pushState({}, '', next);
      setCurrentPath(next);
    }
    if (scrollTargetId) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.getElementById(scrollTargetId)?.scrollIntoView({ behavior: 'smooth' });
        });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  if (isNoBigDeal) {
    return <NoBigDealPage onBackToPortfolio={() => navigateTo('/')} />;
  }

  if (isNextStage) {
    return <NextStagePage onBackToWorks={() => navigateTo('/', 'works')} />;
  }

  return (
    <main className="w-full bg-off-white text-charcoal min-h-screen relative font-sans palt noise-bg">
      {/* Background Grid Lines from Theme */}
      <div className="fixed top-0 right-[25%] md:right-[35%] w-[1px] h-full bg-black/[0.03] pointer-events-none z-0"></div>
      <div className="fixed top-0 right-[75%] md:right-[65%] w-[1px] h-full bg-black/[0.03] pointer-events-none z-0"></div>

      {loading && <Loader onComplete={() => setLoading(false)} />}
      
      {/* Navigation - Ultra Minimal */}
      <div className="fixed top-0 left-0 w-full h-24 md:h-32 bg-gradient-to-b from-[#e4e3e0] via-[#e4e3e0]/80 to-transparent z-30 pointer-events-none mix-blend-normal"></div>
      <nav className="fixed top-0 left-0 w-full px-5 md:px-12 pt-5 md:pt-8 pb-2 z-40 flex justify-between items-baseline pointer-events-none">
        <div className="flex flex-col pointer-events-auto">
          <span className="text-[8px] md:text-[9px] uppercase font-sans mb-[2px] text-[#4a4742]/80 tracking-[0.4em] font-medium">Studio</span>
          <h1 className="font-serif italic text-[#3a3733] text-[17px] md:text-xl tracking-wide">
            7FUKU design
          </h1>
        </div>
        <div className="font-sans font-medium uppercase text-[9px] md:text-[10px] tracking-[0.25em] md:tracking-[0.4em] text-[#4a4742] flex gap-5 md:gap-12 pointer-events-auto">
          <span className="cursor-pointer hover:text-[#1a1a1a] transition-colors" onClick={() => document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' })}>Works</span>
          <span className="cursor-pointer hover:text-[#1a1a1a] transition-colors" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>About</span>
          <span className="cursor-pointer opacity-60 hover:opacity-100 transition-opacity" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Contact</span>
        </div>
      </nav>

      <Hero />
      <Works
        onOpenSpecial={() => navigateTo('/no-big-deal')}
        onNavigate={(path) => navigateTo(path)}
      />
      <About />
      <Contact />
    </main>
  );
}
