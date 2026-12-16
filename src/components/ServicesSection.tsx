/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Language, ServiceItem } from '../types';
import { SERVICES_DATA, UI_TRANSLATIONS } from '../content/data';
import {
  Smartphone,
  Cpu,
  Zap,
  TrendingUp,
  ArrowRight,
  X,
  CheckCircle,
  Briefcase,
  Layers,
} from 'lucide-react';

import { ServicesWorkflowDiagram } from './ServicesWorkflowDiagram';

interface ServicesSectionProps {
  language: Language;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ language }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const t = UI_TRANSLATIONS.services;

  const getIcon = (name: string) => {
    switch (name) {
      case 'Smartphone':
        return <Smartphone className="w-6 h-6 text-blue-600 dark:text-blue-400" aria-hidden="true" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-purple-600 dark:text-purple-400" aria-hidden="true" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-amber-600 dark:text-amber-400" aria-hidden="true" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />;
      default:
        return <Layers className="w-6 h-6 text-blue-600 dark:text-blue-400" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="pt-6 pb-12 lg:pt-8 lg:pb-14 bg-neutral-50 dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800/80 relative transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-6 sm:mb-8">
          <span className="text-xs font-semibold tracking-wider uppercase text-blue-600 dark:text-blue-400 block mb-2">
            {t.tag[language]}
          </span>
          <h2
            id="services-heading"
            className="text-2xl sm:text-4xl font-bold font-display text-neutral-950 dark:text-white tracking-tight leading-tight text-balance"
          >
            {t.title[language]}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 font-normal leading-relaxed">
            {language === 'ka'
              ? 'როდესაც ჩვენს კომპანიას უკავშირდებით, თქვენი ბიზნესი იღებს სრულ საინჟინრო ეკოსისტემას — იდეიდან, დიზაინიდან და AI ინტეგრაციიდან მზა პროდუქტის გაშვებამდე.'
              : 'When you contact Tech Titans, your company acquires a full engineering powerhouse — from architecture and AI automation to continuous production delivery.'}
          </p>
        </div>

        {/* 1-Second Visual Workflow Diagram for Non-Tech Decision Makers */}
        <ServicesWorkflowDiagram language={language} />

        {/* Detailed Service Specifications Header */}
        <div className="flex items-center justify-between mb-6 pt-4">
          <div>
            <h3 className="text-lg sm:text-xl font-bold font-display text-neutral-950 dark:text-white">
              {language === 'ka'
                ? 'საინჟინრო მიმართულებები და სპეციფიკაციები'
                : 'Engineering Practice Areas & Detailed Deliverables'}
            </h3>
            <p className="text-xs text-neutral-500 mt-1">
              {language === 'ka'
                ? 'გაეცანით თითოეული სერვისის ტექნოლოგიურ დასტას, შედეგებსა და რეალურ მაგალითებს'
                : 'Explore deliverables, tech stacks, and real-world implementations for each service'}
            </p>
          </div>
        </div>

        {/* 4-Column Responsive Grid per US-F1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_DATA.map((service, index) => (
            <div
              key={service.id}
              className="rounded-2xl bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 p-6 flex flex-col justify-between hover:border-neutral-300 dark:hover:border-neutral-700 hover:bg-neutral-50/50 dark:hover:bg-neutral-900/90 shadow-sm hover:shadow-md transition-all duration-300 group"
            >
              <div>
                {/* Icon & Index header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-neutral-100 dark:bg-neutral-850 border border-neutral-200 dark:border-neutral-750 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500">
                    0{index + 1}
                  </span>
                </div>

                {/* Service Title */}
                <h3 className="text-lg font-bold font-display text-neutral-950 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors">
                  {service.title[language]}
                </h3>

                {/* Description */}
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal">
                  {service.shortDescription[language]}
                </p>
              </div>

              {/* Service Detail Trigger Button per US-F2 */}
              <div className="mt-6 pt-5 border-t border-neutral-100 dark:border-neutral-800/70">
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="w-full inline-flex items-center justify-between text-xs font-semibold text-neutral-700 dark:text-neutral-300 group-hover:text-blue-600 dark:group-hover:text-white py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                >
                  <span className="group-hover:translate-x-0.5 transition-transform">
                    {t.viewDetails[language]}
                  </span>
                  <ArrowRight className="w-4 h-4 text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* US-F2 Service Detail Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 dark:bg-neutral-950/80 backdrop-blur-md animate-in fade-in"
        >
          <div
            className="w-full max-w-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            tabIndex={-1}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-neutral-200 dark:border-neutral-800 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center shrink-0">
                  {getIcon(selectedService.iconName)}
                </div>
                <div>
                  <h3 id="service-modal-title" className="text-xl font-bold font-display text-neutral-950 dark:text-white">
                    {selectedService.title[language]}
                  </h3>
                  <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">Tech Titans Service Specification</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="p-2 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white rounded-lg bg-neutral-100 dark:bg-neutral-800 min-h-[40px] min-w-[40px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-6 pt-5">
              <div>
                <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal">
                  {selectedService.fullDescription[language]}
                </p>
              </div>

              {/* Deliverables */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3 flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{t.deliverablesLabel[language]}</span>
                </h4>
                <ul className="space-y-2 text-sm text-neutral-800 dark:text-neutral-200">
                  {selectedService.deliverables[language].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 mt-2 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Real-World Examples */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-3 flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>{t.examplesLabel[language]}</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedService.realWorldExamples[language].map((ex, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-700 dark:text-neutral-300"
                    >
                      {ex}
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">
                  {t.techLabel[language]}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedService.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action trigger in modal */}
              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-4 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white bg-neutral-100 dark:bg-neutral-800 rounded-xl min-h-[40px]"
                >
                  {t.closeModal[language]}
                </button>
                <a
                  href="#contact"
                  onClick={() => setSelectedService(null)}
                  className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl min-h-[40px] inline-flex items-center gap-1.5 shadow-sm"
                >
                  <span>{language === 'ka' ? 'მოითხოვეთ შეფასება' : 'Request Estimate'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
