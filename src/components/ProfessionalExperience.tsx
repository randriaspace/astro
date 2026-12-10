import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ProfessionalRole, UiCopy } from '../data/resumeData';
import { ThinRoundedBriefcase } from './ThinRoundedIcons';

interface ProfessionalExperienceProps {
  roleData: ProfessionalRole;
  copy: UiCopy['professionalSection'];
}

export function ProfessionalExperience({ roleData, copy }: ProfessionalExperienceProps) {
  return (
    <section
      id="professional-experience"
      className="py-20 md:py-28 border-b border-[#E3DFEC] dark:border-[#282438] bg-[#F7F6FA] dark:bg-[#0B0A10] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-2xl">
            <p className="font-hand text-xl sm:text-2xl font-semibold text-[#5B2C8E] dark:text-[#C09BFF] mb-2 inline-flex items-center gap-2">
              <ThinRoundedBriefcase className="w-5 h-5 shrink-0" />
              <span>{copy.kicker}</span>
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#12101B] dark:text-[#F6F4FA]"
              style={{ textWrap: 'balance' }}
            >
              {copy.heading}
            </h2>
          </div>
          <p className="font-hand text-lg sm:text-xl text-[#534E63] dark:text-[#A6A0BA] max-w-xs">
            {copy.subtitle}
          </p>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#FFFFFF] dark:bg-[#13111C] border border-[#E3DFEC] dark:border-[#282438] rounded-2xl p-6 sm:p-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#E3DFEC] dark:border-[#282438]">
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#716B82] dark:text-[#A6A0BA] mb-2">
                <span className="font-mono tabular-nums text-[#12101B] dark:text-[#F6F4FA] font-medium">
                  {roleData.period}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#5B2C8E] dark:text-[#C09BFF]">
                  {roleData.company}
                </span>
                <span aria-hidden="true">·</span>
                <span>{roleData.location}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#12101B] dark:text-[#F6F4FA]">
                {roleData.role}
              </h3>
            </div>

            <a
              href={roleData.portfolioUrl}
              target="_blank"
              rel="noreferrer"
              className="self-start lg:self-center inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#5B2C8E] hover:bg-[#482173] dark:bg-[#7340B0] dark:hover:bg-[#834EC2] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#5B2C8E]"
            >
              <span>{copy.portfolioCta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <ul className="mt-8 space-y-4">
            {roleData.achievements.map((bullet, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-[#12101B] dark:text-[#ECE8F5]"
              >
                <span
                  aria-hidden="true"
                  className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#5B2C8E] dark:bg-[#C09BFF] shrink-0"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 pt-6 border-t border-[#E3DFEC] dark:border-[#282438] flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-[#716B82] dark:text-[#A6A0BA]">
            <span className="font-medium text-[#534E63] dark:text-[#D5CEE6]">
              {copy.stackLabel}
            </span>
            {roleData.technologies.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-2.5">
                <span className="text-[#12101B] dark:text-[#F6F4FA] font-medium">{tech}</span>
                {idx < roleData.technologies.length - 1 && (
                  <span aria-hidden="true" className="text-[#CFC8DF] dark:text-[#3E3854]">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </motion.article>
      </div>
    </section>
  );
}
