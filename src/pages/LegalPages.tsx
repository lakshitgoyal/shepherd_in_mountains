import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../data/siteConfig';
import { useSeo } from '../hooks/useSeo';

export function PrivacyPolicyPage() {
  useSeo({
    title: 'Privacy Policy | Shepherd in Mountains',
    description:
      'Privacy Policy for Shepherd in Mountains (shepherdholidays.com) explaining how traveler enquiry details, booking records, and communications are handled.',
    canonicalPath: '/privacy-policy',
  });

  return (
    <div className="bg-white py-14 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-2 pb-6 border-b border-forest-900/10">
          <p className="text-xs font-medium text-summit-600">
            Demo Legal Policy · Shepherd in Mountains
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-forest-900">
            Privacy Policy
          </h1>
          <p className="text-sm text-forest-900/60">
            Last updated: March 2026 · Domain: shepherdholidays.com
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base text-forest-900/80 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-forest-900">
              1. Information We Collect
            </h2>
            <p>
              When you submit a tour enquiry, bonfire reservation, or contact message on
              shepherdholidays.com, we collect your name, phone number, email address, preferred
              travel dates, group size, and itinerary preferences. For confirmed Ladakh, Spiti, or
              trekking bookings, government ID proofs may be requested solely for official Inner
              Line Permits (ILP) and forest check-post registrations.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-forest-900">
              2. How We Use Your Details
            </h2>
            <p>
              We use your contact information exclusively to share quotes, departure schedules,
              booking confirmations, permit processing, and operational updates from our Manali
              expedition team. We do not sell or rent traveler data to third-party telemarketers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-forest-900">
              3. Analytics & Cookies
            </h2>
            <p>
              This website is configured to support standard privacy-respecting web analytics
              (such as Google Analytics and Google Search Console) to understand popular travel
              routes and improve mobile performance.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-forest-900">
              4. Contact Regarding Privacy
            </h2>
            <p>
              For data access, corrections, or removal requests, write to{' '}
              <a
                href={`mailto:${SITE_CONFIG.contact.emails.support.address}`}
                className="font-semibold text-forest-900 underline"
              >
                {SITE_CONFIG.contact.emails.support.address}
              </a>{' '}
              or visit our office at {SITE_CONFIG.contact.address.full}.
            </p>
          </section>
        </div>

        <div className="pt-4 border-t border-forest-900/10">
          <Link to="/contact" className="text-sm font-semibold text-summit-600 hover:underline">
            Questions? Contact our Manali team →
          </Link>
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  useSeo({
    title: 'Terms & Conditions | Shepherd in Mountains',
    description:
      'Terms and Conditions for booking Himalayan tours, treks, jeep safaris, camping, and bonfire dining packages with Shepherd in Mountains.',
    canonicalPath: '/terms-and-conditions',
  });

  return (
    <div className="bg-white py-14 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-2 pb-6 border-b border-forest-900/10">
          <p className="text-xs font-medium text-summit-600">
            Demo Booking Terms · Shepherd in Mountains
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-forest-900">
            Terms & Conditions
          </h1>
          <p className="text-sm text-forest-900/60">
            Last updated: March 2026 · Applicable to all tours listed on shepherdholidays.com
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base text-forest-900/80 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-forest-900">
              1. Bookings & Indicative Pricing
            </h2>
            <p>
              All prices displayed on shepherdholidays.com are indicative demo rates unless
              confirmed in writing by our Manali bookings desk. Final confirmation requires a
              booking deposit and written itinerary confirmation specifying exact travel dates,
              vehicle type, and meal inclusions.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-forest-900">
              2. Mountain Weather, Passes & Route Adjustments
            </h2>
            <p>
              High-altitude Himalayan regions (Ladakh, Spiti, Lahaul, and Kashmir) are subject to
              rapidly changing snow conditions, road closures, and administrative advisories.
              Shepherd in Mountains reserves the right to adjust routes, camp elevations, or schedules
              when required for traveler safety.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-forest-900">
              3. Cancellations & Rescheduling (Demo Policy)
            </h2>
            <p>
              Cancellations received 21+ days prior to departure are eligible for credit transfer or
              partial refund per the confirmed booking voucher. Cancellations within 7 days of
              departure or no-shows are generally non-refundable due to pre-booked camps, transport,
              and local permits.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-forest-900">
              4. Traveler Responsibility & Leave No Trace
            </h2>
            <p>
              Participants agree to follow instructions from certified trek leaders and expedition
              drivers, disclose relevant medical conditions prior to high-altitude travel, and
              respect local Himalayan communities and Leave-No-Trace environmental practices.
            </p>
          </section>
        </div>

        <div className="pt-4 border-t border-forest-900/10">
          <Link to="/tours" className="text-sm font-semibold text-summit-600 hover:underline">
            Return to Himalayan Tours →
          </Link>
        </div>
      </div>
    </div>
  );
}
