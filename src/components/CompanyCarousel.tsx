/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Language, PartnerEntry } from '../types';
import { PARTNERS_DATA, UI_TRANSLATIONS } from '../content/data';
import { Pause, Play, ArrowUpRight, ExternalLink } from 'lucide-react';

interface CompanyCarouselProps {
  language: Language;
}

export const CompanyCarousel: React.FC<CompanyCarouselProps> = ({ language }) => {
  const [manualPause, setManualPause] = useState(false);
  const t = UI_TRANSLATIONS.carousel;

  const getMonogram = (name: string) => {
    const parts = name.split(/[\s–-]+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <section
      aria-labelledby="carousel-heading"
      className="pt-6 pb-8 lg:pt-8 lg:pb-10 bg-neutral-50 dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800/80 overflow-hidden relative transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 sm:mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-semibold tracking-wider uppercase text-blue-600 dark:text-blue-400 block mb-2">
            {language === 'ka' ? 'სანდო პარტნიორობა' : 'Proven Track Record'}
          </span>
          <h2 id="carousel-heading" className="text-2xl sm:text-4xl font-bold font-display text-neutral-950 dark:text-white tracking-tight">
            {t.title[language]}
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1.5">
            {language === 'ka'
              ? 'დააჭირეთ ნებისმიერ კომპანიას მათი ოფიციალური ვებ-გვერდის სანახავად'
              : 'Click on any partner to explore their official platform'}
          </p>
        </div>

        {/* Accessibility Play/Pause toggle for keyboard/screen reader users */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-neutral-500 hidden sm:inline">
            {t.pauseHint[language]}
          </span>
          <button
            type="button"
            onClick={() => setManualPause(!manualPause)}
            className="flex items-center gap-2 px-3.5 py-2 text-xs text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl min-h-[40px] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 shadow-sm transition-colors"
            aria-label={manualPause ? 'Resume carousel' : 'Pause carousel'}
          >
            {manualPause ? (
              <>
                <Play className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                <span className="font-medium">{language === 'ka' ? 'ჩართვა' : 'Play'}</span>
              </>
            ) : (
              <>
                <Pause className="w-4 h-4 text-neutral-500 dark:text-neutral-400" aria-hidden="true" />
                <span className="font-medium">{language === 'ka' ? 'შეჩერება' : 'Pause'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Marquee Track Container with gradient edge masks */}
      <div className="relative w-full">
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-neutral-50 dark:from-neutral-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-neutral-50 dark:from-neutral-950 to-transparent z-10 pointer-events-none" />

        <div
          className={`overflow-x-auto sm:overflow-hidden ${
            manualPause ? '[&_.animate-marquee]:[animation-play-state:paused]' : ''
          }`}
          role="region"
          aria-label={t.title[language]}
        >
          <div className="animate-marquee py-4 flex items-center gap-6 sm:gap-8">
            
            {/* Set 1: Accessible for screen readers and keyboard users */}
            {PARTNERS_DATA.map((partner) => (
              <PartnerCard
                key={`p1_${partner.id}`}
                partner={partner}
                language={language}
                getMonogram={getMonogram}
              />
            ))}

            {/* Set 2: Seamless loop duplicate, aria-hidden per US-E3 */}
            {PARTNERS_DATA.map((partner) => (
              <PartnerCard
                key={`p2_${partner.id}`}
                partner={partner}
                language={language}
                getMonogram={getMonogram}
                ariaHidden={true}
              />
            ))}

          </div>
        </div>
      </div>
    </section>
  );
};

interface PartnerCardProps {
  partner: PartnerEntry;
  language: Language;
  getMonogram: (name: string) => string;
  ariaHidden?: boolean;
}

const PartnerCard: React.FC<PartnerCardProps> = ({
  partner,
  language,
  getMonogram,
  ariaHidden,
}) => {
  const [imgError, setImgError] = useState(false);
  const isCompany = partner.type === 'company';
  const tagText = isCompany
    ? UI_TRANSLATIONS.carousel.companyTag[language]
    : UI_TRANSLATIONS.carousel.productTag[language];

  // High-res Google S2 favicon API (128px)
  const logoSrc = `https://www.google.com/s2/favicons?domain=${partner.domain}&sz=128`;

  return (
    <a
      href={partner.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={ariaHidden}
      tabIndex={ariaHidden ? -1 : 0}
      title={`${partner.name} — ${partner.url}`}
      className="shrink-0 flex items-center gap-6 p-6 sm:p-7 rounded-3xl bg-white dark:bg-neutral-900/90 border border-neutral-200 dark:border-neutral-800 hover:border-blue-500/70 hover:bg-neutral-50/80 dark:hover:bg-neutral-850/95 shadow-sm hover:shadow-2xl hover:shadow-blue-900/10 dark:hover:shadow-blue-950/40 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 group select-none min-w-[340px] sm:min-w-[400px] lg:min-w-[440px]"
    >
      {/* 3x Larger Brand Logo Container */}
      <div
        className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-neutral-100/80 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-750 flex items-center justify-center shrink-0 overflow-hidden relative p-3 sm:p-3.5 group-hover:border-blue-400 group-hover:scale-105 transition-all shadow-inner"
      >
        {!imgError ? (
          <img
            src={logoSrc}
            alt={`${partner.name} logo`}
            onError={() => setImgError(true)}
            className="w-full h-full object-contain filter group-hover:brightness-105 dark:group-hover:brightness-110 transition-all drop-shadow-sm"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div
            className={`w-full h-full rounded-xl bg-gradient-to-br ${partner.accent} flex items-center justify-center text-white font-bold font-display text-2xl tracking-wider`}
          >
            {getMonogram(partner.name)}
          </div>
        )}
      </div>

      {/* Card Content & Details */}
      <div className="flex flex-col flex-1 min-w-0 justify-center space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-lg sm:text-2xl font-bold font-display text-neutral-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors truncate">
            {partner.name}
          </span>
          <div className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center group-hover:border-blue-500 group-hover:bg-blue-50 dark:group-hover:bg-blue-600/20 transition-all shrink-0">
            <ArrowUpRight
              className="w-4 h-4 text-neutral-500 dark:text-neutral-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md ${
              isCompany
                ? 'bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20'
                : 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${isCompany ? 'bg-blue-600 dark:bg-blue-400' : 'bg-emerald-600 dark:bg-emerald-400'}`}
              aria-hidden="true"
            />
            {tagText}
          </span>
          <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400 truncate">
            {partner.domain.replace(/^www\./, '')}
          </span>
        </div>

        <div className="text-[11px] text-neutral-500 group-hover:text-neutral-700 dark:group-hover:text-neutral-400 transition-colors flex items-center gap-1 pt-0.5">
          <span>{language === 'ka' ? 'ოფიციალური ვებ-გვერდი' : 'Official Platform'}</span>
          <ExternalLink className="w-3 h-3 text-neutral-400 dark:text-neutral-500" />
        </div>
      </div>
    </a>
  );
};
