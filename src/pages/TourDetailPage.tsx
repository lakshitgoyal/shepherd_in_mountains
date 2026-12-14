import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  X as XIcon,
  Calendar,
  Mountain,
  Users,
  MapPin,
  Clock,
  Phone,
} from 'lucide-react';
import { TOURS, TourItem } from '../data/tours';
import { SITE_CONFIG, buildWhatsAppLink } from '../data/siteConfig';
import { useSeo } from '../hooks/useSeo';
import { SmartImage } from '../components/SmartImage';
import { EnquiryForm } from '../components/EnquiryForm';
import { ShareButtons } from '../components/ShareButtons';
import { WhatsAppIcon } from '../components/SocialIcons';

interface TourDetailPageProps {
  tour: TourItem;
  onOpenBooking: (defaultTour?: string) => void;
}

export function TourDetailPage({ tour, onOpenBooking }: TourDetailPageProps) {
  useSeo({
    title: tour.seo.title,
    description: tour.seo.description,
    canonicalPath: `/${tour.slug}`,
    image: tour.image,
    keywords: tour.seo.keywords,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'TouristTrip',
      name: tour.h1,
      description: tour.seo.description,
      touristType: 'Adventure travelers aged 18 to 45',
      provider: {
        '@type': 'TravelAgency',
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.domain,
      },
      offers: {
        '@type': 'Offer',
        price: tour.priceNumeric,
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        url: `${SITE_CONFIG.domain}/${tour.slug}`,
      },
    },
  });

  const relatedTours = TOURS.filter(
    (t) => t.slug !== tour.slug && (t.category === tour.category || t.region === tour.region)
  ).slice(0, 3);

  const quickWhatsApp = buildWhatsAppLink(
    `Hi Shepherd in Mountains! I'm interested in ${tour.title} (${tour.duration}, demo price ${tour.priceDemo}). Please share upcoming dates and details.`
  );

  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <section className="relative bg-forest-950 text-white">
        <div className="relative min-h-[54vh] flex items-end">
          <div className="absolute inset-0">
            <SmartImage
              src={tour.image}
              alt={tour.imageAlt}
              priority
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/60 to-forest-950/25"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-20 pb-12">
            <Link
              to="/tours"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-white/75 hover:text-white transition-colors mb-5"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to all tours
            </Link>

            <div className="max-w-3xl space-y-3.5">
              <p className="text-xs sm:text-sm font-medium text-summit-400">
                {tour.categoryLabel} · {tour.region} · Starts from {tour.startingPoint}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
                {tour.h1}
              </h1>
              <p className="text-base sm:text-lg text-white/85 leading-relaxed">
                {tour.tagline}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="#tour-enquiry-form"
                  className="px-6 py-3 text-sm font-semibold text-white bg-summit-600 hover:bg-summit-700 rounded-lg transition-colors whitespace-nowrap"
                >
                  Book / Enquire Now
                </a>
                <a
                  href={quickWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/12 hover:bg-white/20 border border-white/25 rounded-lg transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  WhatsApp for Dates
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Facts Strip */}
        <div className="bg-forest-900 border-t border-white/12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-summit-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs text-white/60">Duration</p>
                <p className="text-sm font-semibold text-white">{tour.duration}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Mountain className="w-4 h-4 text-summit-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs text-white/60">Max Altitude</p>
                <p className="text-sm font-semibold text-white font-mono tabular-nums">
                  {tour.maxAltitude}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Calendar className="w-4 h-4 text-summit-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs text-white/60">Best Season</p>
                <p className="text-sm font-semibold text-white">{tour.bestSeason}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Users className="w-4 h-4 text-summit-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs text-white/60">Group Size</p>
                <p className="text-sm font-semibold text-white">{tour.groupSize}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 col-span-2 sm:col-span-1">
              <MapPin className="w-4 h-4 text-summit-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs text-white/60">Starting Price (Demo)</p>
                <p className="text-sm font-semibold text-summit-400 font-mono tabular-nums">
                  {tour.priceDemo} / {tour.priceUnit}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Enquiry Column */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 7 Columns: Overview, Highlights, Itinerary, Pricing, Inclusions */}
          <div className="lg:col-span-7 space-y-12">
            {/* Overview & Social Share */}
            <div className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-forest-900">
                Experience Overview
              </h2>
              <p className="text-base text-forest-900/78 leading-relaxed">{tour.overview}</p>
              <div className="pt-2">
                <ShareButtons title={tour.title} slug={tour.slug} />
              </div>
            </div>

            {/* Highlights */}
            <div className="space-y-4 pt-8 border-t border-forest-900/10">
              <h2 className="font-display text-2xl font-bold text-forest-900">
                Key Highlights
              </h2>
              <ul className="space-y-3">
                {tour.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 text-sm sm:text-base text-forest-900/82">
                    <Check
                      className="w-5 h-5 text-forest-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Day-by-Day Itinerary */}
            <div className="space-y-5 pt-8 border-t border-forest-900/10">
              <div>
                <h2 className="font-display text-2xl font-bold text-forest-900">
                  Itinerary & Experience Flow
                </h2>
                <p className="text-sm text-forest-900/60 mt-1">
                  Customizable for private groups, college batches, and couples.
                </p>
              </div>

              <ol className="divide-y divide-forest-900/10 border-y border-forest-900/10">
                {tour.itinerary.map((step) => (
                  <li key={step.label + step.title} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5">
                    <div className="sm:col-span-3">
                      <span className="font-mono text-xs sm:text-sm font-semibold text-summit-600 tabular-nums">
                        {step.label}
                      </span>
                    </div>
                    <div className="sm:col-span-9 space-y-1">
                      <h3 className="font-display text-lg font-bold text-forest-900">
                        {step.title}
                      </h3>
                      <p className="text-sm text-forest-900/75 leading-relaxed">{step.details}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Demo Pricing Tiers */}
            <div className="space-y-5 pt-8 border-t border-forest-900/10">
              <div>
                <h2 className="font-display text-2xl font-bold text-forest-900">
                  Package Options & Pricing
                </h2>
                <p className="text-sm text-forest-900/60 mt-1">
                  Indicative demo pricing below — confirm seasonal dates or group discounts with our
                  Manali team.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tour.pricingTiers.map((tier) => (
                  <div
                    key={tier.name}
                    className="p-5 rounded-xl border border-forest-900/12 bg-forest-50 flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <h3 className="font-display text-base font-bold text-forest-900">
                        {tier.name}
                      </h3>
                      <p className="text-xs text-forest-900/60 mt-1">{tier.note}</p>
                    </div>
                    <div className="flex items-end justify-between gap-2 pt-2 border-t border-forest-900/8">
                      <div>
                        <span className="font-mono text-2xl font-bold text-forest-900 tabular-nums">
                          {tier.price}
                        </span>
                        <span className="text-xs text-forest-900/60 block">{tier.unit}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenBooking(`${tour.title} – ${tier.name}`)}
                        className="px-3.5 py-2 text-xs font-semibold text-white bg-summit-600 hover:bg-summit-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Book Tier
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-forest-900/10">
              <div className="p-6 rounded-xl border border-forest-900/12 bg-white space-y-3">
                <h3 className="font-display text-lg font-bold text-forest-900">
                  What’s Included
                </h3>
                <ul className="space-y-2.5 text-sm text-forest-900/80">
                  {tour.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-xl border border-forest-900/12 bg-white space-y-3">
                <h3 className="font-display text-lg font-bold text-forest-900">
                  Not Included
                </h3>
                <ul className="space-y-2.5 text-sm text-forest-900/72">
                  {tour.exclusions.map((exc) => (
                    <li key={exc} className="flex items-start gap-2.5">
                      <XIcon className="w-4 h-4 text-forest-900/45 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Sticky Enquiry & Booking Form */}
          <aside id="tour-enquiry-form" className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div className="p-6 sm:p-8 rounded-2xl bg-forest-50 border border-forest-900/12">
              <EnquiryForm
                defaultTour={tour.title}
                heading={`Book ${tour.shortTitle}`}
                subheading="Get batch dates, custom group rates, and instant answers from Manali."
              />
            </div>

            <div className="p-5 rounded-xl border border-forest-900/12 bg-white space-y-3">
              <p className="text-xs font-semibold text-forest-900/60">
                Prefer speaking directly with a trip captain?
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-sm tabular-nums text-forest-900">
                {SITE_CONFIG.contact.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    className="inline-flex items-center gap-1.5 hover:text-summit-600 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-summit-600" aria-hidden="true" />
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Tours */}
      {relatedTours.length > 0 && (
        <section className="py-14 bg-forest-50 border-t border-forest-900/8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-4 mb-8">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-forest-900">
                Pair This With More Himalayan Experiences
              </h2>
              <Link
                to="/tours"
                className="text-sm font-semibold text-forest-900 hover:text-summit-600 whitespace-nowrap"
              >
                All 18 Tours →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedTours.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/${rel.slug}`}
                  className="group bg-white rounded-xl overflow-hidden border border-forest-900/10 hover:border-forest-900/30 transition-colors"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-forest-900">
                    <SmartImage
                      src={rel.image}
                      alt={rel.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <p className="text-xs text-forest-900/60">
                      {rel.region} · {rel.duration}
                    </p>
                    <h3 className="font-display text-lg font-bold text-forest-900 group-hover:text-summit-600 transition-colors">
                      {rel.title}
                    </h3>
                    <div className="flex items-center justify-between pt-2 text-sm">
                      <span className="font-mono font-semibold text-forest-900 tabular-nums">
                        {rel.priceDemo}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-summit-600">
                        Explore <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
