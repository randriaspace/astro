import { useState, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import {
  Locale,
  RESUME_BY_LOCALE,
  UI_COPY,
} from './data/resumeData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StickyScrollNarrative } from './components/StickyScrollNarrative';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { SelectedWorks } from './components/SelectedWorks';
import { CapabilitiesMatrix } from './components/CapabilitiesMatrix';
import { ProfessionalExperience } from './components/ProfessionalExperience';
import { EducationAndContact } from './components/EducationAndContact';
import { ScrollSectionRail } from './components/ScrollSectionRail';
import {
  PageSectionId,
  SECTION_TO_PATH,
  useActiveSection,
} from './hooks/useActiveSection';

const THEME_STORAGE_KEY = 'herman_resume_theme_v1';
const LOCALE_STORAGE_KEY = 'herman_resume_locale_v1';

const SEO_META_BY_LOCALE: Record<
  Locale,
  {
    baseTitle: string;
    description: string;
    sectionTitles: Record<PageSectionId, string>;
  }
> = {
  en: {
    baseTitle: 'Herman Randriamanantena — Astrophysics & Space Science',
    description:
      'Astrophysics & Data Science researcher at the University of Antananarivo, AstroXplore creator, SGAC NPOC Madagascar, IAAC Ambassador, and MASS Coordinator.',
    sectionTitles: {
      top: 'Herman Randriamanantena — Astrophysics & Space Science',
      narrative: 'Education — Herman Randriamanantena · Astrophysics',
      experience: 'Space Leadership & Training — Herman Randriamanantena',
      works: 'Research & Initiatives — Herman Randriamanantena',
      capabilities: 'Astrophysics & Scientific Tools — Herman Randriamanantena',
      'professional-experience': 'Software Experience — Herman Randriamanantena',
      contact: 'Contact — Herman Randriamanantena · Astrophysics',
    },
  },
  fr: {
    baseTitle: 'Herman Randriamanantena — Astrophysique & Science Spatiale',
    description:
      "Chercheur en astrophysique et science des données à l'Université d'Antananarivo, créateur d'AstroXplore, NPOC SGAC Madagascar, Ambassadeur IAAC et Coordinateur MASS.",
    sectionTitles: {
      top: 'Herman Randriamanantena — Astrophysique & Science Spatiale',
      narrative: 'Formation — Herman Randriamanantena · Astrophysique',
      experience: 'Leadership Spatial & Formations — Herman Randriamanantena',
      works: 'Recherche & Initiatives — Herman Randriamanantena',
      capabilities: 'Outils Astrophysiques & Compétences — Herman Randriamanantena',
      'professional-experience': 'Expérience Logicielle — Herman Randriamanantena',
      contact: 'Contact — Herman Randriamanantena · Astrophysique',
    },
  },
};

function upsertMetaTag(
  attr: 'name' | 'property',
  key: string,
  content: string
) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function App() {
  const { activeSection, navigateToSection } = useActiveSection();

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore storage access issues
    }
    return 'light';
  });

  const [locale, setLocale] = useState<Locale>(() => {
    const queryLang = new URLSearchParams(window.location.search).get('lang');
    if (queryLang === 'fr' || queryLang === 'en') return queryLang;
    try {
      const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === 'fr' || saved === 'en') return saved;
    } catch {
      // Ignore storage access issues
    }
    return 'en';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage errors
    }
  }, [locale]);

  // Synchronize page <title>, OpenGraph, Twitter, and canonical metadata per route & locale
  useEffect(() => {
    const meta = SEO_META_BY_LOCALE[locale];
    const pageTitle = meta.sectionTitles[activeSection] ?? meta.baseTitle;
    const routePath = SECTION_TO_PATH[activeSection] ?? '/';
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${routePath}`;
    const ogImageUrl = `${origin}/og-image.jpg`;

    document.title = pageTitle;
    upsertMetaTag('name', 'description', meta.description);
    upsertMetaTag('property', 'og:title', pageTitle);
    upsertMetaTag('property', 'og:description', meta.description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', ogImageUrl);
    upsertMetaTag('property', 'og:locale', locale === 'fr' ? 'fr_FR' : 'en_US');
    upsertMetaTag('name', 'twitter:title', pageTitle);
    upsertMetaTag('name', 'twitter:description', meta.description);
    upsertMetaTag('name', 'twitter:image', ogImageUrl);

    const canonicalLink = document.head.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    }
  }, [locale, activeSection]);

  const resumeData = RESUME_BY_LOCALE[locale];
  const copy = UI_COPY[locale];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F6FA] dark:bg-[#0B0A10] text-[#12101B] dark:text-[#F6F4FA] transition-colors duration-200">
        <Navbar
          name={resumeData.name}
          copy={copy}
          activeSection={activeSection}
          onNavigate={navigateToSection}
          locale={locale}
          onChangeLocale={setLocale}
          theme={theme}
          onToggleTheme={() =>
            setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
          }
        />
        <ScrollSectionRail
          copy={copy.rail}
          activeSection={activeSection}
          onNavigate={navigateToSection}
        />

        <main>
          <HeroSection data={resumeData} copy={copy} />
          <StickyScrollNarrative
            chapters={resumeData.chapters}
            copy={copy.educationSection}
          />
          <ExperienceTimeline
            experience={resumeData.experience}
            copy={copy.timelineSection}
          />
          <SelectedWorks
            projects={resumeData.projects}
            copy={copy.worksSection}
          />
          <CapabilitiesMatrix
            skills={resumeData.skills}
            languages={resumeData.languages}
            copy={copy.skillsSection}
          />
          <ProfessionalExperience
            roleData={resumeData.professionalExperience}
            copy={copy.professionalSection}
          />
          <EducationAndContact data={resumeData} copy={copy} />
        </main>
      </div>
    </MotionConfig>
  );
}
