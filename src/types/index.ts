/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'ka' | 'en';
export type Theme = 'light' | 'dark';

export interface StatItem {
  id: string;
  value: string;
  label: {
    ka: string;
    en: string;
  };
  highlight?: {
    ka: string;
    en: string;
  };
}

export interface PartnerEntry {
  id: string;
  name: string;
  type: 'company' | 'product' | 'inhouse';
  badgeColor?: string;
  accent: string;
  logoUrl?: string;
  url: string;
  domain: string;
}

export interface ServiceItem {
  id: string;
  title: {
    ka: string;
    en: string;
  };
  shortDescription: {
    ka: string;
    en: string;
  };
  fullDescription: {
    ka: string;
    en: string;
  };
  deliverables: {
    ka: string[];
    en: string[];
  };
  realWorldExamples: {
    ka: string[];
    en: string[];
  };
  techStack: string[];
  iconName: string;
}

export interface WorkStep {
  stepNumber: string;
  title: {
    ka: string;
    en: string;
  };
  description: {
    ka: string;
    en: string;
  };
  details: {
    ka: string;
    en: string;
  };
}

export interface WhyUsItem {
  id: string;
  title: {
    ka: string;
    en: string;
  };
  description: {
    ka: string;
    en: string;
  };
  iconName: string;
}

export interface InquiryFormData {
  fullName: string;
  email: string;
  phone?: string;
  companyName?: string;
  companySize?: string;
  comment: string;
  privacyConsent: boolean;
  honeypot?: string; // US-J5 anti-spam
}

export interface StoredInquiry {
  id: string;
  timestamp: string;
  language: Language;
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  companySize: string;
  comment: string;
  privacyConsentTimestamp: string;
  status: 'new' | 'reviewed' | 'contacted';
  userAgent?: string;
}

export interface AnalyticsEvent {
  id: string;
  timestamp: string;
  name: 'header_cta_click' | 'hero_cta_click' | 'language_switch' | 'form_start' | 'form_submit_success' | 'form_submit_error';
  params?: Record<string, any>;
}
