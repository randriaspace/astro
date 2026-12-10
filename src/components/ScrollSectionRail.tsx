import { motion } from 'motion/react';
import { UiCopy } from '../data/resumeData';
import { PageSectionId, SECTION_TO_PATH } from '../hooks/useActiveSection';

interface ScrollSectionRailProps {
  copy: UiCopy['rail'];
  activeSection: PageSectionId;
  onNavigate: (id: PageSectionId) => void;
}

export function ScrollSectionRail({
  copy,
  activeSection,
  onNavigate,
}: ScrollSectionRailProps) {
  const sections: { id: PageSectionId; label: string }[] = [
    { id: 'top', label: copy.profile },
    { id: 'narrative', label: copy.education },
    { id: 'experience', label: copy.leadership },
    { id: 'works', label: copy.research },
    { id: 'capabilities', label: copy.skills },
    { id: 'professional-experience', label: copy.experience },
    { id: 'contact', label: copy.contact },
  ];

  return (
    <aside
      aria-label="Section progress navigation"
      className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col gap-3 no-print"
    >
      {sections.map((sec) => {
        const isActive = activeSection === sec.id;
        return (
          <a
            key={sec.id}
            href={SECTION_TO_PATH[sec.id]}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(sec.id);
            }}
            aria-current={isActive ? 'location' : undefined}
            className="group flex items-center justify-end gap-2.5 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2C8E] rounded-sm"
          >
            <span
              className={`font-hand text-base leading-none transition-all duration-150 ${
                isActive
                  ? 'text-[#5B2C8E] dark:text-[#C09BFF] font-semibold opacity-100'
                  : 'text-[#716B82] dark:text-[#A6A0BA] opacity-0 group-hover:opacity-100'
              }`}
            >
              {sec.label}
            </span>
            <span className="relative flex items-center justify-center w-3 h-3">
              {isActive ? (
                <motion.span
                  layoutId="rail-active-indicator"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="w-2 h-2 rounded-full bg-[#5B2C8E] dark:bg-[#C09BFF]"
                />
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-[#CFC8DF] dark:bg-[#3E3854] group-hover:bg-[#716B82] dark:group-hover:bg-[#A6A0BA] transition-colors" />
              )}
            </span>
          </a>
        );
      })}
    </aside>
  );
}
