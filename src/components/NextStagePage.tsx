import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { NEXT_STAGE_DATA } from '../data/nextStage';

type NextStagePageProps = {
  onBackToWorks: () => void;
};

export default function NextStagePage({ onBackToWorks }: NextStagePageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <main className="w-full bg-off-white text-charcoal min-h-screen relative font-sans palt noise-bg overflow-x-hidden">
      {/* Background Grid Lines matching main portfolio */}
      <div className="fixed top-0 right-[25%] md:right-[35%] w-[1px] h-full bg-black/[0.03] pointer-events-none z-0" />
      <div className="fixed top-0 right-[75%] md:right-[65%] w-[1px] h-full bg-black/[0.03] pointer-events-none z-0" />

      {/* Navigation matching main portfolio */}
      <div className="fixed top-0 left-0 w-full h-24 md:h-32 bg-gradient-to-b from-[#e4e3e0] via-[#e4e3e0]/80 to-transparent z-30 pointer-events-none" />
      <nav className="fixed top-0 left-0 w-full px-5 md:px-12 pt-5 md:pt-8 pb-2 z-40 flex justify-between items-baseline">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onBackToWorks();
          }}
          className="flex flex-col group"
        >
          <span className="text-[8px] md:text-[9px] uppercase font-sans mb-[2px] text-[#4a4742]/80 tracking-[0.4em] font-medium">
            Studio
          </span>
          <span className="font-serif italic text-[#3a3733] text-[17px] md:text-xl tracking-wide group-hover:text-[#1a1a1a] transition-colors">
            7FUKU design
          </span>
        </a>

        <a
          href="/#works"
          onClick={(e) => {
            e.preventDefault();
            onBackToWorks();
          }}
          className="inline-flex items-center gap-2 font-sans font-medium uppercase text-[9px] md:text-[10px] tracking-[0.25em] md:tracking-[0.4em] text-[#4a4742] hover:text-[#1a1a1a] transition-colors min-h-[44px]"
        >
          <ArrowLeft className="w-3.5 h-3.5 opacity-60" />
          <span>Back to Works</span>
        </a>
      </nav>

      {/* Hero / Project Overview */}
      <section className="relative z-10 pt-32 pb-20 md:pt-44 md:pb-32 lg:pt-48 lg:pb-40 max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUpVariant}
            className="lg:col-span-5 flex flex-col items-start text-left"
          >
            <div className="text-[9px] md:text-[10px] font-sans uppercase tracking-[0.3em] mb-4 md:mb-6 font-medium opacity-60">
              <span className="opacity-50 mr-2 md:inline hidden">PROJ.</span>
              {NEXT_STAGE_DATA.id}
              <span className="mx-2 md:mx-4 opacity-30">/</span>
              {NEXT_STAGE_DATA.category}
            </div>

            <h1 className="font-serif text-[11vw] sm:text-5xl md:text-[60px] lg:text-[72px] xl:text-[84px] font-light tracking-tighter leading-[0.98] mb-4 md:mb-6 text-charcoal">
              {NEXT_STAGE_DATA.title}
            </h1>

            <div className="text-[10px] md:text-xs font-sans uppercase tracking-[0.3em] text-charcoal/60 mb-6 md:mb-8">
              {NEXT_STAGE_DATA.event}
            </div>

            <p className="font-sans text-[12px] md:text-sm lg:text-[15px] leading-[2.2] md:leading-relaxed max-w-md text-charcoal/80 whitespace-pre-wrap">
              {NEXT_STAGE_DATA.description}
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUpVariant}
            className="lg:col-span-7 md:w-[85%] md:mx-auto lg:w-full"
          >
            <div className="w-full relative bg-off-white p-6 sm:p-10 md:p-12 lg:p-16">
              <img
                src={NEXT_STAGE_DATA.images.tshirtMockup}
                alt={`${NEXT_STAGE_DATA.title} — ${NEXT_STAGE_DATA.event} T-Shirt`}
                className="block w-full h-auto object-contain select-none [filter:drop-shadow(0_14px_24px_rgba(0,0,0,0.08))]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 01 / Design Artwork */}
      <section className="relative z-10 py-16 md:py-28 lg:py-36 max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-start">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '80px' }}
            variants={fadeUpVariant}
            className="lg:col-span-4 lg:sticky lg:top-32"
          >
            <div className="text-[9px] md:text-[10px] font-sans uppercase tracking-[0.3em] mb-4 font-medium opacity-60">
              01 <span className="mx-2 opacity-30">/</span> Original Artwork
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-light tracking-tighter leading-[1.05] mb-5 text-charcoal">
              Design Artwork
            </h2>
            <p className="font-sans text-[12px] md:text-sm leading-[2.2] text-charcoal/75 max-w-sm">
              {NEXT_STAGE_DATA.event} 公式Tシャツおよびアートパネルのために制作したデザイン原画。
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '80px' }}
            variants={fadeUpVariant}
            className="lg:col-span-8 md:w-[88%] md:mx-auto lg:w-full"
          >
            <div className="w-full relative industrial-shadow overflow-hidden">
              <img
                src={NEXT_STAGE_DATA.images.artwork}
                alt={`${NEXT_STAGE_DATA.title} — Original Design Artwork`}
                className="block w-full h-auto object-contain select-none"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 02 / Art Panel (1 OF 1 / SOLD) */}
      <section className="relative z-10 py-16 md:py-28 lg:py-36 max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '80px' }}
            variants={fadeUpVariant}
            className="lg:col-span-7 lg:order-1 md:w-[88%] md:mx-auto lg:w-full"
          >
            <div className="w-full relative industrial-shadow overflow-hidden">
              <img
                src={NEXT_STAGE_DATA.images.artPanelVenue}
                alt={`${NEXT_STAGE_DATA.title} — Art Panel (1 OF 1 / SOLD)`}
                className="block w-full h-auto object-contain select-none"
              />
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '80px' }}
            variants={fadeUpVariant}
            className="lg:col-span-5 lg:order-2 flex flex-col items-start"
          >
            <div className="text-[9px] md:text-[10px] font-sans uppercase tracking-[0.3em] mb-4 font-medium opacity-60">
              02 <span className="mx-2 opacity-30">/</span> Art Panel
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-light tracking-tighter leading-[1.05] mb-4 text-charcoal">
              ART PANEL
            </h2>
            <div className="text-[11px] md:text-xs font-sans uppercase tracking-[0.32em] font-medium text-charcoal mb-6">
              {NEXT_STAGE_DATA.panelStatus}
            </div>
            <p className="font-sans text-[12px] md:text-sm leading-[2.2] text-charcoal/75 max-w-sm">
              同デザインは会場にて1点限定のアートパネルとして展示・販売され、購入されました。
            </p>
          </motion.div>
        </div>
      </section>

      {/* 03 / Exhibition Venue */}
      <section className="relative z-10 py-16 md:py-28 lg:py-36 max-w-[1600px] mx-auto px-6 md:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '80px' }}
          variants={fadeUpVariant}
          className="mb-10 md:mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div>
            <div className="text-[9px] md:text-[10px] font-sans uppercase tracking-[0.3em] mb-4 font-medium opacity-60">
              03 <span className="mx-2 opacity-30">/</span> Venue Archive
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[44px] font-light tracking-tighter leading-[1.05] text-charcoal">
              Exhibition Record
            </h2>
          </div>
          <p className="font-sans text-[12px] md:text-sm leading-[2.2] text-charcoal/75 max-w-md">
            {NEXT_STAGE_DATA.event} 公式グッズ販売ブースにおける展示風景。
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '80px' }}
          variants={fadeUpVariant}
          className="w-full relative industrial-shadow overflow-hidden"
        >
          <img
            src={NEXT_STAGE_DATA.images.venue}
            alt={`${NEXT_STAGE_DATA.title} — ${NEXT_STAGE_DATA.event} Exhibition Venue`}
            className="block w-full h-auto object-contain select-none"
          />
        </motion.div>
      </section>

      {/* Footer / Back to Works */}
      <footer className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-12 pt-12 pb-24 md:pt-20 md:pb-32 border-t border-charcoal/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <a
          href="/#works"
          onClick={(e) => {
            e.preventDefault();
            onBackToWorks();
          }}
          className="inline-flex items-center gap-2.5 text-[11px] md:text-xs font-sans uppercase tracking-[0.25em] text-charcoal border-b border-charcoal/30 pb-1.5 hover:border-charcoal transition-colors min-h-[44px]"
        >
          <ArrowLeft className="w-3.5 h-3.5 opacity-60" />
          <span>Back to Works</span>
        </a>

        <span className="text-[9px] uppercase tracking-[0.3em] font-sans opacity-50">
          © {new Date().getFullYear()} 7FUKU design. All rights reserved.
        </span>
      </footer>
    </main>
  );
}
