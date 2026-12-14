import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { EnquiryForm } from './EnquiryForm';

interface BookingModalProps {
  isOpen: boolean;
  defaultTour?: string;
  onClose: () => void;
}

export function BookingModal({ isOpen, defaultTour, onClose }: BookingModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-950/65 backdrop-blur-xs overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-xl bg-white rounded-2xl border border-forest-900/12 p-6 sm:p-8 shadow-2xl my-auto">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2
              id="booking-modal-title"
              className="font-display text-2xl font-bold text-forest-900"
            >
              Plan Your Himalayan Trip
            </h2>
            <p className="text-sm text-forest-900/65 mt-1">
              Get custom dates, group discounts, and exact quotes from our Manali base.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking form"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-forest-900/60 hover:text-forest-900 hover:bg-forest-50 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <EnquiryForm defaultTour={defaultTour} compact />
      </div>
    </div>
  );
}
