/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Language, Theme } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CompanyCarousel } from './components/CompanyCarousel';
import { InHouseProjectsCarousel } from './components/InHouseProjectsCarousel';
import { ServicesSection } from './components/ServicesSection';
import { HowWeWork } from './components/HowWeWork';
import { ExperienceSection } from './components/ExperienceSection';
import { WhyUsSection } from './components/WhyUsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PrivacyModal } from './components/PrivacyModal';
import { TeamInquiriesModal } from './components/TeamInquiriesModal';
import { AnalyticsActivityDrawer } from './components/AnalyticsActivityDrawer';

const LANGUAGE_STORAGE_KEY = 'tech_titans_selected_lang';
const THEME_STORAGE_KEY = 'tech_titans_theme';

export default function App() {
  // Theme state: Default is LIGHT THEME as requested by user
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
    }
    return 'light'; // Default: Light theme
  });

  // Language state: Georgian is default on first load
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const urlLang = urlParams.get('lang');
      if (urlLang === 'ka' || urlLang === 'en') {
        return urlLang;
      }
      const savedLang = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (savedLang === 'ka' || savedLang === 'en') {
        return savedLang;
      }
    }
    return 'ka'; // US-A1 Must: Georgian is shown on first load
  });

  // Modals state
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTeamInboxOpen, setIsTeamInboxOpen] = useState(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);

  // Sync theme with DOM and localStorage
  useEffect(() => {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Sync html lang attribute and meta tags whenever language changes
  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);

    // Update URL query param smoothly without page reload or losing scroll
    const url = new URL(window.location.href);
    url.searchParams.set('lang', language);
    window.history.replaceState({}, '', url.toString());

    // Update page title and description
    if (language === 'ka') {
      document.title = 'Tech Titans — ციფრული პროდუქტები და AI გადაწყვეტილებები';
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'თქვენს ბიზნეს პროცესებს ვაქცევთ მაღალტექნოლოგიურ პროგრამულ უზრუნველყოფად. მობილური და ვებ აპლიკაციები, AI გადაწყვეტილებები და ავტომატიზაცია.'
        );
      }
    } else {
      document.title = 'Tech Titans — Digital Products, Web & Mobile Apps, AI Solutions';
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          'We turn your business processes into software that works. Custom mobile & web applications, enterprise AI solutions, and operational workflow automation.'
        );
      }
    }
  }, [language]);

  const handleLanguageChange = useCallback((newLang: Language) => {
    setLanguage(newLang);
  }, []);

  const handleThemeChange = useCallback((newTheme: Theme) => {
    setTheme(newTheme);
  }, []);

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 flex flex-col font-sans transition-colors duration-200 selection:bg-blue-600 selection:text-white">
      {/* Skip to main content link for keyboard accessibility (WCAG AA) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold shadow-xl"
      >
        {language === 'ka' ? 'მთავარ შინაარსზე გადასვლა' : 'Skip to main content'}
      </a>

      {/* Header with Global Theme Switcher & Language Switcher */}
      <Header
        language={language}
        onLanguageChange={handleLanguageChange}
        theme={theme}
        onThemeChange={handleThemeChange}
        onOpenTeamInbox={() => setIsTeamInboxOpen(true)}
      />

      {/* Main Content Area */}
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <Hero language={language} />

        {/* Companies & Products Carousel */}
        <CompanyCarousel language={language} />

        {/* Inhouse Projects */}
        <InHouseProjectsCarousel language={language} />

        {/* Services */}
        <ServicesSection language={language} />

        {/* How We Work */}
        <HowWeWork language={language} />

        {/* Experience & Industries */}
        <ExperienceSection language={language} />

        {/* Why Tech Titans */}
        <WhyUsSection language={language} />

        {/* Contact Form */}
        <ContactSection
          language={language}
          onOpenPrivacyModal={() => setIsPrivacyOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer
        language={language}
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
      />

      {/* Modals & Dialogs */}
      <PrivacyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
        language={language}
      />

      <TeamInquiriesModal
        isOpen={isTeamInboxOpen}
        onClose={() => setIsTeamInboxOpen(false)}
        language={language}
      />

      <AnalyticsActivityDrawer
        isOpen={isAnalyticsOpen}
        onClose={() => setIsAnalyticsOpen(false)}
        language={language}
      />
    </div>
  );
}
