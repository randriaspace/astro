import { useState, useEffect, useRef, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  useMotionValue,
} from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles, X } from 'lucide-react';
import { ProjectItem, UiCopy } from '../data/resumeData';
import { ThinRoundedTelescope } from './ThinRoundedIcons';

interface SelectedWorksProps {
  projects: ProjectItem[];
  copy: UiCopy['worksSection'];
}

export function SelectedWorks({ projects, copy }: SelectedWorksProps) {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const totalSlides = projects.length;

  // Track natural scroll progress across the 300vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.001,
  });

  // Calculate the continuous active fractional slide index (0 to totalSlides - 1)
  const [currentSlideFraction, setCurrentSlideFraction] = useState(0);

  useEffect(() => {
    return smoothProgress.on('change', (val) => {
      const fraction = Math.max(0, Math.min(totalSlides - 1, val * (totalSlides - 1)));
      setCurrentSlideFraction(fraction);
      const rounded = Math.round(fraction);
      setActiveIndex(rounded);
    });
  }, [smoothProgress, totalSlides]);

  // Interactive 3D Cursor Tilt on active card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springTiltX = useSpring(mouseY, { stiffness: 160, damping: 20 });
  const springTiltY = useSpring(mouseX, { stiffness: 160, damping: 20 });

  const cardRotateX = useTransform(springTiltX, [-0.5, 0.5], [6, -6]);
  const cardRotateY = useTransform(springTiltY, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Smooth-scroll navigation when clicking slide buttons or arrows
  const scrollToSlide = useCallback(
    (targetIdx: number) => {
      if (!containerRef.current || totalSlides <= 1) return;
      const targetClamped = Math.max(0, Math.min(totalSlides - 1, targetIdx));
      const containerRect = containerRef.current.getBoundingClientRect();
      const currentScrollY = window.scrollY;
      const containerTop = currentScrollY + containerRect.top;
      const scrollableDistance = containerRect.height - window.innerHeight;

      if (scrollableDistance <= 0) {
        setActiveIndex(targetClamped);
        return;
      }

      const targetScrollY =
        containerTop + (targetClamped / (totalSlides - 1)) * scrollableDistance;

      window.scrollTo({
        top: targetScrollY,
        behavior: 'smooth',
      });
    },
    [totalSlides]
  );

  const handleNext = useCallback(() => {
    scrollToSlide(activeIndex + 1);
  }, [activeIndex, scrollToSlide]);

  const handlePrev = useCallback(() => {
    scrollToSlide(activeIndex - 1);
  }, [activeIndex, scrollToSlide]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedProject) {
        setSelectedProject(null);
        return;
      }

      if (selectedProject || totalSlides <= 1) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        if (activeIndex < totalSlides - 1) {
          e.preventDefault();
          handleNext();
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        if (activeIndex > 0) {
          e.preventDefault();
          handlePrev();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, totalSlides, activeIndex, handleNext, handlePrev]);

  if (projects.length === 0) return null;

  return (
    <section
      id="works"
      ref={containerRef}
      className="relative min-h-[100vh] lg:min-h-[280vh] border-b border-[#E3DFEC] dark:border-[#282438] bg-[#F7F6FA] dark:bg-[#0B0A10] scroll-mt-16"
    >
      {/* Sticky Viewport Stage for 3D Scrolling Slide Experience */}
      <div className="lg:sticky lg:top-20 h-auto lg:h-[calc(100vh-5rem)] max-h-[920px] flex flex-col justify-between py-12 md:py-16 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 w-full">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 lg:mb-10">
            <div className="max-w-xl">
              <p className="font-hand text-xl sm:text-2xl font-semibold text-[#5B2C8E] dark:text-[#C09BFF] mb-1.5 inline-flex items-center gap-2">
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

            {/* Interactive 3D Spatial Badge */}
            <div className="hidden lg:flex items-center gap-3 text-xs font-mono text-[#534E63] dark:text-[#A6A0BA]">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFEDF5] dark:bg-[#1A1726] border border-[#E3DFEC] dark:border-[#282438]">
                <Sparkles className="w-3.5 h-3.5 text-[#5B2C8E] dark:text-[#C09BFF]" />
                <span>Scroll to glide 3D space</span>
              </span>
            </div>
          </div>

          {/* 3D Perspective Stage Container */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: 1200 }}
            className="relative w-full min-h-[500px] lg:min-h-[520px] flex items-center justify-center"
          >
            {/* Ambient Cosmic Violet Back-Glow */}
            <div
              className="absolute -inset-4 bg-gradient-to-r from-[#5B2C8E]/15 via-[#C09BFF]/10 to-[#5B2C8E]/15 dark:from-[#9D6BFF]/15 dark:via-[#5B2C8E]/10 dark:to-[#9D6BFF]/15 rounded-3xl blur-2xl opacity-60 pointer-events-none transition-opacity duration-300"
              aria-hidden="true"
            />

            {/* 3D Slide Deck */}
            <div className="relative w-full h-full [transform-style:preserve-3d]">
              {projects.map((project, idx) => {
                const delta = idx - currentSlideFraction;
                const isCurrent = Math.abs(delta) < 0.55;

                // 3D Transforms based on scroll distance from card
                let translateX = delta * 72; // percentages
                let translateZ = -Math.abs(delta) * 140; // depth recessed back
                let rotateY = shouldReduceMotion ? 0 : delta * -16; // orbital angle
                let scale = Math.max(0.86, 1 - Math.abs(delta) * 0.12);
                let opacity = Math.max(0, 1 - Math.abs(delta) * 1.05);

                if (shouldReduceMotion) {
                  translateX = delta * 100;
                  translateZ = 0;
                  rotateY = 0;
                  scale = 1;
                  opacity = isCurrent ? 1 : 0;
                }

                const zIndex = isCurrent ? 30 : Math.round(20 - Math.abs(delta) * 10);

                return (
                  <motion.div
                    key={project.id}
                    style={{
                      transformStyle: 'preserve-3d',
                      zIndex,
                    }}
                    animate={{
                      x: `${translateX}%`,
                      z: translateZ,
                      rotateY: rotateY,
                      scale: scale,
                      opacity: opacity,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 110,
                      damping: 24,
                      restDelta: 0.001,
                    }}
                    className={`absolute inset-0 w-full h-full rounded-2xl overflow-hidden transition-shadow duration-300 ${
                      isCurrent
                        ? 'pointer-events-auto shadow-2xl dark:shadow-[#5B2C8E]/10'
                        : 'pointer-events-none select-none'
                    }`}
                  >
                    {/* Interactive Tilt Container on Active Card */}
                    <motion.div
                      style={{
                        rotateX: isCurrent && !shouldReduceMotion ? cardRotateX : 0,
                        rotateY: isCurrent && !shouldReduceMotion ? cardRotateY : 0,
                        transformStyle: 'preserve-3d',
                      }}
                      className="w-full h-full bg-[#FFFFFF] dark:bg-[#13111C] border border-[#E3DFEC] dark:border-[#282438] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
                    >
                      {/* Left Visual Stage with Parallax Depth Scrim */}
                      <div className="lg:col-span-6 relative overflow-hidden bg-[#EFEDF5] dark:bg-[#1A1726] border-b lg:border-b-0 lg:border-r border-[#E3DFEC] dark:border-[#282438] min-h-[260px] sm:min-h-[320px] lg:min-h-full [transform-style:preserve-3d]">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="group relative w-full h-full block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#5B2C8E]"
                        >
                          {!brokenImages[project.id] ? (
                            <img
                              src={project.imageUrl}
                              alt={project.imageAlt}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setBrokenImages((prev) => ({
                                  ...prev,
                                  [project.id]: true,
                                }))
                              }
                              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#EFEDF5] to-[#E3DFEC] dark:from-[#1A1726] dark:to-[#282438] text-center">
                              <span className="font-display text-xl font-semibold text-[#12101B] dark:text-[#F6F4FA]">
                                {project.title}
                              </span>
                              <span className="mt-2 text-xs text-[#534E63] dark:text-[#A6A0BA]">
                                {copy.categoryLabels[project.category]}
                              </span>
                            </div>
                          )}

                          {/* Atmospheric Depth Scrim */}
                          <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#0B0A10]/90 via-[#0B0A10]/45 to-transparent flex items-end justify-between gap-4">
                            <span className="text-xs font-mono tabular-nums text-white/95 px-2.5 py-1 rounded bg-[#0B0A10]/60 backdrop-blur-xs border border-white/10">
                              {project.year}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white px-3 py-1.5 rounded-lg bg-[#5B2C8E]/80 dark:bg-[#7340B0]/80 backdrop-blur-xs group-hover:bg-[#5B2C8E] transition-colors">
                              <span>{copy.inspect}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                          </div>
                        </button>
                      </div>

                      {/* Right Editorial Dossier Panel */}
                      <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between overflow-hidden">
                        <div>
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#716B82] dark:text-[#A6A0BA] mb-3">
                            <span className="font-semibold text-[#5B2C8E] dark:text-[#C09BFF]">
                              {copy.categoryLabels[project.category]}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="truncate max-w-[200px]">{project.client}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">{project.year}</span>
                          </div>

                          <h3
                            className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#12101B] dark:text-[#F6F4FA] leading-tight"
                            style={{ textWrap: 'balance' }}
                          >
                            {project.title}
                          </h3>

                          <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#534E63] dark:text-[#A6A0BA]">
                            {project.summary}
                          </p>

                          {project.details.length > 0 && (
                            <ul className="mt-4 space-y-2">
                              {project.details.slice(0, 2).map((detail, dIdx) => (
                                <li
                                  key={dIdx}
                                  className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#534E63] dark:text-[#D5CEE6]"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#5B2C8E] dark:bg-[#C09BFF] shrink-0"
                                  />
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                        {/* Bottom Specifications & Actions */}
                        <div className="space-y-4 pt-4 border-t border-[#E3DFEC] dark:border-[#282438] mt-4">
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono tabular-nums text-[#12101B] dark:text-[#ECE8F5]">
                            {project.metrics.map((metric) => (
                              <div
                                key={metric}
                                className="px-2.5 py-1 rounded bg-[#EFEDF5] dark:bg-[#1A1726] border border-[#E3DFEC] dark:border-[#282438] truncate text-center sm:text-left"
                              >
                                {metric}
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-4">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#716B82] dark:text-[#A6A0BA]">
                              <span className="font-medium text-[#534E63] dark:text-[#D5CEE6]">
                                {copy.focusLabel}
                              </span>
                              {project.stack.slice(0, 3).map((tech, tIdx, arr) => (
                                <span key={tech} className="inline-flex items-center gap-1.5">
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
                              onClick={() => setSelectedProject(project)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#5B2C8E] hover:bg-[#482173] dark:bg-[#7340B0] dark:hover:bg-[#834EC2] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#5B2C8E]"
                            >
                              <span>{copy.inspect}</span>
                              <ArrowUpRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Interactive Slide Navigation Dock & Orbital Progress Bar */}
          <div className="mt-6 pt-4 border-t border-[#E3DFEC] dark:border-[#282438] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Clickable Slide Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
              {projects.map((proj, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 border ${
                      isSelected
                        ? 'bg-[#5B2C8E] text-white border-[#5B2C8E] dark:bg-[#7340B0] dark:border-[#7340B0] shadow-sm'
                        : 'bg-[#FFFFFF] dark:bg-[#13111C] text-[#534E63] dark:text-[#A6A0BA] border-[#E3DFEC] dark:border-[#282438] hover:border-[#5B2C8E]/40 dark:hover:border-[#C09BFF]/40'
                    }`}
                  >
                    <span>{proj.title.split(' — ')[0]}</span>
                  </button>
                );
              })}
            </div>

            {/* Progress Gauge + Navigation Controls */}
            <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
              <span className="text-xs font-mono tabular-nums text-[#534E63] dark:text-[#A6A0BA]">
                {activeIndex + 1} / {totalSlides}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={activeIndex <= 0}
                  aria-label={copy.prevSlide}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E3DFEC] dark:border-[#282438] bg-[#FFFFFF] dark:bg-[#13111C] text-[#12101B] dark:text-[#F6F4FA] hover:border-[#5B2C8E]/50 hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] disabled:opacity-30 disabled:pointer-events-none transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2C8E]"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={activeIndex >= totalSlides - 1}
                  aria-label={copy.nextSlide}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E3DFEC] dark:border-[#282438] bg-[#FFFFFF] dark:bg-[#13111C] text-[#12101B] dark:text-[#F6F4FA] hover:border-[#5B2C8E]/50 hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] disabled:opacity-30 disabled:pointer-events-none transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2C8E]"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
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
            className="fixed inset-0 z-50 bg-[#0B0A10]/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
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
              className="w-full max-w-3xl bg-[#FFFFFF] dark:bg-[#13111C] border border-[#E3DFEC] dark:border-[#282438] rounded-2xl overflow-hidden shadow-2xl my-auto"
            >
              <div className="px-6 py-4 border-b border-[#E3DFEC] dark:border-[#282438] flex items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#716B82] dark:text-[#A6A0BA]">
                  <span className="font-semibold text-[#5B2C8E] dark:text-[#C09BFF]">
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
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#534E63] dark:text-[#A6A0BA] hover:text-[#12101B] dark:hover:text-[#F6F4FA] hover:bg-[#EFEDF5] dark:hover:bg-[#1A1726] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2C8E]"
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

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-4 border-y border-[#E3DFEC] dark:border-[#282438]">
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
