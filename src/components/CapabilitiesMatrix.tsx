import { useState } from 'react';
import { motion } from 'motion/react';
import { LanguageItem, SkillGroup, UiCopy } from '../data/resumeData';
import {
  ThinRoundedCpu,
  ThinRoundedSparkles,
  ThinRoundedTelescope,
  ThinRoundedUsers,
} from './ThinRoundedIcons';

interface CapabilitiesMatrixProps {
  skills: SkillGroup[];
  languages: LanguageItem[];
  copy: UiCopy['skillsSection'];
}

function getSkillGroupIcon(id: string) {
  if (id === 'skill-astro-tools') return ThinRoundedTelescope;
  if (id === 'skill-personality') return ThinRoundedSparkles;
  return ThinRoundedCpu;
}

export function CapabilitiesMatrix({ skills, languages, copy }: CapabilitiesMatrixProps) {
  const [focusedSkill, setFocusedSkill] = useState<string | null>(null);

  return (
    <section
      id="capabilities"
      className="py-20 md:py-28 border-b border-[#E3DFEC] dark:border-[#282438] bg-[#FFFFFF] dark:bg-[#13111C] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <div className="max-w-xl">
            <p className="font-hand text-xl sm:text-2xl font-semibold text-[#5B2C8E] dark:text-[#C09BFF] mb-2 inline-flex items-center gap-2">
              <ThinRoundedSparkles className="w-5 h-5 shrink-0" />
              <span>{copy.kicker}</span>
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#12101B] dark:text-[#F6F4FA]"
              style={{ textWrap: 'balance' }}
            >
              {copy.heading}
            </h2>
          </div>
          <p className="text-sm text-[#534E63] dark:text-[#A6A0BA] max-w-xs">{copy.helper}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills.map((group, gIdx) => {
            const GroupIcon = getSkillGroupIcon(group.id);
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: gIdx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#F7F6FA] dark:bg-[#1A1726] border border-[#E3DFEC] dark:border-[#282438] rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-[#12101B] dark:text-[#F6F4FA] flex items-center gap-2.5">
                    <GroupIcon className="w-5 h-5 text-[#5B2C8E] dark:text-[#C09BFF] shrink-0" />
                    <span>{group.domain}</span>
                  </h3>
                  <p className="mt-2 text-sm text-[#534E63] dark:text-[#A6A0BA] leading-relaxed">
                    {group.description}
                  </p>

                <div className="mt-6 divide-y divide-[#E3DFEC] dark:divide-[#282438] border-t border-[#E3DFEC] dark:border-[#282438]">
                  {group.items.map((item) => {
                    const isSelected = focusedSkill === `${group.id}-${item.name}`;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() =>
                          setFocusedSkill(isSelected ? null : `${group.id}-${item.name}`)
                        }
                        className="w-full py-3.5 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2C8E] rounded-sm"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className={`text-sm font-medium transition-colors duration-150 ${
                              isSelected
                                ? 'text-[#5B2C8E] dark:text-[#C09BFF]'
                                : 'text-[#12101B] dark:text-[#F6F4FA] group-hover:text-[#5B2C8E] dark:group-hover:text-[#C09BFF]'
                            }`}
                          >
                            {item.name}
                          </span>
                          <span className="text-xs font-mono tabular-nums text-[#716B82] dark:text-[#A6A0BA] shrink-0">
                            {item.years}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#716B82] dark:text-[#A6A0BA] leading-relaxed">
                          {item.context}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
              </motion.div>
            );
          })}
        </div>

        {/* Languages Bar (Clean unboxed metadata layout, zero h33.dev link) */}
        {languages.length > 0 && (
          <div className="mt-12 pt-8 border-t border-[#E3DFEC] dark:border-[#282438] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="font-hand text-xl font-semibold text-[#5B2C8E] dark:text-[#C09BFF]">
              {copy.languagesLabel}
            </span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              {languages.map((lang, idx) => (
                <div key={lang.name} className="inline-flex items-center gap-2">
                  <span className="font-medium text-[#12101B] dark:text-[#F6F4FA]">
                    {lang.name}
                  </span>
                  <span aria-hidden="true" className="text-[#CFC8DF] dark:text-[#3E3854]">
                    ·
                  </span>
                  <span className="text-[#534E63] dark:text-[#A6A0BA]">{lang.proficiency}</span>
                  {idx < languages.length - 1 && (
                    <span aria-hidden="true" className="hidden sm:inline ml-3 text-[#E3DFEC] dark:text-[#282438]">
                      /
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
