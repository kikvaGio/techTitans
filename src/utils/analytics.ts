/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnalyticsEvent, Language } from '../types';

declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
  }
}

const STORAGE_KEY = 'techtitans_analytics_events';
const listeners: Array<(event: AnalyticsEvent) => void> = [];

export function getRecordedEvents(): AnalyticsEvent[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function subscribeToAnalytics(callback: (event: AnalyticsEvent) => void) {
  listeners.push(callback);
  return () => {
    const idx = listeners.indexOf(callback);
    if (idx !== -1) listeners.splice(idx, 1);
  };
}

export function trackEvent(
  name: AnalyticsEvent['name'],
  params?: Record<string, any>
): AnalyticsEvent {
  const event: AnalyticsEvent = {
    id: `evt_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    timestamp: new Date().toISOString(),
    name,
    params,
  };

  // 1. Dispatch to GA4 / GTM dataLayer if present
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: name,
      ...params,
      event_timestamp: event.timestamp,
    });
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, params);
    }
  }

  // 2. Persist locally for QA & audit verification
  try {
    const existing = getRecordedEvents();
    const updated = [event, ...existing].slice(0, 50); // keep last 50
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.warn('Could not save analytics event to localStorage:', err);
  }

  // 3. Notify UI subscribers
  listeners.forEach((listener) => {
    try {
      listener(event);
    } catch (e) {
      console.error('Analytics listener error:', e);
    }
  });

  return event;
}

export const analytics = {
  trackHeaderCta: () => trackEvent('header_cta_click', { location: 'header' }),
  trackHeroCta: () => trackEvent('hero_cta_click', { location: 'hero_primary_action' }),
  trackLanguageSwitch: (newLang: Language) =>
    trackEvent('language_switch', { target_language: newLang }),
  trackFormStart: () => trackEvent('form_start', { form_id: 'inquiry_lead_form' }),
  trackFormSuccess: (data: { emailDomain: string; hasCompany: boolean; language: Language }) =>
    trackEvent('form_submit_success', {
      conversion: true,
      category: 'lead_generation',
      ...data,
    }),
  trackFormError: (errorMessage: string) =>
    trackEvent('form_submit_error', { error: errorMessage }),
};
