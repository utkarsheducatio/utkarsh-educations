'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface EnrollmentFormProps {
  isOpen: boolean;
  onClose: () => void;
  courseName?: string;
}

const WHATSAPP_NUMBER = '918668672866';

const TARGET_EXAMS = ['NEET', 'JEE', 'MHT-CET'] as const;

const CURRENT_CLASSES = [
  'Class 10 (Moving to 11th)',
  'Class 11',
  'Class 12',
  'Dropper / Repeater',
] as const;

const PROGRAMMES = [
  'Special Day Boarding Batch (8 AM – 5 PM)',
  'Regular Classroom Batch',
] as const;

const USAT_DATES = [
  '20 Dec 2026',
  '27 Dec 2026',
  '3 Jan 2027',
  '10 Jan 2027',
  'Direct Admission (No Test)',
] as const;

function getInitialDefaults(courseName: string) {
  const lower = courseName.toLowerCase();

  let targetExam: string = 'NEET';
  if (lower.includes('mht') || lower.includes('cet')) {
    targetExam = 'MHT-CET';
  } else if (lower.includes('jee')) {
    targetExam = 'JEE';
  }

  let currentClass: string = CURRENT_CLASSES[0];
  if (lower.includes('dropper') || lower.includes('repeater')) {
    currentClass = 'Dropper / Repeater';
  } else if (lower.includes('12') && !lower.includes('11')) {
    currentClass = 'Class 12';
  }

  return {
    targetExam,
    currentClass,
    programme: PROGRAMMES[0] as string,
  };
}

