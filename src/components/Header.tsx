/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Language, Theme } from '../types';
import { UI_TRANSLATIONS } from '../content/data';
import { analytics } from '../utils/analytics';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  onOpenTeamInbox?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  theme,
  onThemeChange,
  onOpenTeamInbox,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_TRANSLATIONS.header;

  const handleStartProjectClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    analytics.trackHeaderCta();
    setMobileMenuOpen(false);
  };

  const handleLangToggle = (targetLang: Language) => {
    if (targetLang === language) return;
    analytics.trackLanguageSwitch(targetLang);
    onLanguageChange(targetLang);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/90 dark:bg-neutral-950/85 border-b border-neutral-200 dark:border-neutral-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-3 sm:gap-4">
          
          {/* Zone 1: Brand Wordmark & Icon */}
          <a
            href="#"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg p-1 shrink-0"
            aria-label="Tech Titans Home"
          >
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center shrink-0 group-hover:border-blue-500/50 transition-colors shadow-sm">
              <img
                src="/src/assets/images/brand_tech_titans_icon_1795964170677.jpg"
                alt="Tech Titans Emblem"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold font-display tracking-tight text-neutral-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors whitespace-nowrap">
                Tech Titans
              </span>
              <span className="text-[11px] text-neutral-500 dark:text-neutral-400 font-medium tracking-wide hidden sm:block whitespace-nowrap">
                {t.brandSub[language]}
              </span>
            </div>
          </a>

          {/* Zone 2: Navigation Links (Desktop) */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-neutral-600 dark:text-neutral-300"
          >
            <a
              href="#services"
              className="hover:text-neutral-950 dark:hover:text-white transition-colors py-2 whitespace-nowrap focus:outline-none focus-visible:underline"
            >
              {t.nav.services[language]}
            </a>
            <a
              href="#how-we-work"
              className="hover:text-neutral-950 dark:hover:text-white transition-colors py-2 whitespace-nowrap focus:outline-none focus-visible:underline"
            >
              {t.nav.process[language]}
            </a>
            <a
              href="#experience"
              className="hover:text-neutral-950 dark:hover:text-white transition-colors py-2 whitespace-nowrap focus:outline-none focus-visible:underline"
            >
              {t.nav.experience[language]}
            </a>
            <a
              href="#why-us"
              className="hover:text-neutral-950 dark:hover:text-white transition-colors py-2 whitespace-nowrap focus:outline-none focus-visible:underline"
            >
              {t.nav.whyUs[language]}
            </a>
            <a
              href="#contact"
              className="hover:text-neutral-950 dark:hover:text-white transition-colors py-2 whitespace-nowrap focus:outline-none focus-visible:underline"
            >
              {t.nav.contact[language]}
            </a>
          </nav>

          {/* Zone 3: Global Theme Switcher (Sun / Half Moon), Language Switcher (ქარ / EN) & Primary CTA */}
          <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
            
            {/* Global Theme Switcher: Sun (Light) and Moon (Dark) */}
            <div
              role="group"
              aria-label="Theme Selector"
              className="flex items-center p-1 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl"
            >
              {/* Sun = Light Theme */}
              <button
                type="button"
                onClick={() => onThemeChange('light')}
                aria-pressed={theme === 'light'}
                title={language === 'ka' ? 'ღია თემა (Light)' : 'Light theme'}
                aria-label="Light theme"
                className={`p-2 rounded-lg transition-all min-h-[36px] min-w-[36px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  theme === 'light'
                    ? 'bg-white text-amber-500 shadow-sm font-semibold'
                    : 'text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200'
                }`}
              >
                <Sun className="w-4 h-4" />
              </button>

              {/* Half Moon = Dark Theme */}
              <button
                type="button"
                onClick={() => onThemeChange('dark')}
                aria-pressed={theme === 'dark'}
                title={language === 'ka' ? 'მუქი თემა (Dark)' : 'Dark theme'}
                aria-label="Dark theme"
                className={`p-2 rounded-lg transition-all min-h-[36px] min-w-[36px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  theme === 'dark'
                    ? 'bg-neutral-800 text-blue-400 shadow-sm font-semibold'
                    : 'text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200'
                }`}
              >
                <Moon className="w-4 h-4" />
              </button>
            </div>

            {/* US-A2 Language Switcher (ქარ / EN) */}
            <div
              role="group"
              aria-label="Language Selector"
              className="flex items-center p-1 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl text-xs font-medium"
            >
              <button
                type="button"
                onClick={() => handleLangToggle('ka')}
                aria-pressed={language === 'ka'}
                className={`px-2.5 py-1.5 rounded-lg transition-all min-h-[36px] sm:min-h-[32px] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  language === 'ka'
                    ? 'bg-blue-600 text-white font-semibold shadow-sm'
                    : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                ქარ
              </button>
              <button
                type="button"
                onClick={() => handleLangToggle('en')}
                aria-pressed={language === 'en'}
                className={`px-2.5 py-1.5 rounded-lg transition-all min-h-[36px] sm:min-h-[32px] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  language === 'en'
                    ? 'bg-blue-600 text-white font-semibold shadow-sm'
                    : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            {/* US-B1 Primary CTA */}
            <a
              href="#contact"
              onClick={handleStartProjectClick}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors whitespace-nowrap shadow-sm shadow-blue-900/20 min-h-[40px] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <span>{t.startProject[language]}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 min-h-[44px] min-w-[44px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 dark:bg-neutral-950/95 border-b border-neutral-200 dark:border-neutral-800 px-4 pt-3 pb-6 space-y-3 backdrop-blur-xl animate-in fade-in slide-in-from-top-4">
          <nav className="flex flex-col space-y-1 text-base font-medium text-neutral-700 dark:text-neutral-300">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-900 hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              {t.nav.services[language]}
            </a>
            <a
              href="#how-we-work"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-900 hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              {t.nav.process[language]}
            </a>
            <a
              href="#experience"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-900 hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              {t.nav.experience[language]}
            </a>
            <a
              href="#why-us"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-900 hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              {t.nav.whyUs[language]}
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-900 hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              {t.nav.contact[language]}
            </a>
          </nav>

          <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 flex flex-col gap-2.5">
            <a
              href="#contact"
              onClick={handleStartProjectClick}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-blue-600 rounded-xl min-h-[44px]"
            >
              <span>{t.startProject[language]}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            {onOpenTeamInbox && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTeamInbox();
                }}
                className="w-full text-center py-2 text-xs text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200"
              >
                Tech Titans Team Inbox
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
