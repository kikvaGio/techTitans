/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { StoredInquiry, Language } from '../types';
import {
  getStoredInquiries,
  updateInquiryStatus,
  deleteInquiry,
} from '../utils/inquiries';
import {
  X,
  Mail,
  Phone,
  Building,
  Users,
  Clock,
  Download,
  Trash2,
  Inbox,
} from 'lucide-react';

interface TeamInquiriesModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const TeamInquiriesModal: React.FC<TeamInquiriesModalProps> = ({
  isOpen,
  onClose,
  language,
}) => {
  const [inquiries, setInquiries] = useState<StoredInquiry[]>([]);
  const [filter, setFilter] = useState<'all' | 'new' | 'reviewed' | 'contacted'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setInquiries(getStoredInquiries());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleStatusChange = (id: string, newStatus: StoredInquiry['status']) => {
    const updated = updateInquiryStatus(id, newStatus);
    setInquiries(updated);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this inquiry record?')) {
      const updated = deleteInquiry(id);
      setInquiries(updated);
    }
  };

  const handleCopyEmail = (id: string, email: string) => {
    navigator.clipboard.writeText(email);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleExportCsv = () => {
    if (inquiries.length === 0) return;
    const headers = ['ID', 'Timestamp', 'Language', 'Name', 'Email', 'Phone', 'Company', 'Size', 'Comment', 'Status'];
    const rows = inquiries.map((item) => [
      item.id,
      item.timestamp,
      item.language,
      `"${item.fullName.replace(/"/g, '""')}"`,
      item.email,
      item.phone,
      `"${item.companyName.replace(/"/g, '""')}"`,
      item.companySize,
      `"${item.comment.replace(/"/g, '""')}"`,
      item.status,
    ]);
    const csvContent = [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `techtitans_leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredInquiries = inquiries.filter((item) => {
    if (filter === 'all') return true;
    return item.status === filter;
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inbox-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-neutral-950/60 dark:bg-neutral-950/85 backdrop-blur-md animate-in fade-in"
    >
      <div
        className="w-full max-w-4xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-5 sm:p-7 shadow-2xl relative max-h-[90vh] flex flex-col text-neutral-900 dark:text-neutral-100"
        tabIndex={-1}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-neutral-200 dark:border-neutral-800 gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <Inbox className="w-5 h-5" />
            </div>
            <div>
              <h2 id="inbox-modal-title" className="text-xl font-bold font-display text-neutral-950 dark:text-white">
                Tech Titans Lead Inbox
              </h2>
              <span className="text-xs text-neutral-500 dark:text-neutral-400 block">
                US-J4 Lead Delivery Portal · Automated Direct Dispatch Active
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportCsv}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-700 dark:text-neutral-200 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-750 rounded-lg min-h-[36px]"
              title="Export CSV"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white rounded-lg bg-neutral-100 dark:bg-neutral-800 min-h-[40px] min-w-[40px] flex items-center justify-center"
              aria-label="Close inbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="py-3 flex items-center justify-between gap-3 shrink-0 flex-wrap">
          <div className="flex items-center gap-1.5 p-1 bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl text-xs">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                filter === 'all' ? 'bg-blue-600 text-white shadow-sm' : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              All ({inquiries.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('new')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                filter === 'new' ? 'bg-blue-600 text-white shadow-sm' : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              New ({inquiries.filter((i) => i.status === 'new').length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('reviewed')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                filter === 'reviewed' ? 'bg-blue-600 text-white shadow-sm' : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              Reviewed ({inquiries.filter((i) => i.status === 'reviewed').length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('contacted')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                filter === 'contacted' ? 'bg-blue-600 text-white shadow-sm' : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              Contacted ({inquiries.filter((i) => i.status === 'contacted').length})
            </button>
          </div>

          <span className="text-xs text-neutral-500 dark:text-neutral-400 font-mono">
            Forwarding Target: inbox@techtitans.ge
          </span>
        </div>

        {/* Inquiries List */}
        <div className="overflow-y-auto flex-1 space-y-3.5 pr-1">
          {filteredInquiries.length === 0 ? (
            <div className="py-16 text-center text-neutral-500 text-sm">
              No inquiries found in this category.
            </div>
          ) : (
            filteredInquiries.map((inquiry) => (
              <div
                key={inquiry.id}
                className="p-4 sm:p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 space-y-3 hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors"
              >
                {/* Top Row: Name, language, status selector */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-base font-bold text-neutral-950 dark:text-white">{inquiry.fullName}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-200/80 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-750 text-blue-600 dark:text-blue-400 uppercase font-semibold">
                      Lang: {inquiry.language}
                    </span>
                    {inquiry.status === 'new' && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 font-bold">
                        NEW LEAD
                      </span>
                    )}
                  </div>

                  {/* Status switcher */}
                  <div className="flex items-center gap-2">
                    <select
                      value={inquiry.status}
                      onChange={(e) => handleStatusChange(inquiry.id, e.target.value as any)}
                      className="text-xs font-medium bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 rounded-lg px-2.5 py-1 text-neutral-800 dark:text-neutral-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="new">Status: New</option>
                      <option value="reviewed">Status: Reviewed</option>
                      <option value="contacted">Status: Contacted</option>
                    </select>

                    <a
                      href={`mailto:${inquiry.email}?subject=${encodeURIComponent(`Tech Titans: Project Consultation (${inquiry.companyName || inquiry.fullName})`)}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors min-h-[30px]"
                      title="Reply directly to client"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Reply</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleDelete(inquiry.id)}
                      className="p-1.5 text-neutral-400 hover:text-red-500 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-900 transition-colors"
                      title="Delete inquiry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Second Row: Company, Email, Phone */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-neutral-600 dark:text-neutral-400">
                  <div className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-neutral-400" />
                    <button
                      type="button"
                      onClick={() => handleCopyEmail(inquiry.id, inquiry.email)}
                      className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                    >
                      {inquiry.email}
                    </button>
                    {copiedId === inquiry.id && (
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono font-semibold">Copied!</span>
                    )}
                  </div>

                  {inquiry.phone && (
                    <div className="flex items-center gap-1.5 text-neutral-800 dark:text-neutral-300">
                      <Phone className="w-3.5 h-3.5 text-neutral-400" />
                      <span>{inquiry.phone}</span>
                    </div>
                  )}

                  {inquiry.companyName && (
                    <div className="flex items-center gap-1.5 text-neutral-800 dark:text-neutral-300">
                      <Building className="w-3.5 h-3.5 text-neutral-400" />
                      <span>{inquiry.companyName}</span>
                    </div>
                  )}

                  {inquiry.companySize && (
                    <div className="flex items-center gap-1.5 text-neutral-600 dark:text-neutral-400">
                      <Users className="w-3.5 h-3.5 text-neutral-400" />
                      <span>{inquiry.companySize} employees</span>
                    </div>
                  )}

                  <div className="flex items-center gap-1.5 text-neutral-400 font-mono text-[11px] ml-auto">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{new Date(inquiry.timestamp).toLocaleString()}</span>
                  </div>
                </div>

                {/* Comment */}
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-900/80 border border-neutral-200 dark:border-neutral-800 text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed">
                  {inquiry.comment}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
