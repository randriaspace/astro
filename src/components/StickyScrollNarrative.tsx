import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { NarrativeChapter, UiCopy } from '../data/resumeData';
import {
  ThinRoundedAward,
  ThinRoundedBookOpen,
  ThinRoundedGraduationCap,
} from './ThinRoundedIcons';

interface StickyScrollNarrativeProps {
  chapters: NarrativeChapter[];
  copy: UiCopy['educationSection'];
}

interface ChapterBlockProps {
  chapter: NarrativeChapter;
  isActive: boolean;
  onSelect: (id: string) => void;
}

function getChapterIcon(id: string) {
  if (id === 'edu-bsc') return ThinRoundedBookOpen;
  if (id === 'edu-bac') return ThinRoundedAward;
  return ThinRoundedGraduationCap;
}

function ChapterBlock({ chapter, isActive, onSelect }: ChapterBlockProps) {
  const ChapterIcon = getChapterIcon(chapter.id);

  return (
    <motion.article
      id={chapter.id}
      animate={{ opacity: isActive ? 1 : 0.42 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onSelect(chapter.id)}
      className="py-12 md:py-16 first:pt-2 border-b border-[#E3DFEC] dark:border-[#282438] last:border-b-0 scroll-mt-32 cursor-pointer transition-colors"
    >
      <div className="flex items-center gap-2.5 text-xs font-mono tabular-nums text-[#716B82] dark:text-[#A6A0BA] mb-3">
        <span
          className={
            isActive
              ? 'text-[#5B2C8E] dark:text-[#C09BFF] font-medium'
              : 'text-[#716B82] dark:text-[#A6A0BA]'
          }
        >
          {chapter.period}
        </span>
      </div>

      <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#12101B] dark:text-[#F6F4FA]">
        {chapter.title}
      </h3>
      <p className="mt-1.5 font-hand text-xl sm:text-2xl font-semibold text-[#5B2C8E] dark:text-[#C09BFF] inline-flex items-center gap-2">
        <ChapterIcon className="w-5 h-5 shrink-0" />
        <span>{chapter.subtitle}</span>
      </p>

      <p className="mt-4 text-base leading-relaxed text-[#534E63] dark:text-[#A6A0BA] max-w-xl">
        {chapter.description}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-[#716B82] dark:text-[#A6A0BA]">
        {chapter.focusAreas.map((area, idx) => (
          <span key={area} className="inline-flex items-center gap-2.5">
            <span className="text-[#12101B] dark:text-[#ECE8F5] font-medium">{area}</span>
            {idx < chapter.focusAreas.length - 1 && (
              <span aria-hidden="true" className="text-[#CFC8DF] dark:text-[#3E3854]">
                /
              </span>
            )}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export function StickyScrollNarrative({ chapters, copy }: StickyScrollNarrativeProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyCardRef = useRef<HTMLDivElement>(null);
  const manualLockUntilRef = useRef<number>(0);
  const [activeId, setActiveId] = useState<string>(chapters[0]?.id ?? '');

  useEffect(() => {
    if (!chapters.some((c) => c.id === activeId) && chapters[0]) {
      setActiveId(chapters[0].id);
    }
  }, [chapters, activeId]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start center', 'end center'],
  });
  const sectionProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  // Synchronize left sticky dossier with the right-column chapter aligned beside it
  useEffect(() => {
    if (chapters.length === 0) return;
    let rafId = 0;

    const syncFromScroll = () => {
      rafId = 0;
      if (Date.now() < manualLockUntilRef.current) return;

      const cardRect = stickyCardRef.current?.getBoundingClientRect();
      // Focal line sits near the upper-middle of the sticky card so the card and
      // the adjacent right-column block match 1:1 throughout scroll.
      const focalY = cardRect
        ? cardRect.top + Math.min(cardRect.height * 0.4, 150)
        : Math.min(window.innerHeight * 0.3, 240);

      let matchedId = chapters[0].id;
      let bestDistance = Infinity;

      for (const chapter of chapters) {
        const el = document.getElementById(chapter.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();

        if (rect.top <= focalY && rect.bottom >= focalY) {
          matchedId = chapter.id;
          bestDistance = 0;
          break;
        }

        const centerY = rect.top + rect.height / 2;
        const distance = Math.abs(centerY - focalY);
        if (distance < bestDistance) {
          bestDistance = distance;
          matchedId = chapter.id;
        }
      }

      setActiveId((prev) => (prev === matchedId ? prev : matchedId));
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncFromScroll);
      }
    };

    syncFromScroll();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [chapters]);

  const activeIndex = Math.max(
    0,
    chapters.findIndex((c) => c.id === activeId)
  );
  const activeChapter = chapters[activeIndex] ?? chapters[0];

  const handleJump = useCallback((id: string) => {
    manualLockUntilRef.current = Date.now() + 700;
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  if (!activeChapter) return null;

  return (
    <section
      id="narrative"
      ref={sectionRef}
      className="py-20 md:py-28 border-b border-[#E3DFEC] dark:border-[#282438] bg-[#F7F6FA] dark:bg-[#0B0A10] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-12 md:mb-16 max-w-2xl">
          <p className="font-hand text-xl sm:text-2xl font-semibold text-[#5B2C8E] dark:text-[#C09BFF] mb-2 inline-flex items-center gap-2">
            <ThinRoundedGraduationCap className="w-5 h-5 shrink-0" />
            <span>{copy.kicker}</span>
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#12101B] dark:text-[#F6F4FA]"
            style={{ textWrap: 'balance' }}
          >
            {copy.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Interactive Architectural Viewport */}
          <div ref={stickyCardRef} className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="bg-[#FFFFFF] dark:bg-[#13111C] border border-[#E3DFEC] dark:border-[#282438] rounded-2xl overflow-hidden">
              <div className="h-[2px] w-full bg-[#EFEDF5] dark:bg-[#1A1726]">
                <motion.div
                  style={{ scaleX: sectionProgress, transformOrigin: '0% 50%' }}
                  className="h-full bg-[#5B2C8E] dark:bg-[#9D6BFF]"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#E3DFEC] dark:border-[#282438]">
                  <span className="font-hand text-lg font-semibold text-[#534E63] dark:text-[#A6A0BA]">
                    {copy.credentialLabel}
                  </span>
                  <div className="flex items-center gap-1.5" role="tablist" aria-label="Academic credentials">
                    {chapters.map((c) => {
                      const selected = c.id === activeChapter.id;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => handleJump(c.id)}
                          className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2C8E] ${
                            selected
                              ? 'bg-[#5B2C8E] dark:bg-[#7340B0] text-white'
                              : 'text-[#534E63] dark:text-[#A6A0BA] hover:bg-[#EFEDF5] dark:hover:bg-[#1A1726] hover:text-[#12101B] dark:hover:text-[#F6F4FA]'
                          }`}
                        >
                          {c.highlightMetric}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="py-8 min-h-[260px] flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeChapter.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="text-xs font-mono tabular-nums text-[#716B82] dark:text-[#A6A0BA]">
                        {activeChapter.period}
                      </div>

                      <div className="mt-5 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#12101B] dark:text-[#F6F4FA] tabular-nums">
                        {activeChapter.highlightMetric}
                      </div>
                      <p className="mt-2.5 text-sm text-[#534E63] dark:text-[#A6A0BA] leading-relaxed">
                        {activeChapter.highlightLabel}
                      </p>

                      <div className="mt-6 pt-5 border-t border-[#E3DFEC] dark:border-[#282438] flex items-center justify-between gap-4">
                        <span className="text-xs font-medium text-[#12101B] dark:text-[#ECE8F5] truncate">
                          {activeChapter.subtitle}
                        </span>
                        <a
                          href="#experience"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#5B2C8E] dark:text-[#C09BFF] hover:text-[#482173] dark:hover:text-[#D5BCFF] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>{copy.researchLink}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          {/* Scrolling Credentials */}
          <div className="lg:col-span-7">
            {chapters.map((chapter) => (
              <ChapterBlock
                key={chapter.id}
                chapter={chapter}
                isActive={chapter.id === activeChapter.id}
                onSelect={handleJump}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
