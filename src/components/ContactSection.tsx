/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { InquiryFormData, Language } from '../types';
import { UI_TRANSLATIONS } from '../content/data';
import { analytics } from '../utils/analytics';
import { submitInquiryEndpoint } from '../utils/inquiries';
import {
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Mail,
  MapPin,
  Clock,
  RotateCcw,
} from 'lucide-react';

interface ContactSectionProps {
  language: Language;
  onOpenPrivacyModal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  language,
  onOpenPrivacyModal,
}) => {
  const t = UI_TRANSLATIONS.contact;

  // Form state
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    companySize: '',
    comment: '',
    privacyConsent: true,
    honeypot: '',
  });

  // Validation errors
  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    comment?: string;
    privacyConsent?: string;
    server?: string;
  }>({});

  const [hasStarted, setHasStarted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [lastSubmittedId, setLastSubmittedId] = useState<string>('');

  const handleFocusOrChange = () => {
    if (!hasStarted) {
      setHasStarted(true);
      analytics.trackFormStart();
    }
  };

  const validate = (): boolean => {
    const newErrors: typeof errors = {};

    // 1. Full name validation (required, max 100)
    if (!formData.fullName.trim()) {
      newErrors.fullName = t.validation.nameRequired[language];
    } else if (formData.fullName.trim().length > 100) {
      newErrors.fullName = t.validation.nameTooLong[language];
    }

    // 2. Email validation (required, valid format)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!formData.email.trim()) {
      newErrors.email = t.validation.emailRequired[language];
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = t.validation.emailInvalid[language];
    }

    // 3. Comment validation (required, max 2000)
    if (!formData.comment.trim()) {
      newErrors.comment = t.validation.commentRequired[language];
    } else if (formData.comment.trim().length > 2000) {
      newErrors.comment = t.validation.commentTooLong[language];
    }

    // 4. Privacy consent (US-J6)
    if (!formData.privacyConsent) {
      newErrors.privacyConsent = t.validation.privacyRequired[language];
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      analytics.trackFormError('Client validation failed');
      return;
    }

    setIsSubmitting(true);
    setErrors((prev) => ({ ...prev, server: undefined }));

    try {
      const response = await submitInquiryEndpoint(formData, language);

      if (response.success) {
        setIsSuccess(true);
        const emailDomain = formData.email.split('@')[1] || 'unknown';
        analytics.trackFormSuccess({
          emailDomain,
          hasCompany: !!formData.companyName?.trim(),
          language,
        });
        setLastSubmittedId(`GT-${Date.now().toString().slice(-6)}`);
      } else {
        const errorMsg = response.error || t.error.description[language];
        setErrors((prev) => ({ ...prev, server: errorMsg }));
        analytics.trackFormError(errorMsg);
      }
    } catch (err: any) {
      const errorMsg = t.error.description[language];
      setErrors((prev) => ({ ...prev, server: errorMsg }));
      analytics.trackFormError(err?.message || 'Network exception');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      companyName: '',
      companySize: '',
      comment: '',
      privacyConsent: true,
      honeypot: '',
    });
    setErrors({});
    setIsSuccess(false);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-8 lg:py-12 bg-neutral-50 dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800/80 relative transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-6 sm:mb-8">
          <span className="text-xs font-semibold tracking-wider uppercase text-blue-600 dark:text-blue-400 block mb-2">
            {t.tag[language]}
          </span>
          <h2
            id="contact-heading"
            className="text-2xl sm:text-4xl font-bold font-display text-neutral-950 dark:text-white tracking-tight leading-tight text-balance"
          >
            {t.title[language]}
          </h2>
          <p className="mt-4 text-base text-neutral-600 dark:text-neutral-300 font-normal leading-relaxed">
            {t.subtitle[language]}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Form Container (7 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 sm:p-10 shadow-xl dark:shadow-2xl relative">
            
            {isSuccess ? (
              /* US-J3 Success State */
              <div
                role="status"
                aria-live="polite"
                className="py-10 text-center space-y-6 animate-in fade-in"
              >
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-bold font-display text-neutral-950 dark:text-white">
                    {t.success.title[language]}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300 max-w-md mx-auto leading-relaxed">
                    {t.success.description[language]}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-600 dark:text-neutral-400 max-w-sm mx-auto space-y-2">
                  <div className="flex items-center justify-between">
                    <span>{language === 'ka' ? 'განაცხადის ნომერი:' : 'Reference ID:'}</span>
                    <span className="font-mono text-neutral-950 dark:text-white font-bold">{lastSubmittedId}</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-neutral-200 dark:border-neutral-850">
                    <span>{language === 'ka' ? 'სტატუსი:' : 'Status:'}</span>
                    <span className="font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                      {language === 'ka' ? 'გადაცემულია ინჟინერთან' : 'Routed to Engineering Lead'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-750 rounded-xl transition-colors min-h-[42px]"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{t.success.sendAnother[language]}</span>
                  </button>
                </div>
              </div>
            ) : (
              /* US-J1 Contact Form */
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                
                {/* US-J5 Honeypot Bot Trap */}
                <div
                  aria-hidden="true"
                  style={{ display: 'none', position: 'absolute', left: '-9999px' }}
                >
                  <label htmlFor="website_url_check">Leave this empty</label>
                  <input
                    type="text"
                    id="website_url_check"
                    name="website_url_check"
                    tabIndex={-1}
                    value={formData.honeypot}
                    onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                    autoComplete="off"
                  />
                </div>

                {/* Server Error Alert */}
                {errors.server && (
                  <div
                    role="alert"
                    className="p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/80 text-red-700 dark:text-red-300 text-xs flex items-start gap-3"
                  >
                    <AlertCircle className="w-4 h-4 text-red-500 dark:text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold">{t.error.title[language]}</div>
                      <div>{errors.server}</div>
                    </div>
                  </div>
                )}

                {/* Field 1: Who are you (Name) [Required] */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5"
                  >
                    {t.fields.fullName.label[language]} <span className="text-blue-600 dark:text-blue-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    autoComplete="name"
                    maxLength={100}
                    value={formData.fullName}
                    onFocus={handleFocusOrChange}
                    onChange={(e) => {
                      setFormData({ ...formData, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder={t.fields.fullName.placeholder[language]}
                    aria-required="true"
                    aria-invalid={!!errors.fullName}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    className={`w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border text-sm text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:ring-2 focus:bg-white dark:focus:bg-neutral-950 transition-all min-h-[46px] ${
                      errors.fullName
                        ? 'border-red-500 focus:ring-red-500/30'
                        : 'border-neutral-300 dark:border-neutral-800 focus:border-blue-500 focus:ring-blue-500/20'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" role="alert" className="mt-1 text-xs text-red-500 dark:text-red-400">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Field 2: Your email [Required] */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5"
                  >
                    {t.fields.email.label[language]} <span className="text-blue-600 dark:text-blue-400">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onFocus={handleFocusOrChange}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder={t.fields.email.placeholder[language]}
                    aria-required="true"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={`w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border text-sm text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:ring-2 focus:bg-white dark:focus:bg-neutral-950 transition-all min-h-[46px] ${
                      errors.email
                        ? 'border-red-500 focus:ring-red-500/30'
                        : 'border-neutral-300 dark:border-neutral-800 focus:border-blue-500 focus:ring-blue-500/20'
                    }`}
                  />
                  {errors.email && (
                    <p id="email-error" role="alert" className="mt-1 text-xs text-red-500 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Field 3: Phone & Field 4: Company name in 2 cols */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5"
                    >
                      {t.fields.phone.label[language]}
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      autoComplete="tel"
                      value={formData.phone}
                      onFocus={handleFocusOrChange}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder={t.fields.phone.placeholder[language]}
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-300 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:bg-white dark:focus:bg-neutral-950 transition-all min-h-[46px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="companyName"
                      className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5"
                    >
                      {t.fields.companyName.label[language]}
                    </label>
                    <input
                      type="text"
                      id="companyName"
                      name="companyName"
                      autoComplete="organization"
                      value={formData.companyName}
                      onFocus={handleFocusOrChange}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      placeholder={t.fields.companyName.placeholder[language]}
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-300 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:bg-white dark:focus:bg-neutral-950 transition-all min-h-[46px]"
                    />
                  </div>
                </div>

                {/* Field 5: Company size */}
                <div>
                  <label
                    htmlFor="companySize"
                    className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5"
                  >
                    {t.fields.companySize.label[language]}
                  </label>
                  <select
                    id="companySize"
                    name="companySize"
                    value={formData.companySize}
                    onFocus={handleFocusOrChange}
                    onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-300 dark:border-neutral-800 text-sm text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all min-h-[46px]"
                  >
                    <option value="">{t.fields.companySize.placeholder[language]}</option>
                    {t.fields.companySize.options.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt[language]}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Field 6: Comment */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="comment"
                      className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                    >
                      {t.fields.comment.label[language]} <span className="text-blue-600 dark:text-blue-400">*</span>
                    </label>
                    <span className="text-[11px] font-mono text-neutral-500">
                      {formData.comment.length} / 2000
                    </span>
                  </div>
                  <textarea
                    id="comment"
                    name="comment"
                    rows={4}
                    maxLength={2000}
                    value={formData.comment}
                    onFocus={handleFocusOrChange}
                    onChange={(e) => {
                      setFormData({ ...formData, comment: e.target.value });
                      if (errors.comment) setErrors({ ...errors, comment: undefined });
                    }}
                    placeholder={t.fields.comment.placeholder[language]}
                    aria-required="true"
                    aria-invalid={!!errors.comment}
                    aria-describedby={errors.comment ? 'comment-error' : undefined}
                    className={`w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border text-sm text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:ring-2 focus:bg-white dark:focus:bg-neutral-950 transition-all ${
                      errors.comment
                        ? 'border-red-500 focus:ring-red-500/30'
                        : 'border-neutral-300 dark:border-neutral-800 focus:border-blue-500 focus:ring-blue-500/20'
                    }`}
                  />
                  {errors.comment && (
                    <p id="comment-error" role="alert" className="mt-1 text-xs text-red-500 dark:text-red-400">
                      {errors.comment}
                    </p>
                  )}
                </div>

                {/* US-J6 Privacy Consent Checkbox */}
                <div className="pt-1">
                  <label className="flex items-start gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={formData.privacyConsent}
                      onChange={(e) => {
                        setFormData({ ...formData, privacyConsent: e.target.checked });
                        if (errors.privacyConsent) setErrors({ ...errors, privacyConsent: undefined });
                      }}
                      className="mt-1 w-4 h-4 rounded bg-white dark:bg-neutral-950 border-neutral-300 dark:border-neutral-700 text-blue-600 focus:ring-blue-500 shrink-0"
                    />
                    <span className="text-xs text-neutral-600 dark:text-neutral-300 leading-snug">
                      {t.fields.privacyConsent[language]}{' '}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenPrivacyModal();
                        }}
                        className="text-blue-600 dark:text-blue-400 hover:underline focus:outline-none focus-visible:ring-1 focus-visible:ring-blue-400 font-medium"
                      >
                        {t.fields.privacyConsent.linkText[language]}
                      </button>
                    </span>
                  </label>
                  {errors.privacyConsent && (
                    <p role="alert" className="mt-1 text-xs text-red-500 dark:text-red-400">
                      {errors.privacyConsent}
                    </p>
                  )}
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 disabled:bg-neutral-200 dark:disabled:bg-neutral-800 disabled:text-neutral-400 dark:disabled:text-neutral-500 rounded-xl transition-all shadow-lg shadow-blue-600/20 dark:shadow-blue-900/40 min-h-[48px] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>{t.submitButton.sending[language]}</span>
                      </>
                    ) : (
                      <>
                        <span>{t.submitButton.idle[language]}</span>
                        <Send className="w-4 h-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>

              </form>
            )}

          </div>

          {/* Right Column: Direct Contact & Security (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Contact Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-neutral-900/40 border border-neutral-200 dark:border-neutral-800 space-y-6 shadow-sm">
              <h3 className="text-lg font-bold font-display text-neutral-950 dark:text-white">
                {t.directContact.title[language]}
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3 text-neutral-700 dark:text-neutral-300">
                  <div className="w-9 h-9 rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <div className="text-xs text-neutral-500">Corporate Inbox</div>
                    <a
                      href={`mailto:${t.directContact.email}`}
                      className="text-neutral-950 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 font-mono transition-colors font-medium"
                    >
                      {t.directContact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-neutral-700 dark:text-neutral-300">
                  <div className="w-9 h-9 rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-xs text-neutral-500">Headquarters</div>
                    <span className="text-neutral-950 dark:text-white font-medium">{t.directContact.location[language]}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-neutral-700 dark:text-neutral-300">
                  <div className="w-9 h-9 rounded-xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <div className="text-xs text-neutral-500">Response SLA</div>
                    <span className="text-neutral-950 dark:text-white font-medium">{t.directContact.sla[language]}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 text-xs text-neutral-500 dark:text-neutral-400 space-y-2">
                <p>
                  {language === 'ka'
                    ? 'თქვენი მონაცემები სრულიად კონფიდენციალურია და დაცულია საქართველოს პერსონალურ მონაცემთა დაცვის კანონმდებლობით.'
                    : 'All submitted details are treated with strict confidentiality under personal data protection regulations.'}
                </p>
              </div>
            </div>

            {/* Decision Maker Note */}
            <div className="p-6 rounded-3xl bg-neutral-100/80 dark:bg-neutral-900/30 border border-neutral-200 dark:border-neutral-850 text-xs text-neutral-600 dark:text-neutral-400 space-y-2">
              <span className="text-neutral-900 dark:text-white font-semibold block">
                {language === 'ka' ? 'კომპანიის მფლობელებისა და მენეჯერებისთვის:' : 'For Business Decision Makers:'}
              </span>
              <p>
                {language === 'ka'
                  ? 'პირველადი კონსულტაცია არის უფასო და არ გაკისრებთ არანაირ ვალდებულებას. ჩვენ შევისწავლით თქვენს გამოწვევას და შემოგთავაზებთ რეალისტურ ტექნიკურ გადაწყვეტას.'
                  : 'Initial technical consultation is 100% complimentary with zero commitment. We evaluate your workflow and provide a clear, realistic architectural direction.'}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
