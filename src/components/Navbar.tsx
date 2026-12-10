import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { Locale, UiCopy } from '../data/resumeData';
import { PageSectionId } from '../hooks/useActiveSection';

interface NavbarProps {
  name: string;
  copy: UiCopy;
  activeSection: PageSectionId;
  onNavigate: (id: PageSectionId) => void;
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
}

function MinimalistLogo({ name }: { name: string }) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={name}
      className="shrink-0 text-[#12101B] dark:text-[#F6F4FA]"
    >
      {/* Flat minimalist orbital ring & geometric H-monogram */}
      <circle
        cx="16"
        cy="16"
        r="13.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity="0.22"
      />
      <path
        d="M11 10.5V21.5M21 10.5V21.5M11 16H21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      />
      <circle cx="25.5" cy="6.5" r="2.25" className="fill-[#5B2C8E] dark:fill-[#C09BFF]" />
    </svg>
  );
}

export function Navbar({
  name,
  copy,
  activeSection,
  onNavigate,
  locale,
  onChangeLocale,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks: { id: PageSectionId; label: string; href: string }[] = [
    { id: 'narrative', label: copy.nav.education, href: '/education' },
    { id: 'experience', label: copy.nav.leadership, href: '/leadership' },
    { id: 'works', label: copy.nav.research, href: '/research' },
    { id: 'capabilities', label: copy.nav.skills, href: '/skills' },
    { id: 'professional-experience', label: copy.nav.experience, href: '/experience' },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F7F6FA]/90 dark:bg-[#0B0A10]/90 backdrop-blur-md border-b border-[#E3DFEC] dark:border-[#282438]'
          : 'bg-[#F7F6FA]/60 dark:bg-[#0B0A10]/60 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      {/* 10% Cosmic Plum Accent Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="absolute top-0 left-0 right-0 h-[2px] bg-[#5B2C8E] dark:bg-[#9D6BFF] pointer-events-none"
      />

      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Modern Minimalist Flat Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('top');
          }}
          aria-label={name}
          title={name}
          className="inline-flex items-center justify-center shrink-0 rounded-md p-1 -ml-1 hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2C8E]"
        >
          <MinimalistLogo name={name} />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2C8E] rounded-sm ${
                  isActive
                    ? 'text-[#12101B] dark:text-[#F6F4FA]'
                    : 'text-[#534E63] dark:text-[#A6A0BA] hover:text-[#12101B] dark:hover:text-[#F6F4FA]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 bottom-0 w-full h-[1.5px] bg-[#5B2C8E] dark:bg-[#C09BFF] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher (icon + short text), Theme Switcher (icon only) & Primary CTA */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => onChangeLocale(locale === 'en' ? 'fr' : 'en')}
            aria-label={copy.controls.languageLabel}
            title={locale === 'en' ? 'Passer en français' : 'Switch to English'}
            className="inline-flex items-center gap-1.5 py-1 text-sm font-medium text-[#534E63] dark:text-[#A6A0BA] hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2C8E] rounded-sm"
          >
            <Globe className="w-4 h-4" strokeWidth={1.6} />
            <span>{locale.toUpperCase()}</span>
          </button>

          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? copy.controls.switchToLight : copy.controls.switchToDark
              }
              title={theme === 'dark' ? copy.controls.switchToLight : copy.controls.switchToDark}
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#E3DFEC] dark:border-[#282438] bg-[#FFFFFF]/80 dark:bg-[#1A1726]/80 text-[#534E63] dark:text-[#A6A0BA] hover:text-[#5B2C8E] dark:hover:text-[#C09BFF] hover:border-[#5B2C8E]/40 dark:hover:border-[#C09BFF]/40 transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2C8E]"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#C09BFF]" strokeWidth={1.8} />
              ) : (
                <Moon className="w-4 h-4 text-[#5B2C8E]" strokeWidth={1.8} />
              )}
            </button>
          )}

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact');
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#5B2C8E] hover:bg-[#482173] dark:bg-[#7340B0] dark:hover:bg-[#834EC2] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#5B2C8E]"
          >
            {copy.nav.cta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#12101B] dark:text-[#F6F4FA] hover:bg-[#EFEDF5] dark:hover:bg-[#1A1726] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2C8E]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[#FFFFFF] dark:bg-[#13111C] border-b border-[#E3DFEC] dark:border-[#282438] px-6 py-4"
          >
            <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
              {navLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileOpen(false);
                      onNavigate(item.id);
                    }}
                    aria-current={isActive ? 'location' : undefined}
                    className={`py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#5B2C8E] dark:text-[#C09BFF]'
                        : 'text-[#12101B] dark:text-[#F6F4FA] hover:text-[#5B2C8E] dark:hover:text-[#C09BFF]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onNavigate('contact');
                }}
                className="mt-2 inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-white bg-[#5B2C8E] dark:bg-[#7340B0] rounded-lg"
              >
                {copy.nav.cta}
              </a>

              {onToggleTheme && (
                <div className="pt-3 mt-2 border-t border-[#E3DFEC] dark:border-[#282438] flex items-center justify-between">
                  <span className="text-xs text-[#716B82] dark:text-[#A6A0BA]">Theme</span>
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#E3DFEC] dark:border-[#282438] bg-[#F7F6FA] dark:bg-[#1A1726] text-[#12101B] dark:text-[#F6F4FA] hover:border-[#5B2C8E]/40 transition-colors"
                  >
                    {theme === 'dark' ? (
                      <>
                        <Sun className="w-3.5 h-3.5 text-[#C09BFF]" />
                        <span>{copy.controls.switchToLight}</span>
                      </>
                    ) : (
                      <>
                        <Moon className="w-3.5 h-3.5 text-[#5B2C8E]" />
                        <span>{copy.controls.switchToDark}</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
