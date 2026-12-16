import { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  useMotionValue,
  MotionValue,
} from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectItem, UiCopy } from '../data/resumeData';
import { ThinRoundedTelescope } from './ThinRoundedIcons';

interface SelectedWorksProps {
  projects: ProjectItem[];
  copy: UiCopy['worksSection'];
}

interface SlideCardProps {
  project: ProjectItem;
  index: number;
  totalSlides: number;
  smoothScroll: MotionValue<number>;
  shouldReduceMotion: boolean | null;
  cardRotateX: MotionValue<number>;
  cardRotateY: MotionValue<number>;
  onSelect: (p: ProjectItem) => void;
  copy: UiCopy['worksSection'];
}

function SlideCard({
  project,
  index,
  totalSlides,
  smoothScroll,
  shouldReduceMotion,
  cardRotateX,
  cardRotateY,
  onSelect,
  copy,
}: SlideCardProps) {
  const [brokenImage, setBrokenImage] = useState(false);

  // delta = 0 when centered, > 0 when past (to left), < 0 when upcoming (to right)
  const delta = useTransform(smoothScroll, (v) => v * (totalSlides - 1) - index);

  // Direct GPU-accelerated motion transforms (Zero React re-renders on scroll)
  const x = useTransform(delta, (d) => `${d * -68}%`);
  const z = useTransform(delta, (d) => -Math.abs(d) * 160);
  const rotateY = useTransform(delta, (d) => (shouldReduceMotion ? 0 : d * 15));
  const scale = useTransform(delta, (d) => Math.max(0.84, 1 - Math.abs(d) * 0.12));
  const opacity = useTransform(delta, (d) => Math.max(0, 1 - Math.abs(d) * 0.75));
  const zIndex = useTransform(delta, (d) => Math.round(30 - Math.abs(d) * 10));
  const pointerEvents = useTransform(delta, (d) => (Math.abs(d) < 0.55 ? 'auto' : 'none'));

  // Dampen mouse tilt when card is not centered
  const tiltMultiplier = useTransform(delta, (d) => Math.max(0, 1 - Math.abs(d) * 2));
  const cardTiltX = useTransform([cardRotateX, tiltMultiplier], ([rx, tm]) =>
    shouldReduceMotion ? 0 : (rx as number) * (tm as number)
  );
  const cardTiltY = useTransform([cardRotateY, tiltMultiplier], ([ry, tm]) =>
    shouldReduceMotion ? 0 : (ry as number) * (tm as number)
  );

  return (
    <motion.div
      style={{
        x,
        z,
        rotateY,
        scale,
        opacity,
        zIndex,
        pointerEvents,
        transformStyle: 'preserve-3d',
      }}
      className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden shadow-2xl dark:shadow-[#5B2C8E]/15 will-change-transform select-none"
    >
      {/* Interactive Tilt Container on Active Card */}
      <motion.div
        style={{
          rotateX: cardTiltX,
          rotateY: cardTiltY,
          transformStyle: 'preserve-3d',
        }}
        className="w-full h-full bg-[#FFFFFF] dark:bg-[#13111C] border border-[#E3DFEC] dark:border-[#282438] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
      >
        {/* Left Visual Stage — Clean, unobstructed high-fidelity visual without overlays */}
        <div className="lg:col-span-5 xl:col-span-6 relative overflow-hidden bg-[#EFEDF5] dark:bg-[#1A1726] border-b lg:border-b-0 lg:border-r border-[#E3DFEC] dark:border-[#282438] h-[210px] sm:h-[240px] lg:h-full">
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`${project.title} - ${copy.inspect}`}
            className="group relative w-full h-full block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#5B2C8E]"
          >
            {!brokenImage ? (
              <img
                src={project.imageUrl}
                alt={project.imageAlt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setBrokenImage(true)}
                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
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
          </button>
        </div>

        {/* Right Editorial Dossier Panel */}
        <div className="lg:col-span-7 xl:col-span-6 p-5 sm:p-6 lg:p-7 xl:p-8 flex flex-col justify-between overflow-y-auto lg:overflow-visible">
          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#716B82] dark:text-[#A6A0BA] mb-2 sm:mb-2.5">
              <span className="font-semibold text-[#5B2C8E] dark:text-[#C09BFF]">
                {copy.categoryLabels[project.category]}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate max-w-[200px]">{project.client}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
            </div>

            <h3
              className="font-display text-xl sm:text-2xl lg:text-[1.65rem] font-semibold tracking-tight text-[#12101B] dark:text-[#F6F4FA] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {project.title}
            </h3>

            <p className="mt-2.5 text-xs sm:text-sm lg:text-[14px] leading-relaxed text-[#534E63] dark:text-[#A6A0BA] line-clamp-3 lg:line-clamp-none">
              {project.summary}
            </p>

            {project.details.length > 0 && (
              <ul className="mt-3 sm:mt-3.5 space-y-1.5 sm:space-y-2">
                {project.details.slice(0, 2).map((detail, dIdx) => (
                  <li
                    key={dIdx}
                    className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-[#534E63] dark:text-[#D5CEE6]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#5B2C8E] dark:bg-[#C09BFF] shrink-0"
                    />
                    <span className="line-clamp-2">{detail}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Bottom Specifications & Actions */}
          <div className="space-y-3 pt-3 border-t border-[#E3DFEC] dark:border-[#282438] mt-3 sm:mt-4">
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

            <div className="flex flex-wrap items-center justify-between gap-3">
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
                onClick={() => onSelect(project)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-white bg-[#5B2C8E] hover:bg-[#482173] dark:bg-[#7340B0] dark:hover:bg-[#834EC2] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#5B2C8E]"
              >
                <span>{copy.inspect}</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function SelectedWorks({ projects, copy }: SelectedWorksProps) {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const totalSlides = projects.length;

  // Track natural scroll progress across the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Inertial spring for velvety-smooth scroll response without jitter
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.0005,
  });

  // Interactive 3D Cursor Tilt on active card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springTiltX = useSpring(mouseY, { stiffness: 150, damping: 22 });
  const springTiltY = useSpring(mouseX, { stiffness: 150, damping: 22 });

  const cardRotateX = useTransform(springTiltX, [-0.5, 0.5], [4.5, -4.5]);
  const cardRotateY = useTransform(springTiltY, [-0.5, 0.5], [-4.5, 4.5]);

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

  // Keyboard navigation support for modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedProject) {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  if (projects.length === 0) return null;

  return (
    <section
      id="works"
      ref={containerRef}
      className="relative min-h-[220vh] lg:min-h-[250vh] border-b border-[#E3DFEC] dark:border-[#282438] bg-[#F7F6FA] dark:bg-[#0B0A10] scroll-mt-16"
    >
      {/* Viewport Stage: Pinned on Desktop and Large Screens */}
      <div className="sticky top-16 min-h-screen lg:min-h-[calc(100vh-4rem)] lg:h-[calc(100vh-4rem)] flex flex-col justify-center py-8 lg:py-6 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 w-full flex flex-col justify-between h-full">
          {/* Clean Section Header (No status badges or extra instruction text) */}
          <div className="mb-4 lg:mb-6">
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

          {/* 3D Perspective Stage Container */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: 1200 }}
            className="relative w-full h-[600px] sm:h-[560px] lg:h-[480px] xl:h-[510px] my-auto flex items-center justify-center"
          >
            {/* Ambient Cosmic Violet Back-Glow */}
            <div
              className="absolute -inset-4 bg-gradient-to-r from-[#5B2C8E]/15 via-[#C09BFF]/10 to-[#5B2C8E]/15 dark:from-[#9D6BFF]/15 dark:via-[#5B2C8E]/10 dark:to-[#9D6BFF]/15 rounded-3xl blur-2xl opacity-60 pointer-events-none transition-opacity duration-300"
              aria-hidden="true"
            />

            {/* 3D Slide Deck */}
            <div className="relative w-full h-full [transform-style:preserve-3d]">
              {projects.map((project, idx) => (
                <SlideCard
                  key={project.id}
                  project={project}
                  index={idx}
                  totalSlides={totalSlides}
                  smoothScroll={smoothScroll}
                  shouldReduceMotion={shouldReduceMotion}
                  cardRotateX={cardRotateX}
                  cardRotateY={cardRotateY}
                  onSelect={setSelectedProject}
                  copy={copy}
                />
              ))}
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
                  <img
                    src={selectedProject.imageUrl}
                    alt={selectedProject.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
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
