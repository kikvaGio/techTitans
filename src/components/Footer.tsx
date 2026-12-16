/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Language } from '../types';
import { UI_TRANSLATIONS } from '../content/data';

interface FooterProps {
  language: Language;
  onOpenPrivacy: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  onOpenPrivacy,
}) => {
  const t = UI_TRANSLATIONS.footer;
  const currentYear = 2026;

  return (
    <footer className="bg-neutral-100/80 dark:bg-neutral-950 border-t border-neutral-200 dark:border-neutral-850 py-8 lg:py-10 text-neutral-600 dark:text-neutral-400 text-xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-6 border-b border-neutral-200 dark:border-neutral-900">
          
          {/* Brand & Tagline */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-750 flex items-center justify-center shrink-0 shadow-sm">
                <img
                  src="/src/assets/images/brand_tech_titans_icon_1795964170677.jpg"
                  alt="Tech Titans Logo"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-lg font-bold font-display text-neutral-950 dark:text-white tracking-tight">
                Tech Titans
              </span>
            </div>

            {/* Tagline */}
            <p className="text-sm text-neutral-800 dark:text-neutral-300 font-medium max-w-sm leading-relaxed">
              {t.tagline[language]}
            </p>

            <p className="text-xs text-neutral-500 max-w-sm">
              {language === 'ka'
                ? 'ტექნოლოგიური პარტნიორი კომპანიებისთვის. ჩვენ ვაქცევთ თქვენს ბიზნეს პროცესებს პროგრამულ უზრუნველყოფად, რომელიც მუშაობს.'
                : 'Enterprise software & applied AI engineering studio. Turning mission-critical business workflows into reliable software.'}
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-6 grid grid-cols-2 gap-8 sm:gap-12 md:justify-items-end">
            <div className="space-y-2.5">
              <span className="text-neutral-900 dark:text-neutral-200 font-semibold block uppercase tracking-wider text-[11px]">
                {language === 'ka' ? 'ნავიგაცია' : 'Navigation'}
              </span>
              <ul className="space-y-2">
                <li>
                  <a href="#services" className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                    {UI_TRANSLATIONS.header.nav.services[language]}
                  </a>
                </li>
                <li>
                  <a href="#how-we-work" className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                    {UI_TRANSLATIONS.header.nav.process[language]}
                  </a>
                </li>
                <li>
                  <a href="#experience" className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                    {UI_TRANSLATIONS.header.nav.experience[language]}
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <span className="text-neutral-900 dark:text-neutral-200 font-semibold block uppercase tracking-wider text-[11px]">
                {language === 'ka' ? 'კომპანია' : 'Company'}
              </span>
              <ul className="space-y-2">
                <li>
                  <a href="#why-us" className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                    {UI_TRANSLATIONS.header.nav.whyUs[language]}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                    {UI_TRANSLATIONS.header.nav.contact[language]}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="hover:text-neutral-950 dark:hover:text-white transition-colors text-left"
                  >
                    {t.privacyLink[language]}
                  </button>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom Copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-neutral-500 text-[11px]">
          <div>
            © {currentYear} Tech Titans. {t.rights[language]}
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-neutral-800 dark:hover:text-neutral-300 transition-colors underline"
            >
              {t.privacyLink[language]}
            </button>
            <span aria-hidden="true">·</span>
            <span>Tbilisi, Georgia</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-neutral-400 dark:text-neutral-600">v1.0 (Oct 2026)</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
