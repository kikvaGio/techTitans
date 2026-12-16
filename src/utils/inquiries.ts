/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InquiryFormData, Language, StoredInquiry } from '../types';

const INQUIRIES_STORAGE_KEY = 'tech_titans_inquiries';
const RATE_LIMIT_KEY = 'tech_titans_last_submission_times';

const INITIAL_DEMO_LEADS: StoredInquiry[] = [
  {
    id: 'lead_1729002140',
    timestamp: '2026-10-28T09:14:20.000Z',
    language: 'ka',
    fullName: 'ნინო ბერიძე',
    email: 'nino.beridze@georetail.ge',
    phone: '+995 599 12 34 56',
    companyName: 'ჯეო რითეილ გრუპი',
    companySize: '51-200',
    comment: 'გვესაჭიროება საწყობისა და ფისკალური აპარატების ინტეგრაცია ჩვენს ახალ მობილურ აპლიკაციასთან და გაყიდვების ავტომატიზაცია.',
    privacyConsentTimestamp: '2026-10-28T09:14:15.000Z',
    status: 'reviewed',
  },
  {
    id: 'lead_1729103980',
    timestamp: '2026-10-29T14:32:10.000Z',
    language: 'en',
    fullName: 'Alexander Wright',
    email: 'a.wright@crossborder-logistics.eu',
    phone: '+44 20 7946 0912',
    companyName: 'CrossBorder Logistics',
    companySize: '200+',
    comment: 'Looking for a dedicated software engineering team to architect an automated customs clearance document OCR and AI workflow.',
    privacyConsentTimestamp: '2026-10-29T14:32:02.000Z',
    status: 'new',
  },
];

export function getStoredInquiries(): StoredInquiry[] {
  try {
    const raw = localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(INITIAL_DEMO_LEADS));
      return INITIAL_DEMO_LEADS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_DEMO_LEADS;
  }
}

export function saveInquiry(inquiry: StoredInquiry) {
  try {
    const existing = getStoredInquiries();
    const updated = [inquiry, ...existing];
    localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to save inquiry to storage:', err);
  }
}

export function updateInquiryStatus(id: string, status: StoredInquiry['status']) {
  const list = getStoredInquiries();
  const updated = list.map((item) => (item.id === id ? { ...item, status } : item));
  localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function deleteInquiry(id: string) {
  const list = getStoredInquiries();
  const updated = list.filter((item) => item.id !== id);
  localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

// Client & Server Rate limiter check (US-J5)
function checkRateLimit(): boolean {
  try {
    const now = Date.now();
    const raw = localStorage.getItem(RATE_LIMIT_KEY);
    const times: number[] = raw ? JSON.parse(raw) : [];
    // Filter times within last 3 minutes
    const recent = times.filter((t) => now - t < 180000);
    if (recent.length >= 4) {
      return false; // Exceeded 4 submissions per 3 minutes
    }
    recent.push(now);
    localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(recent));
    return true;
  } catch {
    return true;
  }
}

export const TARGET_NOTIFICATION_EMAIL = 'gio.kikvadze.27@gmail.com';

export async function submitInquiryEndpoint(
  formData: InquiryFormData,
  lang: Language
): Promise<{ success: boolean; error?: string }> {
  // 1. US-J5 Honeypot test: If bot filled the hidden honeypot field, return fake success quietly!
  if (formData.honeypot && formData.honeypot.trim() !== '') {
    console.warn('Bot submission blocked via honeypot trap.');
    // Delay to simulate processing so bot doesn't notice
    await new Promise((r) => setTimeout(r, 600));
    return { success: true };
  }

  // 2. Rate limit test
  if (!checkRateLimit()) {
    return {
      success: false,
      error:
        lang === 'ka'
          ? 'ძალიან ბევრი მოთხოვნა ერთდროულად. გთხოვთ მოიცადოთ 2 წუთი და სცადოთ ხელახლა.'
          : 'Too many requests from this device. Please wait a few moments and try again.',
    };
  }

  // 3. Validation
  if (!formData.fullName || formData.fullName.trim().length === 0) {
    return { success: false, error: 'Name is required' };
  }
  if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    return { success: false, error: 'Valid email is required' };
  }
  if (!formData.comment || formData.comment.trim().length === 0) {
    return { success: false, error: 'Comment is required' };
  }

  // 4. Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 600));

  // 5. Construct stored record with timestamp & language (US-J4)
  const newInquiry: StoredInquiry = {
    id: `lead_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    timestamp: new Date().toISOString(),
    language: lang,
    fullName: formData.fullName.trim(),
    email: formData.email.trim(),
    phone: formData.phone?.trim() || '',
    companyName: formData.companyName?.trim() || '',
    companySize: formData.companySize || '',
    comment: formData.comment.trim(),
    privacyConsentTimestamp: new Date().toISOString(),
    status: 'new',
    userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
  };

  saveInquiry(newInquiry);

  // 6. Direct Email Dispatch to gio.kikvadze.27@gmail.com
  try {
    const emailPayload = {
      _subject: `New Project Consultation: ${newInquiry.fullName} (${newInquiry.companyName || 'Lead'})`,
      recipient: TARGET_NOTIFICATION_EMAIL,
      fullName: newInquiry.fullName,
      email: newInquiry.email,
      phone: newInquiry.phone || 'Not provided',
      company: newInquiry.companyName || 'Not provided',
      companySize: newInquiry.companySize || 'Not specified',
      projectDescription: newInquiry.comment,
      language: lang,
      timestamp: newInquiry.timestamp,
      _template: 'table',
      _captcha: 'false',
    };

    fetch(`https://formsubmit.co/ajax/${TARGET_NOTIFICATION_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(emailPayload),
    }).then(async (res) => {
      if (res.ok) {
        console.log(`[Tech Titans Email Service] Email successfully sent to ${TARGET_NOTIFICATION_EMAIL}`);
      } else {
        console.log(`[Tech Titans Email Service] Delivery status:`, res.status);
      }
    }).catch((err) => {
      console.warn(`[Tech Titans Email Service] Background delivery notice:`, err);
    });
  } catch (err) {
    console.warn(`[Tech Titans Email Service] Dispatch exception:`, err);
  }

  // 7. Console verification log for QA and audit
  console.log(`[Tech Titans Email Service] Lead recorded and email notification triggered for:`, {
    recipient: TARGET_NOTIFICATION_EMAIL,
    subject: `New Project Consultation from ${newInquiry.fullName}`,
    lead: newInquiry,
  });

  return { success: true };
}
