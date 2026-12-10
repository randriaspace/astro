import { useState, useEffect, useRef, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  PanInfo,
} from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { ProjectItem, UiCopy } from '../data/resumeData';
import { ThinRoundedTelescope } from './ThinRoundedIcons';

interface SelectedWorksProps {
  projects: ProjectItem[];
  copy: UiCopy['worksSection'];
}

const mediaSlideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 36 : -36,
    scale: 1.04,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -36 : 36,
    scale: 0.98,
  }),
};

const contentSlideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 22 : -22,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -22 : 22,
  }),
};

export function SelectedWorks({ projects, copy }: SelectedWorksProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const totalSlides = projects.length;
  const safeIndex = totalSlides > 0 ? activeIndex % totalSlides : 0;
  const activeProject = projects[safeIndex] ?? projects[0];

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });
  const mediaParallaxY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  const progressRatio = totalSlides > 0 ? (safeIndex + 1) / totalSlides : 1;
  const progressSpring = useSpring(progressRatio, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    progressSpring.set(progressRatio);
  }, [progressRatio, progressSpring]);

  const goToSlide = useCallback(
    (nextIdx: number, dirOverride?: number) => {
      if (totalSlides <= 1) return;
      const wrapped = (nextIdx + totalSlides) % totalSlides;
      setDirection(dirOverride ?? (wrapped >= safeIndex ? 1 : -1));
      setActiveIndex(wrapped);
    },
    [totalSlides, safeIndex]
  );

  const handleNext = useCallback(() => {
    goToSlide(safeIndex + 1, 1);
  }, [goToSlide, safeIndex]);

  const handlePrev = useCallback(() => {
    goToSlide(safeIndex - 1, -1);
  }, [goToSlide, safeIndex]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (totalSlides <= 1) return;
    if (info.offset.x < -55 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedProject) {
        setSelectedProject(null);
        return;
      }

      if (selectedProject || totalSlides <= 1) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, totalSlides, handleNext, handlePrev]);

  if (!activeProject) return null;

  return (
    <section
      id="works"
      className="py-20 md:py-28 border-b border-[#E3DFEC] dark:border-[#282438] bg-[#F7F6FA] dark:bg-[#0B0A10] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-12 md:mb-14">
          <p className="font-hand text-xl sm:text-2xl font-semibold text-[#5B2C8E] dark:text-[#C09BFF] mb-2 inline-flex items-center gap-2">
            <ThinRoundedTelescope className="w-5 h-5 shrink-0" />
            <span>{copy.kicker}</span>
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#12101B] dark:text-[#F6F4FA]"
            style={{ textWrap: 'balance' }}
          >
            {copy.heading}
          </h2>
        </div>

        {/* Immersive Split Spotlight Slide Stage */}
        <motion.div
          ref={stageRef}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#FFFFFF] dark:bg-[#13111C] border border-[#E3DFEC] dark:border-[#282438] rounded-2xl overflow-hidden"
          role="region"
          aria-roledescription="carousel"
          aria-label={copy.slideNavLabel}
        >
          {/* Top Progress Bar */}
          <div className="h-[3px] w-full bg-[#EFEDF5] dark:bg-[#1A1726]">
            <motion.div
              style={{ scaleX: progressSpring, transformOrigin: '0% 50%' }}
              className="h-full bg-[#5B2C8E] dark:bg-[#9D6BFF]"
            />
          </div>

          <motion.div
            drag={totalSlides > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.1}
            onDragEnd={handleDragEnd}
            className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            {/* Left Visual Frame with Scroll Parallax */}
            <div className="lg:col-span-6 relative overflow-hidden bg-[#EFEDF5] dark:bg-[#1A1726] border-b lg:border-b-0 lg:border-r border-[#E3DFEC] dark:border-[#282438] min-h-[280px] sm:min-h-[360px] lg:min-h-[470px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.button
                  key={activeProject.id}
                  type="button"
                  custom={direction}
                  variants={mediaSlideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setSelectedProject(activeProject)}
                  className="group relative w-full h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[470px] block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#5B2C8E]"
                >
                  <motion.div
                    style={{ y: mediaParallaxY }}
                    className="absolute inset-0 scale-[1.08] will-change-transform"
                  >
                    {!brokenImages[activeProject.id] ? (
                      <img
                        src={activeProject.imageUrl}
                        alt={activeProject.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({
                            ...prev,
                            [activeProject.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#EFEDF5] to-[#E3DFEC] dark:from-[#1A1726] dark:to-[#282438] text-center">
                        <span className="font-display text-xl font-semibold text-[#12101B] dark:text-[#F6F4FA]">
                          {activeProject.title}
                        </span>
                        <span className="mt-2 text-xs text-[#534E63] dark:text-[#A6A0BA]">
                          {copy.categoryLabels[activeProject.category]}
                        </span>
                      </div>
                    )}
                  </motion.div>

                  {/* Measured contrast scrim */}
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#0B0A10]/85 via-[#0B0A10]/40 to-transparent flex items-end justify-between gap-4">
                    <span className="text-xs font-mono tabular-nums text-white/90">
                      {activeProject.year}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white group-hover:text-[#D5BCFF] transition-colors">
                      <span>{copy.inspect}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </motion.button>
              </AnimatePresence>
            </div>

            {/* Right Editorial Dossier */}
            <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeProject.id}
                  custom={direction}
                  variants={contentSlideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col justify-between h-full space-y-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#716B82] dark:text-[#A6A0BA] mb-3">
                      <span className="font-medium text-[#5B2C8E] dark:text-[#C09BFF]">
                        {copy.categoryLabels[activeProject.category]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activeProject.client}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{activeProject.year}</span>
                    </div>

                    <h3
                      className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#12101B] dark:text-[#F6F4FA]"
                      style={{ textWrap: 'balance' }}
                    >
                      {activeProject.title}
                    </h3>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#534E63] dark:text-[#A6A0BA]">
                      {activeProject.summary}
                    </p>

                    {activeProject.details.length > 0 && (
                      <ul className="mt-5 space-y-2.5">
                        {activeProject.details.slice(0, 2).map((detail, dIdx) => (
                          <li
                            key={dIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#534E63] dark:text-[#D5CEE6]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-1.5 rounded-full bg-[#5B2C8E] dark:bg-[#C09BFF] shrink-0"
                            />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="space-y-5 pt-4 border-t border-[#E3DFEC] dark:border-[#282438]">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono tabular-nums text-[#12101B] dark:text-[#ECE8F5]">
                      {activeProject.metrics.map((metric) => (
                        <div key={metric} className="truncate">
                          {metric}
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#716B82] dark:text-[#A6A0BA] max-w-sm">
                        <span className="font-medium text-[#534E63] dark:text-[#D5CEE6]">
                          {copy.focusLabel}
                        </span>
                        {activeProject.stack.slice(0, 3).map((tech, tIdx, arr) => (
                          <span key={tech} className="inline-flex items-center gap-2">
                            <span>{tech}</span>
                            {tIdx < arr.length - 1 && (
                              <span aria-hidden="true" className="text-[#CFC8DF] dark:text-[#3E3854]">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(activeProject)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#5B2C8E] hover:bg-[#482173] dark:bg-[#7340B0] dark:hover:bg-[#834EC2] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#5B2C8E]"
                      >
                        <span>{copy.inspect}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Slide Navigation Dock */}
          <div className="px-6 sm:px-8 py-4 border-t border-[#E3DFEC] dark:border-[#282438] bg-[#F7F6FA] dark:bg-[#1A1726] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Clickable Slide Selectors */}
            <div className="flex items-center gap-4 overflow-x-auto pb-1 sm:pb-0">
              {projects.map((proj, idx) => {
                const isSelected = idx === safeIndex;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`relative py-1.5 text-left text-xs transition-colors duration-150 whitespace-nowrap shrink-0 max-w-[220px] truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2C8E] rounded-sm ${
                      isSelected
                        ? 'text-[#12101B] dark:text-[#F6F4FA] font-semibold'
                        : 'text-[#716B82] dark:text-[#A6A0BA] hover:text-[#12101B] dark:hover:text-[#F6F4FA]'
                    }`}
                  >
                    <span className="truncate">{proj.title.split(' — ')[0]}</span>
                    {isSelected && (
                      <motion.span
                        layoutId="works-slide-underline"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#5B2C8E] dark:bg-[#9D6BFF] rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Progress Counter + Arrow Controls */}
            <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
              <span className="text-xs font-mono tabular-nums text-[#534E63] dark:text-[#A6A0BA]">
                {safeIndex + 1} / {totalSlides}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={totalSlides <= 1}
                  aria-label={copy.prevSlide}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E3DFEC] dark:border-[#282438] bg-[#FFFFFF] dark:bg-[#13111C] text-[#12101B] dark:text-[#F6F4FA] hover:border-[#5B2C8E]/50 hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] disabled:opacity-40 disabled:pointer-events-none transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2C8E]"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={totalSlides <= 1}
                  aria-label={copy.nextSlide}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E3DFEC] dark:border-[#282438] bg-[#FFFFFF] dark:bg-[#13111C] text-[#12101B] dark:text-[#F6F4FA] hover:border-[#5B2C8E]/50 hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] disabled:opacity-40 disabled:pointer-events-none transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2C8E]"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#0B0A10]/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-[#FFFFFF] dark:bg-[#13111C] border border-[#E3DFEC] dark:border-[#282438] rounded-2xl overflow-hidden shadow-xl my-auto"
            >
              <div className="px-6 py-4 border-b border-[#E3DFEC] dark:border-[#282438] flex items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#716B82] dark:text-[#A6A0BA]">
                  <span className="font-medium text-[#5B2C8E] dark:text-[#C09BFF]">
                    {copy.categoryLabels[selectedProject.category]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.client}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{selectedProject.year}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label={copy.closeModal}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#534E63] dark:text-[#A6A0BA] hover:text-[#12101B] dark:hover:text-[#F6F4FA] hover:bg-[#EFEDF5] dark:hover:bg-[#1A1726] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2C8E]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="max-h-[80vh] overflow-y-auto">
                <div className="aspect-[16/9] w-full bg-[#EFEDF5] dark:bg-[#1A1726] border-b border-[#E3DFEC] dark:border-[#282438] overflow-hidden">
                  {!brokenImages[selectedProject.id] ? (
                    <img
                      src={selectedProject.imageUrl}
                      alt={selectedProject.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-sm text-[#534E63] dark:text-[#A6A0BA]">
                      {selectedProject.title}
                    </div>
                  )}
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <div>
                    <h3
                      id="case-study-title"
                      className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#12101B] dark:text-[#F6F4FA]"
                    >
                      {selectedProject.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#534E63] dark:text-[#A6A0BA]">
                      {selectedProject.summary}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-5 border-y border-[#E3DFEC] dark:border-[#282438]">
                    {selectedProject.metrics.map((metric) => (
                      <div
                        key={metric}
                        className="text-sm font-medium text-[#12101B] dark:text-[#F6F4FA] tabular-nums"
                      >
                        {metric}
                      </div>
                    ))}
                  </div>

                  <div>
                    <h4 className="font-hand text-xl font-semibold text-[#5B2C8E] dark:text-[#C09BFF] mb-2.5">
                      {copy.contributionsLabel}
                    </h4>
                    <ul className="space-y-2.5">
                      {selectedProject.details.map((detail, dIdx) => (
                        <li
                          key={dIdx}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#534E63] dark:text-[#D5CEE6]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-1.5 rounded-full bg-[#5B2C8E] dark:bg-[#C09BFF] shrink-0"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#E3DFEC] dark:border-[#282438] flex flex-wrap items-center gap-2 text-xs text-[#716B82] dark:text-[#A6A0BA]">
                    <span className="font-medium text-[#12101B] dark:text-[#F6F4FA]">
                      {copy.focusLabel}
                    </span>
                    {selectedProject.stack.map((tech, idx) => (
                      <span key={tech} className="inline-flex items-center gap-2">
                        <span>{tech}</span>
                        {idx < selectedProject.stack.length - 1 && (
                          <span aria-hidden="true">·</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
