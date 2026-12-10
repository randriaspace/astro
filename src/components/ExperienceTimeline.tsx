import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { ExperienceItem, ExperienceTrack, UiCopy } from '../data/resumeData';
import { ThinRoundedPlanetOrbit } from './ThinRoundedIcons';

interface ExperienceTimelineProps {
  experience: ExperienceItem[];
  copy: UiCopy['timelineSection'];
}

const TRACK_FILTERS: readonly ('All' | ExperienceTrack)[] = [
  'All',
  'Research & Projects',
  'Space Leadership',
  'Training & Conferences',
];

export function ExperienceTimeline({ experience, copy }: ExperienceTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTrack, setActiveTrack] = useState<'All' | ExperienceTrack>('All');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    experience.forEach((item) => {
      initial[item.id] = true;
    });
    return initial;
  });

  const filteredExperience =
    activeTrack === 'All'
      ? experience
      : experience.filter((item) => item.track === activeTrack);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="experience"
      className="py-20 md:py-28 border-b border-[#E3DFEC] dark:border-[#282438] bg-[#FFFFFF] dark:bg-[#13111C] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <p className="font-hand text-xl sm:text-2xl font-semibold text-[#5B2C8E] dark:text-[#C09BFF] mb-2 inline-flex items-center gap-2">
              <ThinRoundedPlanetOrbit className="w-5 h-5 shrink-0" />
              <span>{copy.kicker}</span>
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#12101B] dark:text-[#F6F4FA]"
              style={{ textWrap: 'balance' }}
            >
              {copy.heading}
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFEDF5] dark:bg-[#1A1726] border border-[#E3DFEC] dark:border-[#282438] rounded-xl self-start lg:self-auto"
            role="tablist"
            aria-label="Filter timeline by track"
          >
            {TRACK_FILTERS.map((track) => {
              const isActive = activeTrack === track;
              return (
                <button
                  key={track}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTrack(track)}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2C8E] ${
                    isActive
                      ? 'text-[#12101B] dark:text-[#F6F4FA]'
                      : 'text-[#534E63] dark:text-[#A6A0BA] hover:text-[#12101B] dark:hover:text-[#F6F4FA]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="timeline-active-track"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#FFFFFF] dark:bg-[#262136] border border-[#E3DFEC] dark:border-[#3E3854] rounded-lg shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{copy.trackLabels[track]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div ref={containerRef} className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-[1px] bg-[#E3DFEC] dark:bg-[#282438]"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: '50% 0%' }}
            className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-[3px] bg-[#5B2C8E] dark:bg-[#9D6BFF] rounded-full"
          />

          <div className="space-y-8">
            <AnimatePresence mode="popLayout">
              {filteredExperience.map((item) => {
                const isExpanded = expandedIds[item.id] ?? true;
                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="relative bg-[#F7F6FA] dark:bg-[#1A1726] border border-[#E3DFEC] dark:border-[#282438] rounded-2xl p-6 sm:p-8 transition-colors duration-150 hover:border-[#CFC8DF] dark:hover:border-[#3E3854]"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[21px] sm:-left-[33px] top-9 w-2.5 h-2.5 rounded-full border-2 transition-colors duration-200 ${
                        isExpanded
                          ? 'bg-[#5B2C8E] dark:bg-[#9D6BFF] border-[#FFFFFF] dark:border-[#13111C] ring-2 ring-[#5B2C8E]/25 dark:ring-[#9D6BFF]/25'
                          : 'bg-[#FFFFFF] dark:bg-[#1A1726] border-[#A6A0BA] dark:border-[#534E63]'
                      }`}
                    />

                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#716B82] dark:text-[#A6A0BA] mb-2">
                          <span className="font-mono tabular-nums text-[#12101B] dark:text-[#F6F4FA] font-medium">
                            {item.period}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#5B2C8E] dark:text-[#C09BFF] font-medium">
                            {copy.trackLabels[item.track]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{item.company}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.location}</span>
                        </div>

                        <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#12101B] dark:text-[#F6F4FA]">
                          {item.role}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isExpanded}
                        className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#534E63] dark:text-[#A6A0BA] hover:text-[#12101B] dark:hover:text-[#F6F4FA] bg-[#FFFFFF] dark:bg-[#13111C] border border-[#E3DFEC] dark:border-[#282438] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2C8E]"
                      >
                        <span>{isExpanded ? copy.hideDetails : copy.showDetails}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    {item.summary && (
                      <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#534E63] dark:text-[#A6A0BA] max-w-3xl">
                        {item.summary}
                      </p>
                    )}

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className="mt-6 pt-6 border-t border-[#E3DFEC] dark:border-[#282438] space-y-5"
                        >
                          {item.achievements.length > 0 && (
                            <ul className="space-y-3">
                              {item.achievements.map((bullet, bIdx) => (
                                <li
                                  key={bIdx}
                                  className="flex items-start gap-3 text-sm leading-relaxed text-[#12101B] dark:text-[#ECE8F5]"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#5B2C8E] dark:bg-[#C09BFF] shrink-0"
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                            {item.technologies.length > 0 && (
                              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#716B82] dark:text-[#A6A0BA]">
                                <span className="font-medium text-[#534E63] dark:text-[#D5CEE6]">
                                  {copy.focusLabel}
                                </span>
                                {item.technologies.map((tech, tIdx) => (
                                  <span key={tech} className="inline-flex items-center gap-2.5">
                                    <span className="text-[#12101B] dark:text-[#F6F4FA]">
                                      {tech}
                                    </span>
                                    {tIdx < item.technologies.length - 1 && (
                                      <span aria-hidden="true" className="text-[#CFC8DF] dark:text-[#3E3854]">
                                        ·
                                      </span>
                                    )}
                                  </span>
                                ))}
                              </div>
                            )}

                            {item.linkUrl && (
                              <a
                                href={item.linkUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-medium text-[#5B2C8E] dark:text-[#C09BFF] hover:text-[#482173] dark:hover:text-[#D5BCFF] transition-colors whitespace-nowrap shrink-0"
                              >
                                <span>{copy.conferenceRef}</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
