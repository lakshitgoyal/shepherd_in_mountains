import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Compass, ShieldCheck, Users, MapPin, Phone } from 'lucide-react';
import { TOURS, CATEGORY_LABELS, TourCategoryGroup } from '../data/tours';
import { TESTIMONIALS } from '../data/testimonials';
import { INSTAGRAM_FEED } from '../data/gallery';
import { SITE_CONFIG } from '../data/siteConfig';
import { useSeo } from '../hooks/useSeo';
import { SmartImage } from '../components/SmartImage';
import { EnquiryForm } from '../components/EnquiryForm';
import { InstagramIcon } from '../components/SocialIcons';

interface HomePageProps {
  onOpenBooking: (defaultTour?: string) => void;
}

const FEATURED_SLUGS = [
  'ladakh-tours',
  'spiti-tours',
  'treks',
  'dharamshala-tea-garden-tours',
  'kashmir-tours',
];

const WHY_CHOOSE_ITEMS = [
  {
    num: '01.',
    title: 'Local Manali & Kashmir Expedition Crew',
    detail:
      'Operated directly from Circuit House Road, Manali — no middlemen brokers. Our drivers and guides grew up on these passes.',
  },
  {
    num: '02.',
    title: 'High-Altitude Safety as Standard',
    detail:
      'Every Ladakh, Spiti, and trek departure carries portable oxygen, pulse oximeters, route permits, and certified mountain leaders.',
  },
  {
    num: '03.',
    title: 'Built for Solo, Friends & College Crews',
    detail:
      'Curated small groups (ages 18–45) with female-friendly vetted stays, natural ice-breakers, and zero rushed tourist traps.',
  },
  {
    num: '04.',
    title: 'Signature Overland & Bonfire Hospitality',
    detail:
      'From 4x4 rover-side lunches at 13,000 ft to lantern-lit cedar bonfires in Sethan and Jispa, every evening feels earned.',
  },
];

