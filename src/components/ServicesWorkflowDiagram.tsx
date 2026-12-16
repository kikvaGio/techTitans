/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Language } from '../types';
import {
  Smartphone,
  Cpu,
  Zap,
  TrendingUp,
  Building2,
  ArrowRight,
  CheckCircle2,
  XCircle,
  FileText,
  Database,
  Layers,
  Sparkles,
  ShieldCheck,
  Clock,
  Gauge,
  PhoneCall,
} from 'lucide-react';

interface ServicesWorkflowDiagramProps {
  language: Language;
}

type ServiceKey = 'apps' | 'ai' | 'automation' | 'strategy';

interface ServiceVisualDetail {
  key: ServiceKey;
  icon: React.ReactNode;
  badge: { ka: string; en: string };
  title: { ka: string; en: string };
  tagline: { ka: string; en: string };
  headline: { ka: string; en: string };
  nonTechExplanation: { ka: string; en: string };
  before: { ka: string; en: string };
  after: { ka: string; en: string };
  metrics: { value: string; label: { ka: string; en: string } }[];
  visualMockupType: 'app' | 'ai' | 'automation' | 'strategy';
}

const SERVICES_VISUAL_DATA: ServiceVisualDetail[] = [
  {
    key: 'apps',
    icon: <Smartphone className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
    badge: { ka: 'მობილური & ვები', en: 'Mobile & Web' },
    title: { ka: 'ვებ და მობილური აპლიკაციები', en: 'Web & Mobile Apps' },
    tagline: {
      ka: 'თქვენი ბიზნესი მომხმარებლის ეკრანზე',
      en: 'Your business right in your customer’s hands',
    },
    headline: {
      ka: 'მზა აპლიკაციები iOS, Android და ვებ პლატფორმებისთვის',
      en: 'Production-ready apps on iOS, Android and the Web',
    },
    nonTechExplanation: {
      ka: 'ჩვენ ვქმნით სწრაფ, თანამედროვე აპლიკაციებს, საიდანაც თქვენი მომხმარებლები მარტივად ყიდულობენ, იღებენ მომსახურებას და გიკავშირდებიან ნებისმიერ დროს.',
      en: 'We build blazingly fast, modern apps where your customers effortlessly purchase, order services, and engage with your brand 24/7.',
    },
    before: {
      ka: 'ნელი ვებსაიტი, დაკარგული მომხმარებლები და არასტაბილური სისტემა',
      en: 'Clunky website, lost mobile conversions, and frequent crashes',
    },
    after: {
      ka: 'ელვისებური აპლიკაცია App Store & Google Play-ზე, მზად მილიონობით ვიზიტორისთვის',
      en: 'Ultra-fast native apps on App Store & Google Play, built for millions of users',
    },
    metrics: [
      { value: '< 0.4s', label: { ka: 'გვერდის ჩატვირთვა', en: 'Page load time' } },
      { value: '100%', label: { ka: 'მობილურზე მორგებული', en: 'Mobile optimized' } },
      { value: '99.9%', label: { ka: 'სისტემის სტაბილურობა', en: 'Uptime SLA' } },
    ],
    visualMockupType: 'app',
  },
  {
    key: 'ai',
    icon: <Cpu className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
    badge: { ka: 'ხელოვნური ინტელექტი', en: 'Applied AI' },
    title: { ka: 'AI & ჭკვიანი გადაწყვეტილებები', en: 'AI & Machine Learning' },
    tagline: {
      ka: 'ხელოვნური ინტელექტი, რომელიც რეალურ საქმეს აკეთებს',
      en: 'Practical AI that automates actual daily operations',
    },
    headline: {
      ka: 'დოკუმენტების ავტომატური ანალიზი და ჭკვიანი ასისტენტები',
      en: 'Automated document processing & intelligent business assistants',
    },
    nonTechExplanation: {
      ka: 'ხელოვნური ინტელექტი წამებში კითხულობს ზედნადებებს, ინვოისებსა და ხელშეკრულებებს, პასუხობს კლიენტების კითხვებს და ათავისუფლებს თქვენს თანამშრომლებს რუტინისგან.',
      en: 'Applied AI extracts data from invoices and contracts in seconds, answers customer inquiries intelligently, and eliminates repetitive manual paperwork.',
    },
    before: {
      ka: 'თანამშრომლები საათობით ხელით კრეფენ ინვოისებსა და მონაცემებს',
      en: 'Staff wasting countless hours manually retyping paperwork into computers',
    },
    after: {
      ka: 'AI წამში აციფრულებს დოკუმენტს და გადასცემს ბუღალტერიას ნულოვანი შეცდომით',
      en: 'AI extracts, validates, and syncs paperwork to accounting in 1 second with 0 errors',
    },
    metrics: [
      { value: '85%', label: { ka: 'დაზოგილი სამუშაო დრო', en: 'Time saved on admin' } },
      { value: '1.2s', label: { ka: 'დოკუმენტის დამუშავება', en: 'Doc scan speed' } },
      { value: '24/7', label: { ka: 'უწყვეტი ავტომატური რეჟიმი', en: 'Continuous processing' } },
    ],
    visualMockupType: 'ai',
  },
  {
    key: 'automation',
    icon: <Zap className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
    badge: { ka: 'ავტომატიზაცია', en: 'Automation' },
    title: { ka: 'პროცესების ავტომატიზაცია', en: 'Process Automation' },
    tagline: {
      ka: 'ყველა სისტემა ერთმანეთთან სრულ ჰარმონიაში',
      en: 'All your disconnected software synced seamlessly',
    },
    headline: {
      ka: 'საწყობის, ბუღალტერიის, გაყიდვებისა და სალაროების ინტეგრაცია',
      en: 'Integrated ERP, inventory, CRM, and fiscal registers',
    },
    nonTechExplanation: {
      ka: 'ჩვენ ვაკავშირებთ თქვენს საწყობს, მაღაზიებს, ონლაინ გაყიდვებსა და ფისკალურ აპარატებს (GSN, ექსელი, ბანკები). მონაცემები მოძრაობს ავტომატურად, ხელით შეყვანის გარეშე.',
      en: 'We connect your warehouse stock, retail stores, e-commerce, and fiscal equipment (GSN, ERPs, banks). Information updates instantly without manual copying.',
    },
    before: {
      ka: '10 სხვადასხვა ექსელის ფაილი, ხელით დაშვებული შეცდომები და ნაშთების არევა',
      en: 'Mismatched Excel sheets, human data-entry mistakes, and inventory discrepancies',
    },
    after: {
      ka: 'ერთიანი ავტომატური ნაკადი — 1 გაყიდვა მყისიერად აახლებს საწყობსა და ფინანსებს',
      en: 'Unified automated flow — 1 transaction instantly updates inventory and finance',
    },
    metrics: [
      { value: '0', label: { ka: 'ხელით შეყვანის შეცდომა', en: 'Manual entry errors' } },
      { value: 'Instant', label: { ka: 'ნაშთების განახლება', en: 'Inventory sync' } },
      { value: '100%', label: { ka: 'ფისკალური სიზუსტე', en: 'Fiscal compliance' } },
    ],
    visualMockupType: 'automation',
  },
  {
    key: 'strategy',
    icon: <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
    badge: { ka: 'სტრატეგია & CTO', en: 'Strategy & Scale' },
    title: { ka: 'გაციფრულების სტრატეგია', en: 'Digital Strategy' },
    tagline: {
      ka: 'გამოცდილი CTO და ტექნოლოგიური საგზაო რუკა',
      en: 'Senior CTO expertise & structured architectural roadmap',
    },
    headline: {
      ka: 'ზუსტი გეგმა, თუ როგორ აქციოთ ტექნოლოგია შემოსავლის წყაროდ',
      en: 'Strategic roadmap to transform technology into measurable revenue',
    },
    nonTechExplanation: {
      ka: 'თქვენ არ გჭირდებათ ტექნიკური დეტალების ცოდნა. ჩვენ შევისწავლით თქვენს ბიზნესს და დაგიწერთ მკაფიო გეგმას: რა უნდა გაკეთდეს პირველ რიგში, რა დაჯდება და რა მოგებას მოიტანს.',
      en: 'You don’t need to be a technical expert. We evaluate your business and give you a crystal-clear roadmap: what to build first, exact timelines, and expected ROI.',
    },
    before: {
      ka: 'ქაოსური IT ხარჯები, არასწორად შერჩეული პროგრამები და დაკარგული ინვესტიცია',
      en: 'Wasted tech spend on wrong tools and directionless IT projects',
    },
    after: {
      ka: 'მკაფიო პრიორიტეტები, 2-კვირიანი შედეგები და გარანტირებული მასშტაბირება',
      en: 'Strict business priorities, bi-weekly tangible demos, and assured scalability',
    },
    metrics: [
      { value: '3x', label: { ka: 'სწრაფი გაშვება ბაზარზე', en: 'Faster time to market' } },
      { value: '2 კვირა', label: { ka: 'სატესტო ვერსიამდე', en: 'To first live demo' } },
      { value: 'ROI', label: { ka: 'გაზომვადი მოგება', en: 'Clear return on investment' } },
    ],
    visualMockupType: 'strategy',
  },
];

