/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Language } from '../types';
import { UI_TRANSLATIONS, WHY_US_DATA } from '../content/data';
import { Target, Eye, Layers, MessageSquare } from 'lucide-react';

interface WhyUsSectionProps {
  language: Language;
}

export const WhyUsSection: React.FC<WhyUsSectionProps> = ({ language }) => {
  const t = UI_TRANSLATIONS.whyUs;

  const getWhyIcon = (name: string) => {
    switch (name) {
      case 'Target':
        return <Target className="w-6 h-6 text-blue-600 dark:text-blue-400" aria-hidden="true" />;
      case 'Eye':
        return <Eye className="w-6 h-6 text-purple-600 dark:text-purple-400" aria-hidden="true" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />;
      case 'MessageSquare':
        return <MessageSquare className="w-6 h-6 text-amber-600 dark:text-amber-400" aria-hidden="true" />;
      default:
        return null;
    }
  };

  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="py-8 lg:py-12 bg-neutral-100/60 dark:bg-neutral-950/70 border-b border-neutral-200 dark:border-neutral-800/80 relative transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-6 sm:mb-8">
          <span className="text-xs font-semibold tracking-wider uppercase text-blue-600 dark:text-blue-400 block mb-2">
            {t.tag[language]}
          </span>
          <h2
            id="why-us-heading"
            className="text-2xl sm:text-4xl font-bold font-display text-neutral-950 dark:text-white tracking-tight leading-tight text-balance"
          >
            {t.title[language]}
          </h2>
        </div>

        {/* 4 Cards in Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_US_DATA.map((item, idx) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 p-6 flex flex-col justify-between hover:border-neutral-300 dark:hover:border-neutral-700 hover:bg-neutral-50/50 dark:hover:bg-neutral-900/80 shadow-sm hover:shadow-md transition-all duration-300 group"
            >
              <div>
                {/* Icon & Index */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center group-hover:scale-105 transition-transform shadow-inner">
                    {getWhyIcon(item.iconName)}
                  </div>
                  <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500">
                    0{idx + 1}
                  </span>
                </div>

                {/* Reason Title */}
                <h3 className="text-lg font-bold font-display text-neutral-950 dark:text-white mb-2.5 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors">
                  {item.title[language]}
                </h3>

                {/* Description */}
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal">
                  {item.description[language]}
                </p>
              </div>

              {/* Bottom tag */}
              <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800/60 flex items-center justify-between text-[11px] text-neutral-500 font-mono">
                <span>{item.id.replace('-', ' ').toUpperCase()}</span>
                <span className="text-blue-600 dark:text-blue-400 font-medium">Tech Titans Advantage</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
