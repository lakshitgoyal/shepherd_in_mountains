import React, { useState, useEffect } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { TOURS } from '../data/tours';
import { buildWhatsAppLink } from '../data/siteConfig';
import { WhatsAppIcon } from './SocialIcons';

interface EnquiryFormProps {
  defaultTour?: string;
  compact?: boolean;
  heading?: string;
  subheading?: string;
  onSuccess?: () => void;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  travelDate: string;
  people: string;
  tour: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
}

export function EnquiryForm({
  defaultTour = '',
  compact = false,
  heading = 'Book or Enquire Now',
  subheading = 'Share your dates and group size. Our Manali trip team responds within 2 hours.',
  onSuccess,
}: EnquiryFormProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    travelDate: '',
    people: '2',
    tour: defaultTour || 'Ladakh Tours',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (defaultTour) {
      setForm((prev) => ({ ...prev, tour: defaultTour }));
    }
  }, [defaultTour]);

  function validate(): boolean {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone or WhatsApp number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const refId = `SH-${Math.floor(100000 + Math.random() * 900000)}`;
    try {
      const existing = JSON.parse(localStorage.getItem('shepherd_enquiries') || '[]');
      existing.unshift({ ...form, refId, createdAt: new Date().toISOString() });
      localStorage.setItem('shepherd_enquiries', JSON.stringify(existing.slice(0, 20)));
    } catch {
      // Ignore storage quota issues in private browsing
    }

    setSubmittedRef(refId);
    if (onSuccess) onSuccess();
  }

  const whatsappSummary = buildWhatsAppLink(
    `Hi Shepherd in Mountains! Enquiry Ref ${submittedRef || ''}:\nName: ${form.name}\nTour: ${form.tour}\nTravel Date: ${form.travelDate || 'Flexible'}\nTravelers: ${form.people}\nPhone: ${form.phone}\nNotes: ${form.message || 'Please share pricing and availability.'}`
  );

  if (submittedRef) {
    return (
      <div className="bg-forest-50 border border-forest-900/15 rounded-xl p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-forest-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-display text-xl font-bold text-forest-900">
              Enquiry Received
            </h3>
            <p className="text-sm text-forest-900/75 mt-1">
              Thank you, <span className="font-semibold text-forest-900">{form.name}</span>. Your
              request for <span className="font-semibold text-forest-900">{form.tour}</span> is
              logged under reference{' '}
              <span className="font-mono font-semibold text-forest-900">{submittedRef}</span>. Our
              Manali expedition desk will call or message you shortly.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={whatsappSummary}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1C8748] hover:bg-[#166E3A] rounded-lg transition-colors whitespace-nowrap"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Fast-Track on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setForm((prev) => ({ ...prev, message: '' }));
            }}
            className="px-4 py-2.5 text-sm font-medium text-forest-900 border border-forest-900/20 hover:bg-white rounded-lg transition-colors cursor-pointer"
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    'w-full px-3.5 py-2.5 text-sm text-forest-900 bg-white border border-forest-900/18 rounded-lg placeholder:text-forest-900/40 focus:outline-none focus:border-forest-800 focus:ring-2 focus:ring-forest-800/15 transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {!compact && (
        <div className="mb-2">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-forest-900">
            {heading}
          </h3>
          <p className="text-sm text-forest-900/65 mt-1">{subheading}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-name" className="block text-xs font-semibold text-forest-900 mb-1.5">
            Full Name *
          </label>
          <input
            id="enq-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => {
              setForm({ ...form, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: undefined });
            }}
            placeholder="e.g. Aarav Mehta"
            className={inputBase}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enq-phone" className="block text-xs font-semibold text-forest-900 mb-1.5">
            Phone / WhatsApp *
          </label>
          <input
            id="enq-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => {
              setForm({ ...form, phone: e.target.value });
              if (errors.phone) setErrors({ ...errors, phone: undefined });
            }}
            placeholder="+91 98XXX XXXXX"
            className={inputBase}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-email" className="block text-xs font-semibold text-forest-900 mb-1.5">
            Email Address *
          </label>
          <input
            id="enq-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => {
              setForm({ ...form, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            placeholder="you@example.com"
            className={inputBase}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enq-tour" className="block text-xs font-semibold text-forest-900 mb-1.5">
            Tour or Experience
          </label>
          <select
            id="enq-tour"
            value={form.tour}
            onChange={(e) => setForm({ ...form, tour: e.target.value })}
            className={inputBase}
          >
            {TOURS.map((t) => (
              <option key={t.slug} value={t.title}>
                {t.title} ({t.region})
              </option>
            ))}
            <option value="Custom Himalayan Itinerary">Custom Himalayan Itinerary</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-date" className="block text-xs font-semibold text-forest-900 mb-1.5">
            Preferred Travel Date
          </label>
          <input
            id="enq-date"
            type="date"
            value={form.travelDate}
            onChange={(e) => setForm({ ...form, travelDate: e.target.value })}
            className={inputBase}
          />
        </div>

        <div>
          <label htmlFor="enq-people" className="block text-xs font-semibold text-forest-900 mb-1.5">
            Number of People
          </label>
          <input
            id="enq-people"
            type="number"
            min={1}
            max={60}
            value={form.people}
            onChange={(e) => setForm({ ...form, people: e.target.value })}
            className={`${inputBase} font-mono tabular-nums`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="enq-message" className="block text-xs font-semibold text-forest-900 mb-1.5">
          Message or Special Requests
        </label>
        <textarea
          id="enq-message"
          rows={compact ? 2 : 3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us if you're traveling solo, as a couple, or a college/friend group, plus any bonfire or pickup requests."
          className={inputBase}
        />
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3">
        <button
          type="submit"
          className="px-6 py-3 text-sm font-semibold text-white bg-summit-600 hover:bg-summit-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900"
        >
          Send Booking Enquiry
        </button>
        <span className="text-xs text-forest-900/55">
          No upfront payment needed to enquire.
        </span>
      </div>
    </form>
  );
}