export const ServicesWorkflowDiagram: React.FC<ServicesWorkflowDiagramProps> = ({ language }) => {
  const [activeServiceKey, setActiveServiceKey] = useState<ServiceKey>('apps');

  const activeService =
    SERVICES_VISUAL_DATA.find((s) => s.key === activeServiceKey) || SERVICES_VISUAL_DATA[0];

  return (
    <div className="mb-6 bg-white dark:bg-neutral-900/70 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-4 sm:p-6 lg:p-7 shadow-lg dark:shadow-2xl transition-all">
      
      {/* Visual Header with Clear Non-Tech Value Proposition */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-4 border-b border-neutral-200 dark:border-neutral-800">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">
            <Sparkles className="w-4 h-4" />
            <span>
              {language === 'ka'
                ? 'როგორ მუშაობს პარტნიორობა (1-წამიანი მიმოხილვა)'
                : 'How Partnership Works (1-Second Overview)'}
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold font-display text-neutral-950 dark:text-white tracking-tight">
            {language === 'ka'
              ? 'თქვენ გვიკავშირდებით → თქვენი კომპანია იღებს სრულ საინჟინრო ძალას'
              : 'You Contact Us → Your Company Unlocks Full Engineering Velocity'}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300">
            {language === 'ka'
              ? 'არ გჭირდებათ ტექნიკური ენის ცოდნა. დააკლიკეთ ქვემოთ მოცემულ სერვისებს და ნახეთ, რა კონკრეტულ შედეგს იღებს თქვენი ბიზნესი.'
              : 'No technical jargon required. Click any service below to see the exact transformation delivered to your business.'}
          </p>
        </div>

        {/* Quick CTA to jump right to Contact */}
        <div className="shrink-0">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/20 transition-all min-h-[38px]"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>
              {language === 'ka' ? 'დაგვიკავშირდით პირდაპირ' : 'Get in Touch Directly'}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* STAGE 1, 2, 3: THE HIGH-LEVEL PIPELINE FLOW (Understood in 1 second) */}
      <div className="py-3 sm:py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          
          {/* STEP 1: Your Business */}
          <div className="lg:col-span-3 flex flex-col">
            <h1 className="text-lg sm:text-xl font-bold font-display text-neutral-950 dark:text-white tracking-tight mb-2.5 px-1">
              {language === 'ka' ? 'თქვენი კომპანია' : 'Your Company'}
            </h1>
            <div className="flex-1 rounded-2xl bg-neutral-50 dark:bg-neutral-950/70 border border-neutral-200 dark:border-neutral-800 p-5 relative overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
                  {language === 'ka' ? 'ნაბიჯი 1' : 'Step 1'}
                </span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300">
                  {language === 'ka' ? 'საწყისი' : 'Origin'}
                </span>
              </div>

              <div className="flex items-center gap-3 mb-2.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-neutral-950 dark:text-white">
                    {language === 'ka' ? 'თქვენი კომპანია' : 'Your Company'}
                  </h4>
                  <p className="text-xs text-neutral-500">
                    {language === 'ka' ? 'იდეა ან გამოწვევა' : 'Idea or Bottleneck'}
                  </p>
                </div>
              </div>

              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {language === 'ka'
                  ? 'გაქვთ ხელით პროცესები, გჭირდებათ ახალი აპლიკაცია ან სისტემების გაერთიანება.'
                  : 'You have manual tasks, need a new mobile app, or want to modernize legacy workflows.'}
              </p>

              <div className="mt-3 pt-3 border-t border-neutral-200 dark:border-neutral-800/80 flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400">
                <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400" />
                <span>{language === 'ka' ? '1 მოთხოვნა = საქმე დაიწყო' : '1 Message starts the process'}</span>
              </div>
            </div>
          </div>

          {/* CONNECTOR 1: Flow to Tech Titans */}
          <div className="lg:col-span-1 flex flex-col items-center justify-center py-2 lg:py-0 lg:pt-8">
            <div className="hidden lg:flex items-center justify-center w-full">
              <div className="h-0.5 flex-1 bg-gradient-to-r from-blue-500 to-indigo-500 relative">
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-blue-500" />
              </div>
            </div>
            <div className="flex lg:hidden items-center justify-center h-8">
              <div className="w-0.5 h-full bg-gradient-to-b from-blue-500 to-indigo-500 relative">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-blue-500" />
              </div>
            </div>
          </div>

          {/* STEP 2: Tech Titans Core Engine */}
          <div className="lg:col-span-4 flex flex-col">
            <h1 className="text-lg sm:text-xl font-bold font-display text-neutral-950 dark:text-white tracking-tight mb-2.5 px-1">
              {language === 'ka' ? 'Tech Titan კომპანია' : 'Tech Titan company'}
            </h1>
            <div className="flex-1 rounded-2xl bg-neutral-900 text-white dark:bg-neutral-950 border border-neutral-750 dark:border-neutral-800 p-5 shadow-md relative overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono font-semibold text-neutral-400 uppercase tracking-wider">
                  {language === 'ka' ? 'ნაბიჯი 2' : 'Step 2'}
                </span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-white/10 text-emerald-300 border border-emerald-500/30">
                  {language === 'ka' ? 'სრული ძალა' : 'Full Power'}
                </span>
              </div>

              <div className="flex items-center gap-3 mb-2.5">
                <div className="w-10 h-10 rounded-xl overflow-hidden bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                  <img
                    src="/src/assets/images/brand_tech_titans_icon_1795964170677.jpg"
                    alt="Tech Titans Logo"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Tech Titans Engine</h4>
                  <p className="text-xs text-neutral-400">
                    {language === 'ka' ? 'თქვენი საინჟინრო გუნდი' : 'Your Dedicated Tech Team'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-neutral-300 mt-2">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span>Senior Engineers</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>2-Week Sprints</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Gauge className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>High Performance</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span>100% Tested QA</span>
                </div>
              </div>
            </div>
          </div>

          {/* CONNECTOR 2: Flow to Deliverables */}
          <div className="lg:col-span-1 flex flex-col items-center justify-center py-2 lg:py-0 lg:pt-8">
            <div className="hidden lg:flex items-center justify-center w-full">
              <div className="h-0.5 flex-1 bg-gradient-to-r from-indigo-500 to-emerald-500 relative">
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-emerald-500" />
              </div>
            </div>
            <div className="flex lg:hidden items-center justify-center h-8">
              <div className="w-0.5 h-full bg-gradient-to-b from-indigo-500 to-emerald-500 relative">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-emerald-500" />
              </div>
            </div>
          </div>

          {/* STEP 3: What Your Business Receives */}
          <div className="lg:col-span-3 flex flex-col">
            <h1 className="text-lg sm:text-xl font-bold font-display text-neutral-950 dark:text-white tracking-tight mb-2.5 px-1">
              {language === 'ka' ? 'თქვენი გაუმჯობესებული კომპანია' : 'Your improved company'}
            </h1>
            <div className="flex-1 rounded-2xl bg-neutral-50 dark:bg-neutral-950/70 border border-neutral-200 dark:border-neutral-800 p-5 relative overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
                  {language === 'ka' ? 'ნაბიჯი 3' : 'Step 3'}
                </span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300">
                  {language === 'ka' ? 'შედეგი' : 'Outcome'}
                </span>
              </div>

              <div className="flex items-center gap-3 mb-2.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center shrink-0">
                  <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-neutral-950 dark:text-white">
                    {language === 'ka' ? 'მზა ციფრული სისტემა' : 'Live Digital System'}
                  </h4>
                  <p className="text-xs text-neutral-500">
                    {language === 'ka' ? 'ზრდა & მოგება' : 'Revenue & Growth'}
                  </p>
                </div>
              </div>

              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {language === 'ka'
                  ? 'თქვენი კომპანია იღებს გამართულ, მომუშავე პროგრამას, რომელიც ზოგავს დროს და ზრდის გაყიდვებს.'
                  : 'Your company launches reliable software that saves hundreds of work hours and unlocks new revenue.'}
              </p>

              <div className="mt-3 pt-3 border-t border-neutral-200 dark:border-neutral-800/80 flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{language === 'ka' ? '3x უფრო სწრაფად ბაზარზე' : '3x Faster time to launch'}</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* INTERACTIVE SELECTOR: Click any service to explore what your company gets */}
      <div className="mt-2 pt-3 border-t border-neutral-200 dark:border-neutral-800">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-200 uppercase tracking-wider">
            {language === 'ka'
              ? 'აირჩიეთ სერვისი დეტალური ვიზუალიზაციის სანახავად:'
              : 'Select a service to inspect the visual transformation:'}
          </span>
          <span className="text-[11px] font-mono text-neutral-500">
            {language === 'ka' ? 'ინტერაქტიული რეჟიმი' : 'Interactive Mode'}
          </span>
        </div>

        {/* 4 Interactive Service Tabs (Buttons) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5" role="tablist">
          {SERVICES_VISUAL_DATA.map((service) => {
            const isActive = activeServiceKey === service.key;
            return (
              <button
                key={service.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveServiceKey(service.key)}
                className={`p-3 sm:p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between min-h-[78px] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isActive
                    ? 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-500 text-neutral-950 dark:text-white shadow-md shadow-blue-500/10'
                    : 'bg-white dark:bg-neutral-950/40 border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:border-neutral-300 dark:hover:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-900/40'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1.5">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400'
                    }`}
                  >
                    {service.icon}
                  </div>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse" />
                  )}
                </div>

                <div>
                  <h5 className="text-xs sm:text-sm font-bold font-display leading-tight">
                    {service.title[language]}
                  </h5>
                  <p className="text-[10px] text-neutral-500 mt-0.5 line-clamp-1">
                    {service.badge[language]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* DETAILED TRANSFORMATION PANEL: Visualizing What Your Company Gets */}
        <div className="mt-4 rounded-2xl bg-neutral-50 dark:bg-neutral-950/80 border border-neutral-200 dark:border-neutral-800 p-4 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Non-Tech Explanation & Before/After */}
            <div className="lg:col-span-7 space-y-6">
              
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                  <span>{activeService.tagline[language]}</span>
                </div>
                <h4 className="text-lg sm:text-2xl font-bold font-display text-neutral-950 dark:text-white">
                  {activeService.headline[language]}
                </h4>
                <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal">
                  {activeService.nonTechExplanation[language]}
                </p>
              </div>

              {/* Before vs After Visual Comparison (Non-tech clarity) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {/* Traditional / Without Tech Titans */}
                <div className="p-4 rounded-xl bg-red-50/70 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-red-700 dark:text-red-400">
                    <XCircle className="w-4 h-4 shrink-0" />
                    <span>
                      {language === 'ka' ? 'ჩვენს გარეშე (ძველი წესით)' : 'Without Us (Manual Old Way)'}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    {activeService.before[language]}
                  </p>
                </div>

                {/* With Tech Titans Delivery */}
                <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      {language === 'ka' ? 'Tech Titans-თან (მზა შედეგი)' : 'With Tech Titans (Delivered Result)'}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    {activeService.after[language]}
                  </p>
                </div>
              </div>

              {/* 3 Non-Tech Key Metric Badges */}
              <div className="grid grid-cols-3 gap-3 pt-1">
                {activeService.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-center"
                  >
                    <div className="text-lg sm:text-xl font-bold font-display text-blue-600 dark:text-blue-400 tabular-nums">
                      {m.value}
                    </div>
                    <div className="text-[11px] text-neutral-500 font-medium mt-0.5">
                      {m.label[language]}
                    </div>
                  </div>
                ))}
              </div>

            </div>

            {/* Right Column: Visual Diagram / Mockup Representation */}
            <div className="lg:col-span-5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-5 sm:p-6 shadow-sm">
              
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-neutral-100 dark:border-neutral-800 text-xs">
                <span className="font-semibold text-neutral-950 dark:text-white flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>
                    {language === 'ka' ? 'სისტემის ვიზუალური მოდელი' : 'Visual System Architecture'}
                  </span>
                </span>
                <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                  LIVE READY
                </span>
              </div>

              {/* Dynamic Diagram Visual based on chosen service */}
              {activeService.visualMockupType === 'app' && (
                <div className="space-y-3.5">
                  <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 text-xs text-neutral-700 dark:text-neutral-300">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-blue-700 dark:text-blue-300">
                        {language === 'ka' ? 'მობილური ეკრანის სიმულაცია' : 'Mobile Interface Preview'}
                      </span>
                      <span className="text-[10px] text-neutral-400">iOS & Android</span>
                    </div>
                    <div className="space-y-2">
                      <div className="p-2.5 rounded-lg bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                        <span className="font-medium text-[11px]">🛒 ონლაინ შეკვეთა</span>
                        <span className="text-[10px] text-emerald-600 font-mono font-bold">წარმატებული</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                        <span className="font-medium text-[11px]">⚡ მყისიერი შეტყობინება</span>
                        <span className="text-[10px] text-blue-600 font-mono font-bold">0.1s Push</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-[11px] text-neutral-600 dark:text-neutral-400">
                    💡{' '}
                    <strong className="text-neutral-900 dark:text-white">
                      {language === 'ka' ? 'რას ნიშნავს თქვენთვის:' : 'What this means:'}
                    </strong>{' '}
                    {language === 'ka'
                      ? 'მომხმარებელი ტელეფონით პირდაპირ თქვენთან ყიდულობს, კონკურენტებთან წასვლის გარეშე.'
                      : 'Customers purchase right inside your custom app, never losing attention to competitors.'}
                  </div>
                </div>
              )}

              {activeService.visualMockupType === 'ai' && (
                <div className="space-y-3.5">
                  <div className="p-4 rounded-xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-100 dark:border-purple-900/30 text-xs">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-purple-700 dark:text-purple-300">
                        {language === 'ka' ? 'AI ნაკადი: ფაილიდან ბაზამდე' : 'AI Pipeline: File to Database'}
                      </span>
                      <span className="text-[10px] text-neutral-400">Auto OCR</span>
                    </div>

                    <div className="space-y-2">
                      <div className="p-2 rounded-lg bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-neutral-500 shrink-0" />
                        <span className="text-[11px] text-neutral-800 dark:text-neutral-200 flex-1 truncate">
                          ინვოისი_2026_PDF (15 გვერდი)
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                      </div>
                      <div className="p-2 rounded-lg bg-purple-600 text-white flex items-center justify-between text-[11px]">
                        <span>🧠 Tech Titans AI ანალიზატორი</span>
                        <span className="font-mono text-[10px] font-bold">1.2 წამი</span>
                      </div>
                      <div className="p-2 rounded-lg bg-white dark:bg-neutral-950 border border-emerald-500/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-between text-[11px]">
                        <span>✓ ბუღალტერიაში შეტანილია</span>
                        <span className="font-mono text-[10px] font-bold">100% ზუსტი</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-[11px] text-neutral-600 dark:text-neutral-400">
                    💡{' '}
                    <strong className="text-neutral-900 dark:text-white">
                      {language === 'ka' ? 'რას ნიშნავს თქვენთვის:' : 'What this means:'}
                    </strong>{' '}
                    {language === 'ka'
                      ? 'თანამშრომლებს აღარ უწევთ საათობით ცხრილებში ციფრების ხელით გადატანა.'
                      : 'Your staff never wastes another afternoon hand-copying numbers into finance tables.'}
                  </div>
                </div>
              )}

              {activeService.visualMockupType === 'automation' && (
                <div className="space-y-3.5">
                  <div className="p-4 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 text-xs">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-amber-700 dark:text-amber-300">
                        {language === 'ka' ? 'სისტემების პირდაპირი ხიდი' : 'Integrated Systems Bridge'}
                      </span>
                      <span className="text-[10px] text-emerald-600 font-mono font-bold">SYNCED</span>
                    </div>

                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                        <div className="p-2 rounded-lg bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-center">
                          <span className="text-neutral-500 block text-[10px]">საწყობი</span>
                          <span className="font-bold text-neutral-900 dark:text-white">ნაშთი: 142 ც</span>
                        </div>
                        <div className="p-2 rounded-lg bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-center">
                          <span className="text-neutral-500 block text-[10px]">GSN / სალარო</span>
                          <span className="font-bold text-emerald-600">ფისკალური ჩეკი</span>
                        </div>
                      </div>

                      <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-center text-[11px] font-semibold flex items-center justify-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>
                          {language === 'ka' ? 'ავტომატური სინქრონიზაცია 0 შეცდომით' : '100% Automatic Sync With 0 Errors'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-[11px] text-neutral-600 dark:text-neutral-400">
                    💡{' '}
                    <strong className="text-neutral-900 dark:text-white">
                      {language === 'ka' ? 'რას ნიშნავს თქვენთვის:' : 'What this means:'}
                    </strong>{' '}
                    {language === 'ka'
                      ? 'მაღაზიაში გაყიდული ნივთი საიტზეც მყისიერად ჩამოიწერება — აღარასდროს მოხდება ზედმეტი გაყიდვა.'
                      : 'An item sold in your store automatically updates web inventory — no overselling or confusion.'}
                  </div>
                </div>
              )}

              {activeService.visualMockupType === 'strategy' && (
                <div className="space-y-3.5">
                  <div className="p-4 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 text-xs">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                        {language === 'ka' ? 'ტექნოლოგიური საგზაო რუკა' : 'Execution Timeline'}
                      </span>
                      <span className="text-[10px] text-neutral-400">Agile Delivery</span>
                    </div>

                    <div className="space-y-2 text-[11px]">
                      <div className="p-2 rounded-lg bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                        <span>კვირა 1: აუდიტი & არქიტექტურა</span>
                        <span className="text-emerald-600 font-bold">100% უფასო</span>
                      </div>
                      <div className="p-2 rounded-lg bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                        <span>კვირა 2: პირველი პროტოტიპი</span>
                        <span className="text-blue-600 font-bold">დემო</span>
                      </div>
                      <div className="p-2 rounded-lg bg-emerald-600 text-white flex items-center justify-between font-semibold">
                        <span>კვირა 4: მზა სისტემის გაშვება</span>
                        <span className="font-mono text-[10px]">PRODUCTION</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-[11px] text-neutral-600 dark:text-neutral-400 space-y-1">
                    <div>
                      💡{' '}
                      <strong className="text-neutral-900 dark:text-white">
                        {language === 'ka' ? 'რას ნიშნავს ტრანსფორმაცია:' : 'What transformation means:'}
                      </strong>{' '}
                      {language === 'ka'
                        ? 'პროექტს ვმართავთ თქვენზე მორგებული მეთოდოლოგიებით: Agile (Scrum / Kanban), Waterfall ან Hybrid მოდელით.'
                        : 'We manage execution with proven methodologies: Agile (Scrum / Kanban), Waterfall, or Hybrid frameworks.'}
                    </div>
                  </div>
                </div>
              )}

              {/* Direct Action inside the visualizer */}
              <div className="mt-4 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                <a
                  href="#contact"
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-xs font-semibold hover:bg-neutral-800 dark:hover:bg-neutral-100 transition-colors min-h-[40px]"
                >
                  <span>
                    {language === 'ka'
                      ? `მოითხოვეთ ${activeService.title.ka} თქვენი ბიზნესისთვის`
                      : `Request ${activeService.title.en} For Your Business`}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
