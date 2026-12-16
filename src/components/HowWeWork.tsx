/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Language } from '../types';
import { UI_TRANSLATIONS, WORK_STEPS } from '../content/data';
import { Compass, FileCode2, Hammer, Rocket } from 'lucide-react';

interface HowWeWorkProps {
  language: Language;
}

export const HowWeWork: React.FC<HowWeWorkProps> = ({ language }) => {
  const t = UI_TRANSLATIONS.howWeWork;

  const getStepIcon = (num: string) => {
    switch (num) {
      case '01':
        return <Compass className="w-5 h-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />;
      case '02':
        return <FileCode2 className="w-5 h-5 text-purple-600 dark:text-purple-400" aria-hidden="true" />;
      case '03':
        return <Hammer className="w-5 h-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />;
      case '04':
        return <Rocket className="w-5 h-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />;
      default:
        return null;
    }
  };

  return (
    <section
      id="how-we-work"
      aria-labelledby="how-we-work-heading"
      className="py-8 lg:py-12 bg-neutral-100/60 dark:bg-neutral-950/70 border-b border-neutral-200 dark:border-neutral-800/80 relative transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-6 sm:mb-8">
          <span className="text-xs font-semibold tracking-wider uppercase text-blue-600 dark:text-blue-400 block mb-2">
            {t.tag[language]}
          </span>
          <h2
            id="how-we-work-heading"
            className="text-2xl sm:text-4xl font-bold font-display text-neutral-950 dark:text-white tracking-tight leading-tight text-balance"
          >
            {t.title[language]}
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 font-normal leading-relaxed">
            {language === 'ka'
              ? 'ციფრულ ტრანსფორმაციაში ჩვენ ვგულისხმობთ მოქნილ საინჟინრო მეთოდოლოგიებს: Agile (Scrum / Kanban) სწრაფი სპრინტებისთვის, Waterfall ფიქსირებული ბიუჯეტისა და მკაფიო ვადებისთვის, ან Hybrid მოდელს — თქვენი ბიზნესის საჭიროების მიხედვით.'
              : 'Under digital transformation, we implement proven engineering delivery frameworks: Agile (Scrum / Kanban) for fast iterative velocity, Waterfall for fixed-scope compliance and firm budgets, or Hybrid models tailored to your business.'}
          </p>
        </div>

        {/* 4 Steps - Preserving Order 01 to 04 on All Screen Sizes (US-G1) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          
          {/* Subtle horizontal connecting line on desktop */}
          <div
            className="hidden lg:block absolute top-12 left-12 right-12 h-px bg-neutral-200 dark:bg-neutral-800 pointer-events-none"
            aria-hidden="true"
          />

          {WORK_STEPS.map((step) => (
            <div
              key={step.stepNumber}
              className="relative rounded-2xl bg-white dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800/90 p-6 flex flex-col justify-between hover:border-neutral-300 dark:hover:border-neutral-700 shadow-sm transition-all duration-300 group z-10"
            >
              <div>
                {/* Step number badge & icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-900 dark:text-white font-mono font-bold text-sm tracking-wider group-hover:border-blue-500/50 transition-colors shadow-inner">
                    {step.stepNumber}
                  </div>
                  <div className="w-9 h-9 rounded-lg bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center">
                    {getStepIcon(step.stepNumber)}
                  </div>
                </div>

                {/* Step Title */}
                <h3 className="text-lg font-bold font-display text-neutral-950 dark:text-white mb-2.5 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors">
                  {step.title[language]}
                </h3>

                {/* Description */}
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal mb-4">
                  {step.description[language]}
                </p>
              </div>

              {/* Step Key Outcome / Details */}
              <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800/60 text-xs text-neutral-500 dark:text-neutral-400">
                {step.details[language]}
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};
