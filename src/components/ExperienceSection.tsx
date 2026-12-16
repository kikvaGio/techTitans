/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Language } from '../types';
import { INDUSTRIES_DATA, UI_TRANSLATIONS } from '../content/data';
import { Building2, CreditCard, Users2, Layers, Check, Workflow } from 'lucide-react';

interface ExperienceSectionProps {
  language: Language;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ language }) => {
  const t = UI_TRANSLATIONS.experience;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-8 lg:py-12 bg-neutral-50 dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800/80 relative overflow-hidden transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-6 sm:mb-8">
          <span className="text-xs font-semibold tracking-wider uppercase text-blue-600 dark:text-blue-400 block mb-2">
            {t.tag[language]}
          </span>
          <h2
            id="experience-heading"
            className="text-2xl sm:text-4xl font-bold font-display text-neutral-950 dark:text-white tracking-tight leading-tight text-balance"
          >
            {t.title[language]}
          </h2>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column (7 cols): Narrative & Industries */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Experience narrative paragraph */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-neutral-900/70 border border-neutral-200 dark:border-neutral-800 shadow-sm relative">
              <p className="text-base sm:text-lg text-neutral-800 dark:text-neutral-200 leading-relaxed font-normal">
                {INDUSTRIES_DATA.experienceParagraph[language]}
              </p>

              {/* Quantified highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-neutral-100 dark:border-neutral-800 text-xs text-neutral-600 dark:text-neutral-300">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 flex items-center justify-center shrink-0">
                    <Users2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <div className="font-bold text-neutral-950 dark:text-white text-sm font-mono">40K/day → 2M+/mo</div>
                    <div className="text-neutral-500 dark:text-neutral-400">{language === 'ka' ? 'მასშტაბირება უწყვეტად' : 'Seamless production scale'}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 flex items-center justify-center shrink-0">
                    <CreditCard className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <div className="font-bold text-neutral-950 dark:text-white text-sm font-mono">TBC · BOG · GSN</div>
                    <div className="text-neutral-500 dark:text-neutral-400">{language === 'ka' ? 'საბანკო და ფისკალური ინტეგრაციები' : 'Payment gateway integrations'}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Industries Covered */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-4 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>{t.industriesLabel[language]}</span>
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {INDUSTRIES_DATA.industries.map((ind) => (
                  <div
                    key={ind.id}
                    className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs sm:text-sm font-medium shadow-sm hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors"
                  >
                    <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span>{ind[language]}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column (5 cols): Visual card & Tools */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Visual concept card */}
            <div className="rounded-3xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-sm">
              <div className="aspect-[16/10] w-full overflow-hidden relative">
                <img
                  src="/src/assets/images/digital_transformation_concept_1793385306898.jpg"
                  alt="Tech Titans Digital Transformation and Enterprise Operations"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-transparent to-transparent" />
              </div>
              <div className="p-4 text-xs text-neutral-600 dark:text-neutral-400">
                <span className="font-semibold text-neutral-900 dark:text-neutral-200 block mb-1">
                  {language === 'ka' ? 'პროცესების ავტომატიზაცია და ანალიტიკა' : 'Operational Automation & Executive BI'}
                </span>
                <span>
                  {language === 'ka'
                    ? 'რეალური მონაცემებით მართული გადაწყვეტილებები'
                    : 'Evidence-based engineering for modern enterprise workflows'}
                </span>
              </div>

              {/* What We Mean by Transformation */}
              <div className="p-4 pt-3 border-t border-neutral-100 dark:border-neutral-800 text-xs space-y-1.5 bg-neutral-50/50 dark:bg-neutral-950/40">
                <div className="flex items-center gap-1.5 font-semibold text-blue-600 dark:text-blue-400">
                  <Workflow className="w-3.5 h-3.5" />
                  <span>
                    {language === 'ka' ? 'რა იგულისხმება ტრანსფორმაციაში?' : 'What We Mean by Transformation:'}
                  </span>
                </div>
                <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed text-[11px] sm:text-xs">
                  {language === 'ka'
                    ? 'ციფრულ ტრანსფორმაციაში ჩვენ ვგულისხმობთ მოქნილ საინჟინრო მეთოდოლოგიებს: Agile (Scrum / Kanban) სწრაფი შედეგებისთვის, Waterfall მკაფიოდ გაწერილი ბიუჯეტისთვის, ან Hybrid მოდელს — თქვენი ბიზნესის სპეციფიკის მიხედვით.'
                    : 'Under digital transformation, we implement structured engineering delivery methodologies: Agile (Scrum / Kanban) for speed, Waterfall for fixed budgets, or Hybrid models tailored to your business.'}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-[10px] font-mono font-semibold">
                    Agile (Scrum / Kanban)
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-[10px] font-mono font-semibold">
                    Waterfall
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold">
                    Hybrid Delivery
                  </span>
                </div>
              </div>
            </div>

            {/* Methods and tools */}
            <div className="p-6 rounded-3xl bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 shadow-sm">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3.5 flex items-center gap-2">
                <Layers className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span>{t.toolsLabel[language]}</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {INDUSTRIES_DATA.methodsAndTools.map((tool) => (
                  <span
                    key={tool}
                    className="font-mono text-xs px-2.5 py-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white transition-colors"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
