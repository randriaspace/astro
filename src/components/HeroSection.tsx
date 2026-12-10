import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { ResumeData, UiCopy } from '../data/resumeData';

interface HeroSectionProps {
  data: ResumeData;
  copy: UiCopy;
}

export function HeroSection({ data, copy }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const originalImgRef = useRef<HTMLImageElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [artError, setArtError] = useState(false);
  const [orgError, setOrgError] = useState(false);
  const [orgLoaded, setOrgLoaded] = useState(false);
  const [delayElapsed, setDelayElapsed] = useState(false);
  const [revealCycle, setRevealCycle] = useState(0);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  useEffect(() => {
    if (originalImgRef.current?.complete && originalImgRef.current.naturalWidth > 0) {
      setOrgLoaded(true);
    }
  }, [data.heroImage]);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDelayElapsed(true);
      return;
    }
    setDelayElapsed(false);
    const timer = window.setTimeout(() => {
      setDelayElapsed(true);
    }, 900);
    return () => window.clearTimeout(timer);
  }, [revealCycle, shouldReduceMotion]);

  const shouldRevealOriginal = shouldReduceMotion || (orgLoaded && delayElapsed);
  const hasAnyImage = !artError || !orgError;

  const handleReplayReveal = () => {
    if (shouldReduceMotion || artError || orgError) return;
    setRevealCycle((prev) => prev + 1);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="pt-28 pb-16 md:pt-36 md:pb-24 border-b border-[#E3DFEC] dark:border-[#282438]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-[-0.03em] leading-[1.08] text-[#12101B] dark:text-[#F6F4FA] max-w-2xl"
                style={{ textWrap: 'balance' }}
              >
                {data.headline}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.11, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 font-hand text-xl sm:text-2xl font-semibold text-[#5B2C8E] dark:text-[#C09BFF]"
              >
                {data.role}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#534E63] dark:text-[#A6A0BA] max-w-xl"
              >
                {data.lead}
              </motion.p>
            </div>

            {/* Action Cluster */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 pt-8 border-t border-[#E3DFEC] dark:border-[#282438] flex flex-wrap items-center justify-between gap-4"
            >
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#narrative"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#5B2C8E] hover:bg-[#482173] dark:bg-[#7340B0] dark:hover:bg-[#834EC2] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#5B2C8E]"
                >
                  <span>{copy.hero.exploreCta}</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-[#534E63] dark:text-[#A6A0BA]">
                <a
                  href={data.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={data.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Visual Container — Unobstructed Orbital Iris Art-to-Original Reveal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div
              onClick={handleReplayReveal}
              className="group relative w-full h-[400px] sm:h-[480px] lg:h-full min-h-[440px] rounded-2xl overflow-hidden bg-[#EFEDF5] dark:bg-[#1A1726] border border-[#E3DFEC] dark:border-[#282438] cursor-pointer"
            >
              {hasAnyImage ? (
                <motion.div
                  style={{ y: imageY, scale: imageScale }}
                  className="relative w-full h-full will-change-transform"
                >
                  {/* Layer 1: Illustrated Portrait Base */}
                  {!artError && (
                    <motion.img
                      key={`art-${revealCycle}`}
                      src={data.heroArtImage}
                      alt={`${data.name} — Space Investigators Astronomy Exhibition Illustration`}
                      referrerPolicy="no-referrer"
                      onError={() => setArtError(true)}
                      initial={shouldReduceMotion ? false : { scale: 1.045, opacity: 1 }}
                      animate={{
                        scale: shouldRevealOriginal ? 1 : 1.015,
                        opacity: shouldRevealOriginal && !orgError ? 0.92 : 1,
                      }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 1.4,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="absolute inset-0 w-full h-full object-cover object-[center_24%] will-change-transform"
                    />
                  )}

                  {/* Layer 2: Original Photograph expanding outward via Orbital Iris */}
                  {!orgError && (
                    <motion.div
                      key={`reveal-${revealCycle}`}
                      initial={
                        shouldReduceMotion
                          ? false
                          : { clipPath: 'circle(0% at 64% 48%)' }
                      }
                      animate={{
                        clipPath: shouldRevealOriginal
                          ? 'circle(140% at 64% 48%)'
                          : 'circle(0% at 64% 48%)',
                      }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 1.65,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="absolute inset-0 w-full h-full will-change-[clip-path]"
                    >
                      <motion.img
                        ref={originalImgRef}
                        src={data.heroImage}
                        alt={`${data.name} — Space Investigators Astronomy Exhibition`}
                        referrerPolicy="no-referrer"
                        onLoad={() => setOrgLoaded(true)}
                        onError={() => setOrgError(true)}
                        initial={
                          shouldReduceMotion
                            ? false
                            : { scale: 1.06, filter: 'blur(4px) brightness(1.06)' }
                        }
                        animate={{
                          scale: shouldRevealOriginal ? 1 : 1.06,
                          filter: shouldRevealOriginal
                            ? 'blur(0px) brightness(1)'
                            : 'blur(4px) brightness(1.06)',
                        }}
                        transition={{
                          duration: shouldReduceMotion ? 0 : 1.75,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="w-full h-full object-cover object-[center_24%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.018] will-change-transform"
                      />
                    </motion.div>
                  )}

                  {/* Layer 3: Concentric Orbital Aperture Wavefront Rings */}
                  {!shouldReduceMotion && !artError && !orgError && (
                    <>
                      <motion.div
                        key={`ring-primary-${revealCycle}`}
                        aria-hidden="true"
                        initial={{ scale: 0.08, opacity: 0 }}
                        animate={
                          shouldRevealOriginal
                            ? {
                                scale: [0.08, 3.2],
                                opacity: [0, 0.9, 0.45, 0],
                              }
                            : { scale: 0.08, opacity: 0 }
                        }
                        transition={{
                          duration: 1.65,
                          ease: [0.22, 1, 0.36, 1],
                          times: [0, 0.12, 0.72, 1],
                        }}
                        style={{ left: '64%', top: '48%' }}
                        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-[56%] aspect-square rounded-full border-2 border-[#E5D4FF]/85 shadow-[0_0_28px_4px_rgba(192,155,255,0.5)] will-change-transform"
                      />

                      <motion.div
                        key={`ring-echo-${revealCycle}`}
                        aria-hidden="true"
                        initial={{ scale: 0.06, opacity: 0 }}
                        animate={
                          shouldRevealOriginal
                            ? {
                                scale: [0.06, 2.75],
                                opacity: [0, 0.55, 0.25, 0],
                              }
                            : { scale: 0.06, opacity: 0 }
                        }
                        transition={{
                          duration: 1.7,
                          delay: 0.14,
                          ease: [0.22, 1, 0.36, 1],
                          times: [0, 0.15, 0.75, 1],
                        }}
                        style={{ left: '64%', top: '48%' }}
                        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-[56%] aspect-square rounded-full border border-[#5B2C8E]/45 dark:border-[#C09BFF]/45 will-change-transform"
                      />

                      {/* Layer 4: Subtle Optical Glass Sheen Settling Pass */}
                      <motion.div
                        key={`sheen-${revealCycle}`}
                        aria-hidden="true"
                        initial={{ x: '-140%', opacity: 0 }}
                        animate={
                          shouldRevealOriginal
                            ? {
                                x: ['-140%', '220%'],
                                opacity: [0, 0.26, 0],
                              }
                            : { x: '-140%', opacity: 0 }
                        }
                        transition={{
                          duration: 1.1,
                          delay: 0.95,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent will-change-transform"
                      />
                    </>
                  )}
                </motion.div>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EFEDF5] to-[#E3DFEC] dark:from-[#1A1726] dark:to-[#282438]">
                  <span className="font-display text-3xl font-semibold text-[#12101B] dark:text-[#F6F4FA] tracking-tight">
                    {data.name}
                  </span>
                  <span className="mt-2 text-sm text-[#534E63] dark:text-[#A6A0BA]">
                    {data.role}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 pt-10 border-t border-[#E3DFEC] dark:border-[#282438] grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {data.metrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#12101B] dark:text-[#F6F4FA] tabular-nums">
                {metric.value}
              </div>
              <div className="text-sm font-medium text-[#12101B] dark:text-[#ECE8F5]">
                {metric.label}
              </div>
              <div className="text-xs text-[#716B82] dark:text-[#A6A0BA]">{metric.context}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