export default function EnrollmentForm({
  isOpen,
  onClose,
  courseName = '',
}: EnrollmentFormProps) {
  const defaults = getInitialDefaults(courseName);

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    currentClass: defaults.currentClass,
    targetExam: defaults.targetExam,
    programme: defaults.programme,
    usatDate: USAT_DATES[0] as string,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      const nextDefaults = getInitialDefaults(courseName);
      setFormData({
        name: '',
        mobile: '',
        email: '',
        currentClass: nextDefaults.currentClass,
        targetExam: nextDefaults.targetExam,
        programme: nextDefaults.programme,
        usatDate: USAT_DATES[0],
      });
      setErrors({});
      setSubmittedUrl(null);
    }
  }, [isOpen, courseName]);

  const handleFieldChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Enter student full name.';
    }
    if (!/^[6-9][0-9]{9}$/.test(formData.mobile.trim())) {
      nextErrors.mobile = 'Enter a valid 10-digit mobile number.';
    }
    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      nextErrors.email = 'Enter a valid email address.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      '*New Admission Enquiry — Utkarsh Education (2027–2029)*',
      '',
      `*Student Name:* ${formData.name.trim()}`,
      `*Mobile / WhatsApp:* +91 ${formData.mobile.trim()}`,
      `*Current Class:* ${formData.currentClass}`,
      `*Target Exam:* ${formData.targetExam}`,
      `*Programme:* ${formData.programme}`,
      `*U-SAT Exam Date:* ${formData.usatDate}`,
    ];

    if (formData.email.trim()) {
      lines.push(`*Email:* ${formData.email.trim()}`);
    }
    if (courseName.trim()) {
      lines.push(`*Enquired From:* ${courseName.trim()}`);
    }

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const whatsappUrl = buildWhatsAppUrl();
    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  if (!isOpen) return null;

  const inputBase =
    'w-full h-11 px-3.5 rounded-lg border bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-800 transition-colors';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-lg bg-white rounded-2xl shadow-xl border border-gray-200/80 overflow-hidden my-auto max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 pt-6 pb-4 border-b border-gray-100 flex items-start justify-between gap-4 flex-shrink-0">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-orange-600 mb-1">
                  Admissions Open · 2027–2029
                </p>
                <h2 className="text-xl font-semibold text-gray-900 tracking-tight">
                  Admission Enquiry
                </h2>
                <p className="text-sm text-gray-500 mt-0.5">
                  {courseName ? `${courseName} · ` : ''}NEET, JEE &amp; MHT-CET · Akola
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close form"
                className="p-1.5 -mr-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto px-6 py-5">
              {submittedUrl ? (
                <div className="py-2 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-gray-900">
                        Enquiry ready to send on WhatsApp
                      </h3>
                      <p className="text-sm text-gray-500 mt-0.5">
                        Confirm your message to <span className="font-medium text-gray-800">+91 8668672866</span> to complete your enquiry.
                      </p>
                    </div>
                  </div>

                  <dl className="divide-y divide-gray-100 border-y border-gray-100 text-sm">
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-gray-500">Student</dt>
                      <dd className="font-medium text-gray-900 text-right">{formData.name}</dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-gray-500">Mobile</dt>
                      <dd className="font-medium text-gray-900 text-right">+91 {formData.mobile}</dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-gray-500">Course</dt>
                      <dd className="font-medium text-gray-900 text-right">
                        {formData.targetExam} · {formData.currentClass}
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-gray-500">Programme</dt>
                      <dd className="font-medium text-gray-900 text-right">{formData.programme}</dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="text-gray-500">U-SAT Date</dt>
                      <dd className="font-medium text-gray-900 text-right">{formData.usatDate}</dd>
                    </div>
                  </dl>

                  <div className="flex items-center gap-3 pt-1">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center h-11 px-5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium transition-colors"
                    >
                      Open WhatsApp (+91 8668672866)
                    </a>
                    <button
                      type="button"
                      onClick={onClose}
                      className="h-11 px-4 rounded-lg border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Name & Mobile */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="enroll-name" className="block text-xs font-medium text-gray-700 mb-1.5">
                        Student Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="enroll-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        placeholder="Full name"
                        className={`${inputBase} ${errors.name ? 'border-red-400' : 'border-gray-200'}`}
                      />
                      {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="enroll-mobile" className="block text-xs font-medium text-gray-700 mb-1.5">
                        Mobile / WhatsApp <span className="text-red-500">*</span>
                      </label>
                      <div className="flex">
                        <span className="inline-flex items-center px-3 h-11 rounded-l-lg border border-r-0 border-gray-200 bg-gray-50 text-gray-500 text-sm">
                          +91
                        </span>
                        <input
                          id="enroll-mobile"
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          value={formData.mobile}
                          onChange={(e) =>
                            handleFieldChange('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))
                          }
                          placeholder="10-digit number"
                          className={`w-full h-11 px-3.5 rounded-r-lg border bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-800 transition-colors ${
                            errors.mobile ? 'border-red-400' : 'border-gray-200'
                          }`}
                        />
                      </div>
                      {errors.mobile && <p className="text-xs text-red-600 mt-1">{errors.mobile}</p>}
                    </div>
                  </div>

                  {/* Target Exam & Current Class */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="enroll-exam" className="block text-xs font-medium text-gray-700 mb-1.5">
                        Target Exam
                      </label>
                      <select
                        id="enroll-exam"
                        value={formData.targetExam}
                        onChange={(e) => handleFieldChange('targetExam', e.target.value)}
                        className={`${inputBase} border-gray-200`}
                      >
                        {TARGET_EXAMS.map((exam) => (
                          <option key={exam} value={exam}>
                            {exam}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="enroll-class" className="block text-xs font-medium text-gray-700 mb-1.5">
                        Current Class
                      </label>
                      <select
                        id="enroll-class"
                        value={formData.currentClass}
                        onChange={(e) => handleFieldChange('currentClass', e.target.value)}
                        className={`${inputBase} border-gray-200`}
                      >
                        {CURRENT_CLASSES.map((cls) => (
                          <option key={cls} value={cls}>
                            {cls}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Programme & U-SAT Exam Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="enroll-programme" className="block text-xs font-medium text-gray-700 mb-1.5">
                        Preferred Programme
                      </label>
                      <select
                        id="enroll-programme"
                        value={formData.programme}
                        onChange={(e) => handleFieldChange('programme', e.target.value)}
                        className={`${inputBase} border-gray-200`}
                      >
                        {PROGRAMMES.map((prog) => (
                          <option key={prog} value={prog}>
                            {prog}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="enroll-usat" className="block text-xs font-medium text-gray-700 mb-1.5">
                        U-SAT Exam Date
                      </label>
                      <select
                        id="enroll-usat"
                        value={formData.usatDate}
                        onChange={(e) => handleFieldChange('usatDate', e.target.value)}
                        className={`${inputBase} border-gray-200`}
                      >
                        {USAT_DATES.map((date) => (
                          <option key={date} value={date}>
                            {date}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Optional Email */}
                  <div>
                    <label htmlFor="enroll-email" className="block text-xs font-medium text-gray-700 mb-1.5">
                      Email <span className="text-gray-400 font-normal">(optional)</span>
                    </label>
                    <input
                      id="enroll-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="name@example.com"
                      className={`${inputBase} ${errors.email ? 'border-red-400' : 'border-gray-200'}`}
                    />
                    {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                  </div>

                  {/* Submit */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full h-11 px-5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
                    >
                      Continue to WhatsApp →
                    </button>
                  </div>

                  {/* Footer */}
                  <div className="pt-3 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs text-gray-500">
                    <span>
                      Helpline:{' '}
                      <a href="tel:8668672866" className="text-gray-700 hover:underline">
                        8668672866
                      </a>
                      {' · '}
                      <a href="tel:9370811902" className="text-gray-700 hover:underline">
                        9370811902
                      </a>
                    </span>
                    <span>Toshniwal Layout, Akola</span>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
