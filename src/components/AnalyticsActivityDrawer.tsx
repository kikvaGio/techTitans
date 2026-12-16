/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnalyticsEvent, Language } from '../types';
import { getRecordedEvents, subscribeToAnalytics } from '../utils/analytics';
import { X, Activity, BarChart2, CheckCircle2 } from 'lucide-react';

interface AnalyticsActivityDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const AnalyticsActivityDrawer: React.FC<AnalyticsActivityDrawerProps> = ({
  isOpen,
  onClose,
  language,
}) => {
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);

  useEffect(() => {
    setEvents(getRecordedEvents());
    const unsubscribe = subscribeToAnalytics((newEvent) => {
      setEvents((prev) => [newEvent, ...prev]);
    });
    return unsubscribe;
  }, []);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="analytics-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 dark:bg-neutral-950/85 backdrop-blur-md animate-in fade-in"
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-2xl relative max-h-[85vh] flex flex-col text-neutral-900 dark:text-neutral-100"
        tabIndex={-1}
      >
        <div className="flex items-center justify-between pb-4 border-b border-neutral-200 dark:border-neutral-800 gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
              <BarChart2 className="w-5 h-5" />
            </div>
            <div>
              <h2 id="analytics-modal-title" className="text-xl font-bold font-display text-neutral-950 dark:text-white">
                Live Analytics Stream (US-L2)
              </h2>
              <span className="text-xs text-neutral-500 dark:text-neutral-400">
                GA4 / Event Dispatcher & Conversion Verification
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white rounded-lg bg-neutral-100 dark:bg-neutral-800 min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label="Close analytics monitor"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Info notice */}
        <div className="py-3 px-4 rounded-xl bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-700 dark:text-neutral-300 my-4 shrink-0">
          Tracking active for: <code className="text-blue-600 dark:text-blue-400 font-mono">header_cta_click</code>,{' '}
          <code className="text-blue-600 dark:text-blue-400 font-mono">hero_cta_click</code>,{' '}
          <code className="text-blue-600 dark:text-blue-400 font-mono">language_switch</code>,{' '}
          <code className="text-blue-600 dark:text-blue-400 font-mono">form_start</code>, and{' '}
          <code className="text-emerald-600 dark:text-emerald-400 font-mono font-semibold">form_submit_success</code> (Conversion).
        </div>

        {/* Events list */}
        <div className="overflow-y-auto flex-1 space-y-2 pr-1">
          {events.length === 0 ? (
            <div className="py-12 text-center text-neutral-500 text-sm">
              No analytics events triggered yet. Interact with the page to trigger events!
            </div>
          ) : (
            events.map((evt) => {
              const isConversion = evt.name === 'form_submit_success';
              return (
                <div
                  key={evt.id}
                  className={`p-3 rounded-xl border text-xs flex items-start justify-between gap-3 ${
                    isConversion
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800/80 text-emerald-900 dark:text-emerald-200'
                      : 'bg-neutral-50 dark:bg-neutral-950 border-neutral-200 dark:border-neutral-850 text-neutral-800 dark:text-neutral-300'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      {isConversion ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      ) : (
                        <Activity className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      )}
                      <span className="font-mono font-bold text-neutral-950 dark:text-white">{evt.name}</span>
                      {isConversion && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-mono uppercase font-semibold">
                          Conversion Goal
                        </span>
                      )}
                    </div>
                    {evt.params && (
                      <div className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400 pl-6">
                        {JSON.stringify(evt.params)}
                      </div>
                    )}
                  </div>

                  <span className="font-mono text-[10px] text-neutral-400 dark:text-neutral-500 shrink-0">
                    {new Date(evt.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