export function HomePage({ onOpenBooking }: HomePageProps) {
  const [activeCategory, setActiveCategory] = useState<TourCategoryGroup | 'all'>('all');

  useSeo({
    title: 'Shepherd in Mountains – Himalayan Adventure Tours, Treks & Expeditions',
    description:
      'Adventure Begins Where Roads End. Explore Ladakh tour packages, Spiti Valley trips, Himalayan treks, Kashmir tours, camping, jeep safaris & bonfire dinners from Manali.',
    canonicalPath: '/',
    keywords:
      'Ladakh tour packages, Spiti valley trip, Himalayan treks for beginners, Kashmir tour packages, Dharamshala tea garden tour, adventure tours India, camping trips Himachal',
  });

  const featuredTours = FEATURED_SLUGS.map((slug) => TOURS.find((t) => t.slug === slug)!).filter(
    Boolean
  );

  const filteredTours =
    activeCategory === 'all' ? TOURS : TOURS.filter((t) => t.category === activeCategory);

  const diningTours = TOURS.filter((t) => t.category === 'dining');

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative bg-forest-950 text-white overflow-hidden">
        <div className="relative min-h-[78vh] lg:min-h-[82vh] flex items-end">
          <div className="absolute inset-0">
            <SmartImage
              src={SITE_CONFIG.images.hero}
              alt="4x4 overland mountain expedition vehicle overlooking snow-capped Himalayan peaks along a high pass road"
              priority
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/55 to-forest-950/25"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 pb-14 lg:pb-20">
            <div className="max-w-3xl space-y-5">
              <p className="text-xs sm:text-sm font-medium text-white/80 tracking-wide">
                Himachal Pradesh & Jammu & Kashmir · Ladakh · Spiti · Lahaul · Dharamshala
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
                Adventure Begins Where Roads End.
              </h1>

              <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
                Guided Himalayan road trips, beginner-to-alpine treks, 4x4 jeep safaris, winter
                skiing courses, and starlit bonfire dinners crafted for solo explorers, friends,
                couples, and college groups.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-summit-600 hover:bg-summit-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Enquire & Plan Trip
                </button>
                <Link
                  to="/tours"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm sm:text-base font-medium text-white bg-white/10 hover:bg-white/18 border border-white/25 rounded-lg transition-colors whitespace-nowrap"
                >
                  Explore All 18 Tours
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Clean 4-column proof strip directly below hero */}
        <div className="relative z-10 bg-forest-950 border-t border-white/12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="font-mono text-xl sm:text-2xl font-semibold text-white tabular-nums">
                6 Regions
              </p>
              <p className="text-xs sm:text-sm text-white/65 mt-0.5">
                Ladakh, Spiti, Lahaul, Kashmir, Srinagar & Dharamshala
              </p>
            </div>
            <div>
              <p className="font-mono text-xl sm:text-2xl font-semibold text-white tabular-nums">
                18 Experiences
              </p>
              <p className="text-xs sm:text-sm text-white/65 mt-0.5">
                Road trips, treks, skiing, cycling, safaris & dining
              </p>
            </div>
            <div>
              <p className="font-mono text-xl sm:text-2xl font-semibold text-white tabular-nums">
                18–45 Crew
              </p>
              <p className="text-xs sm:text-sm text-white/65 mt-0.5">
                Solo-friendly, couples, friends & college batches
              </p>
            </div>
            <div>
              <p className="font-mono text-xl sm:text-2xl font-semibold text-white tabular-nums">
                Manali Base
              </p>
              <p className="text-xs sm:text-sm text-white/65 mt-0.5">
                Direct local ops on Circuit House Road, Kullu
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED EXPEDITIONS ASYMMETRIC BENTO GRID */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-summit-600 mb-2">
                01. Signature Expeditions
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-forest-900 tracking-tight">
                High-Pass Road Trips & Iconic Himalayan Trails
              </h2>
            </div>
            <Link
              to="/tours"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 hover:text-summit-600 transition-colors whitespace-nowrap"
            >
              Browse all categories
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {featuredTours.map((tour, idx) => {
              const spanClass =
                idx === 0
                  ? 'lg:col-span-7 min-h-[380px]'
                  : idx === 1
                    ? 'lg:col-span-5 min-h-[380px]'
                    : 'lg:col-span-4 min-h-[340px]';

              return (
                <Link
                  key={tour.slug}
                  to={`/${tour.slug}`}
                  className={`group relative rounded-2xl overflow-hidden bg-forest-900 flex flex-col justify-end ${spanClass}`}
                >
                  <div className="absolute inset-0">
                    <SmartImage
                      src={tour.image}
                      alt={tour.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/35 to-transparent"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="relative z-10 p-6 sm:p-7 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/80 font-medium">
                      <span>{tour.region}</span>
                      <span aria-hidden="true">·</span>
                      <span>{tour.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{tour.maxAltitude}</span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-[1.65rem] font-bold text-white leading-snug">
                      {tour.title}
                    </h3>

                    <p className="text-sm text-white/80 line-clamp-2 max-w-xl">
                      {tour.shortDescription}
                    </p>

                    <div className="pt-2 flex items-center justify-between gap-4 border-t border-white/15">
                      <div className="text-sm text-white">
                        <span className="text-white/65">From </span>
                        <span className="font-mono font-semibold tabular-nums">
                          {tour.priceDemo}
                        </span>
                        <span className="text-xs text-white/65"> / {tour.priceUnit}</span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-summit-400 group-hover:translate-x-1 transition-transform whitespace-nowrap">
                        View Itinerary
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ALL 18 ADVENTURES DIRECTORY WITH INTERACTIVE FILTERS */}
      <section className="py-16 lg:py-24 bg-forest-50 border-y border-forest-900/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-summit-600 mb-2">
                02. Every Himalayan Way to Travel
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-forest-900 tracking-tight">
                Explore All 18 Tour Categories & Mountain Activities
              </h2>
              <p className="text-sm sm:text-base text-forest-900/70 mt-2">
                From Ladakh & Spiti circuits to Solang skiing courses, cycling trails, Lahaul Toys
                cultural walks, and rover-side dinners.
              </p>
            </div>

            {/* Interactive filter controls */}
            <div
              role="tablist"
              aria-label="Filter experiences by category"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-forest-900/12 rounded-xl"
            >
              {(Object.keys(CATEGORY_LABELS) as Array<TourCategoryGroup | 'all'>).map((cat) => {
                const isSelected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-forest-900 text-white'
                        : 'text-forest-900/75 hover:text-forest-900 hover:bg-forest-50'
                    }`}
                  >
                    {CATEGORY_LABELS[cat]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTours.map((tour) => (
              <article
                key={tour.slug}
                className="bg-white rounded-xl border border-forest-900/10 hover:border-forest-900/25 transition-colors flex flex-col justify-between p-5 sm:p-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-forest-900/60">
                    <span>
                      {tour.categoryLabel} · {tour.region}
                    </span>
                    <span className="font-mono tabular-nums shrink-0">{tour.duration}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-forest-900">
                    <Link
                      to={`/${tour.slug}`}
                      className="hover:text-summit-600 transition-colors"
                    >
                      {tour.title}
                    </Link>
                  </h3>

                  <p className="text-sm text-forest-900/72 leading-relaxed">
                    {tour.shortDescription}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-forest-900/8 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xs text-forest-900/55 block">Starting (Demo)</span>
                    <span className="font-mono text-base font-semibold text-forest-900 tabular-nums">
                      {tour.priceDemo}
                    </span>
                    <span className="text-xs text-forest-900/60"> / {tour.priceUnit}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      to={`/${tour.slug}`}
                      className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-forest-900 border border-forest-900/18 hover:border-forest-900 rounded-lg transition-colors whitespace-nowrap"
                    >
                      Details
                    </Link>
                    <button
                      type="button"
                      onClick={() => onOpenBooking(tour.title)}
                      className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-summit-600 hover:bg-summit-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Book
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DEDICATED BONFIRE DINNERS & ROVER-SIDE DINING SHOWCASE */}
      <section className="py-16 lg:py-24 bg-forest-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 rounded-2xl overflow-hidden min-h-[340px] lg:min-h-[480px] relative">
              <SmartImage
                src={SITE_CONFIG.images.bonfire}
                alt="Crackling mountain bonfire beside an overland 4x4 safari rover and lantern-lit wooden dinner table in Manali"
                className="w-full h-full lg:h-full object-cover"
              />
              <div
                className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-forest-950/90 to-transparent"
              >
                <p className="text-xs text-summit-400 font-medium">
                  Hosted Nightly in Manali, Sethan & Jispa
                </p>
                <p className="font-display text-lg font-semibold text-white mt-0.5">
                  Seasoned cedar firepits, live charcoal BBQ & copper-pot mountain feasts.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div>
                <p className="text-sm font-semibold text-summit-400 mb-2">
                  03. Signature Campfire & Overland Dining
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Bonfire Dinner Packages & Rover-Side Dining
                </h2>
                <p className="text-sm sm:text-base text-white/75 mt-3 leading-relaxed">
                  Whether you are celebrating with friends, planning a romantic starlit evening, or
                  hosting a college crew after a trek, our outdoor dining experiences turn secret
                  Himalayan clearings into your private table.
                </p>
              </div>

              <div className="divide-y divide-white/12 border-y border-white/12">
                {diningTours.map((item) => (
                  <div
                    key={item.slug}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <Link
                        to={`/${item.slug}`}
                        className="font-display text-lg font-semibold text-white hover:text-summit-400 transition-colors inline-flex items-center gap-2"
                      >
                        {item.title}
                        <ArrowRight className="w-4 h-4 text-summit-400" />
                      </Link>
                      <p className="text-xs sm:text-sm text-white/70">{item.tagline}</p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                      <div className="text-left sm:text-right">
                        <span className="font-mono text-base font-semibold text-white tabular-nums block">
                          {item.priceDemo}
                        </span>
                        <span className="text-xs text-white/60">{item.priceUnit} (Demo)</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenBooking(item.title)}
                        className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-summit-600 hover:bg-summit-500 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Reserve
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/bonfire-dinners"
                  className="px-5 py-3 text-sm font-semibold text-forest-950 bg-white hover:bg-forest-50 rounded-lg transition-colors whitespace-nowrap"
                >
                  Explore Bonfire Packages
                </Link>
                <Link
                  to="/rover-side-dining"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-summit-400 transition-colors whitespace-nowrap"
                >
                  See Rover-Side Dining Menus
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US + ADJACENT TESTIMONIALS */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Why Choose Us */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-sm font-semibold text-summit-600">
                04. Why Travelers Trust Us
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-forest-900 tracking-tight">
                Built on Local Knowledge, Not Generic Packages
              </h2>
              <p className="text-sm sm:text-base text-forest-900/72 leading-relaxed">
                Operating out of Manali means we check road openings, snow lines, and homestay
                standards ourselves before every batch rolls out.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 hover:text-summit-600 transition-colors pt-1"
              >
                Read our Manali story
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.num}
                  className="p-6 rounded-xl bg-forest-50 border border-forest-900/8 space-y-2"
                >
                  <span className="font-mono text-sm font-semibold text-summit-600">
                    {item.num}
                  </span>
                  <h3 className="font-display text-lg font-bold text-forest-900">{item.title}</h3>
                  <p className="text-sm text-forest-900/72 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Adjacent Proof: Real Attributable Testimonials */}
          <div className="pt-12 border-t border-forest-900/10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-forest-900">
                  Stories from Past Trips
                </h3>
                <p className="text-sm text-forest-900/65 mt-1">
                  Solo travelers, couples, friend groups, and college batches who hit the passes
                  with us.
                </p>
              </div>
              <Link
                to="/testimonials"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-900 hover:text-summit-600 transition-colors whitespace-nowrap"
              >
                Read all reviews
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.slice(0, 3).map((item) => (
                <blockquote
                  key={item.id}
                  className="p-6 rounded-xl border border-forest-900/12 bg-white flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <p className="text-xs font-medium text-forest-900/60">
                      {item.tripTaken} · {item.date}
                    </p>
                    <p className="text-sm text-forest-900/85 leading-relaxed">“{item.quote}”</p>
                  </div>

                  <footer className="pt-4 border-t border-forest-900/8 space-y-1.5">
                    <p className="text-xs font-semibold text-forest-700">{item.highlightOutcome}</p>
                    <div className="text-sm font-semibold text-forest-900">
                      {item.name}{' '}
                      <span className="font-normal text-forest-900/60">
                        · {item.city}
                      </span>
                    </div>
                    <p className="text-xs text-forest-900/55">{item.travelerType}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. INSTAGRAM & PAST TRIP COMMUNITY FEED */}
      <section className="py-16 lg:py-20 bg-forest-50 border-t border-forest-900/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-semibold text-summit-600 mb-1.5">
                05. Live From the Passes
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-forest-900">
                Follow Our Trail Journal on Instagram
              </h2>
              <p className="text-sm text-forest-900/65 mt-1">
                {SITE_CONFIG.social.instagram.handle} · Daily dispatches from Manali, Ladakh, Spiti
                & Kashmir.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/gallery"
                className="px-4 py-2 text-sm font-semibold text-forest-900 border border-forest-900/18 hover:border-forest-900 rounded-lg transition-colors whitespace-nowrap"
              >
                Full Photo Gallery
              </Link>
              <a
                href={SITE_CONFIG.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-forest-900 hover:bg-forest-800 rounded-lg transition-colors whitespace-nowrap"
              >
                <InstagramIcon className="w-4 h-4" />
                Follow Us
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {INSTAGRAM_FEED.map((post) => (
              <a
                key={post.id}
                href={SITE_CONFIG.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-xl overflow-hidden border border-forest-900/10 flex flex-col"
              >
                <div className="aspect-square overflow-hidden bg-forest-900">
                  <SmartImage
                    src={post.image}
                    alt={post.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-forest-900/80 line-clamp-2 leading-relaxed">
                    {post.caption}
                  </p>
                  <div className="flex items-center justify-between text-[11px] text-forest-900/55 pt-1">
                    <span className="truncate">{post.location}</span>
                    <span className="font-mono tabular-nums shrink-0 ml-2">{post.likes} likes</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DIRECT ENQUIRY & MANALI DESK CONVERSION SECTION */}
      <section className="py-16 lg:py-24 bg-white border-t border-forest-900/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-sm font-semibold text-summit-600 mb-2">
                  Ready When You Are
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-forest-900 tracking-tight">
                  Get a Custom Himalayan Quote in Under 2 Hours
                </h2>
                <p className="text-sm sm:text-base text-forest-900/72 mt-3 leading-relaxed">
                  Tell us your travel window, group size, and dream route—whether it’s a solo seat
                  on our next Spiti batch, a college trek, or a private bonfire dinner in Manali.
                </p>
              </div>

              <div className="space-y-4 pt-2 text-sm text-forest-900/80">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-summit-600 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-forest-900">Customer Care (8 AM – 9 PM)</p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1 font-mono text-xs sm:text-sm tabular-nums">
                      {SITE_CONFIG.contact.phones.map((phone) => (
                        <a
                          key={phone.display}
                          href={phone.href}
                          className="hover:text-summit-600 transition-colors"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-summit-600 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-forest-900">Manali Base Office</p>
                    <p className="text-forest-900/70 mt-0.5">{SITE_CONFIG.contact.address.full}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-forest-50 border border-forest-900/8">
                    <Compass className="w-4 h-4 text-forest-800 mb-1.5" aria-hidden="true" />
                    <p className="text-xs font-semibold text-forest-900">Flexible Dates</p>
                    <p className="text-xs text-forest-900/65 mt-0.5">
                      Weekly batches & custom private departures
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-forest-50 border border-forest-900/8">
                    <ShieldCheck className="w-4 h-4 text-forest-800 mb-1.5" aria-hidden="true" />
                    <p className="text-xs font-semibold text-forest-900">Transparent Pricing</p>
                    <p className="text-xs text-forest-900/65 mt-0.5">
                      Clear inclusions & no hidden permit fees
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-forest-50 border border-forest-900/12 rounded-2xl p-6 sm:p-8">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
