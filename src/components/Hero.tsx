/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Language } from '../types';
import { UI_TRANSLATIONS } from '../content/data';
import { analytics } from '../utils/analytics';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

interface HeroProps {
  language: Language;
}

export const Hero: React.FC<HeroProps> = ({ language }) => {
  const t = UI_TRANSLATIONS.hero;

  const handleHeroCtaClick = () => {
    analytics.trackHeroCta();
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-10 lg:pt-12 lg:pb-14 border-b border-neutral-200 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-transparent transition-colors">
      {/* Background radial gradient glow */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-blue-500/10 dark:bg-blue-600/10 blur-[140px] pointer-events-none rounded-full"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Primary CTA */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 lg:space-y-8">
            
            {/* Context kicker text (No pill enclosure) */}
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-blue-600 dark:text-blue-400">
              <span className="w-2 h-2 rounded-sm bg-blue-600 dark:bg-blue-500" aria-hidden="true" />
              <span>{t.badge[language]}</span>
              <span className="text-neutral-400 dark:text-neutral-600" aria-hidden="true">·</span>
              <span className="text-neutral-600 dark:text-neutral-400 normal-case font-normal text-xs">Tbilisi & Global Delivery</span>
            </div>

            {/* US-C1 The ONLY h1 on the entire page */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-display tracking-tight text-neutral-950 dark:text-white leading-[1.12] text-balance">
              {t.headline[language]}
            </h1>

            {/* Sub-headline detailing apps, AI, automation */}
            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-2xl text-pretty font-normal">
              {t.subheadline[language]}
            </p>

            {/* Action buttons & Trust proof */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#contact"
                onClick={handleHeroCtaClick}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-all shadow-lg shadow-blue-600/25 dark:shadow-blue-900/40 hover:shadow-blue-700/40 min-h-[48px] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>{t.ctaPrimary[language]}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#experience"
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-medium text-neutral-800 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white bg-white dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800/80 border border-neutral-300 dark:border-neutral-800 rounded-xl transition-colors min-h-[48px] shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
              >
                <span>{t.ctaSecondary[language]}</span>
              </a>
            </div>

            {/* Claim-to-Proof adjacency micro-reasons */}
            <div className="pt-2 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-neutral-600 dark:text-neutral-400 border-t border-neutral-200 dark:border-neutral-900">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
                <span>{language === 'ka' ? '2M+ მომხმარებლის მასშტაბი' : '2M+ monthly users scaled'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                <span>{language === 'ka' ? '24/7 SLA & გარანტია' : '24/7 SLA & uptime guarantees'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
                <span>{language === 'ka' ? 'სწრაფი 2-კვირიანი სპრინტები' : 'Fast 2-week sprint delivery'}</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Asset with Architecture Glass Overlay */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/90 shadow-2xl group">
              <div className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] w-full overflow-hidden relative">
                <img
                  src="/src/assets/images/hero_digital_engineering_1793385306493.jpg"
                  alt="Tech Titans Software Engineering Studio and Product Showcase"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
              </div>

              {/* Live telemetry architecture badge card */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-neutral-950/90 backdrop-blur-md border border-neutral-800/90 text-xs text-white">
                <div className="flex items-center justify-between pb-2 border-b border-neutral-800 text-neutral-400">
                  <span className="font-mono text-[11px] text-blue-400">
                    Tech Titans · Engineering Protocol
                  </span>
                  <span className="font-mono text-[11px] text-emerald-400">Production Ready</span>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-2.5 text-center">
                  <div>
                    <div className="text-white font-bold font-mono text-sm">99.98%</div>
                    <div className="text-[10px] text-neutral-400">{language === 'ka' ? 'სტაბილურობა' : 'Uptime'}</div>
                  </div>
                  <div>
                    <div className="text-white font-bold font-mono text-sm">&lt; 85ms</div>
                    <div className="text-[10px] text-neutral-400">{language === 'ka' ? 'API პასუხი' : 'Latency'}</div>
                  </div>
                  <div>
                    <div className="text-white font-bold font-mono text-sm">2-Wk</div>
                    <div className="text-[10px] text-neutral-400">{language === 'ka' ? 'სპრინტები' : 'Sprint Cycles'}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
