/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Language } from '../types';
import { UI_TRANSLATIONS } from '../content/data';
import { X, ShieldCheck, Lock, FileText } from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({
  isOpen,
  onClose,
  language,
}) => {
  if (!isOpen) return null;
  const t = UI_TRANSLATIONS.privacyModal;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/60 dark:bg-neutral-950/85 backdrop-blur-md animate-in fade-in"
    >
      <div
        className="w-full max-w-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative max-h-[85vh] overflow-y-auto"
        tabIndex={-1}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between pb-4 border-b border-neutral-200 dark:border-neutral-800 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 id="privacy-modal-title" className="text-xl font-bold font-display text-neutral-950 dark:text-white">
                {t.title[language]}
              </h2>
              <span className="text-xs text-neutral-500 dark:text-neutral-400 font-mono">
                {t.lastUpdated[language]}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white rounded-xl bg-neutral-100 dark:bg-neutral-800 min-h-[40px] min-w-[40px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            aria-label="Close privacy policy"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="pt-6 space-y-6 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-normal">
          {language === 'ka' ? (
            <>
              <div>
                <h3 className="text-base font-bold text-neutral-950 dark:text-white mb-2 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  1. ზოგადი დებულებები
                </h3>
                <p>
                  წინამდებარე კონფიდენციალურობის პოლიტიკა განსაზღვრავს Tech Titans-ის მიერ ვებ-გვერდის ვიზიტორებისა და კლიენტების პერსონალური მონაცემების დამუშავების წესებს, საქართველოს კანონის „პერსონალურ მონაცემთა დაცვის შესახებ“ შესაბამისად.
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold text-neutral-950 dark:text-white mb-2 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  2. რა მონაცემებს ვაგროვებთ
                </h3>
                <p>
                  საკონტაქტო ფორმის შევსებისას ჩვენ ვაგროვებთ თქვენ მიერ ნებაყოფლობით მოწოდებულ ინფორმაციას: სახელსა და გვარს, ელ-ფოსტის მისამართს, ტელეფონის ნომერს, კომპანიის სახელს, კომპანიის ზომას და მოთხოვნის კომენტარს, აგრეთვე თანხმობის დაფიქსირების დროს (Timestamp).
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold text-neutral-950 dark:text-white mb-2">3. მონაცემთა დამუშავების მიზანი</h3>
                <p>
                  მონაცემები გამოიყენება მხოლოდ თქვენს პროექტთან დაკავშირებით უკუკავშირის დასამყარებლად, უფასო საინჟინრო კონსულტაციის გასაწევად და კომერციული წინადადების მოსამზადებლად. Tech Titans არასდროს გადასცემს ან ყიდის თქვენს მონაცემებს მესამე პირებზე.
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold text-neutral-950 dark:text-white mb-2">4. მონაცემთა უსაფრთხოება და შენახვის ვადა</h3>
                <p>
                  მონაცემები ინახება დაცულ დაშიფრულ გარემოში და იშლება კომუნიკაციის დასრულებიდან ან თქვენი მოთხოვნისთანავე. თქვენ გაქვთ უფლება ნებისმიერ დროს მოითხოვოთ თქვენი მონაცემების გასწორება ან წაშლა ელ-ფოსტაზე: inbox@techtitans.ge.
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h3 className="text-base font-bold text-neutral-950 dark:text-white mb-2 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  1. Overview & General Provisions
                </h3>
                <p>
                  This Privacy Policy describes how Tech Titans collects, uses, and safeguards the personal and company data provided by visitors and prospective clients in accordance with applicable Georgian and international data protection regulations.
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold text-neutral-950 dark:text-white mb-2 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  2. Information We Collect
                </h3>
                <p>
                  When you submit an inquiry through our contact form, we collect the information voluntarily submitted: your full name, email address, phone number, company name, employee scale, message description, and timestamp of your explicit consent.
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold text-neutral-950 dark:text-white mb-2">3. Purpose of Processing</h3>
                <p>
                  We process this information solely to respond to your inquiry, perform an initial technical scoping consultation, and prepare tailored engineering proposals. We never sell, rent, or distribute client contact data to third parties.
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold text-neutral-950 dark:text-white mb-2">4. Security & Your Rights</h3>
                <p>
                  All lead data is encrypted in transit and at rest. You retain full rights to inspect, update, or request permanent deletion of your data at any time by contacting us directly at inbox@techtitans.ge.
                </p>
              </div>
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="pt-6 mt-6 border-t border-neutral-200 dark:border-neutral-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl min-h-[40px] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 shadow-sm"
          >
            {t.close[language]}
          </button>
        </div>
      </div>
    </div>
  );
};
