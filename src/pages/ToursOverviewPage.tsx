import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { TOURS, CATEGORY_LABELS, TourCategoryGroup } from '../data/tours';
import { useSeo } from '../hooks/useSeo';
import { SmartImage } from '../components/SmartImage';

interface ToursOverviewPageProps {
  onOpenBooking: (defaultTour?: string) => void;
}

export function ToursOverviewPage({ onOpenBooking }: ToursOverviewPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<TourCategoryGroup | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useSeo({
    title: 'All Himalayan Tours, Treks, Safaris & Bonfire Packages | Shepherd in Mountains',
    description:
      'Browse all 18 Himalayan tour categories by Shepherd in Mountains: Ladakh, Spiti, Lahaul, Kashmir, Srinagar, Dharamshala tea gardens, treks, camping, skiing, cycling & bonfire dinners.',
    canonicalPath: '/tours',
    keywords:
      'adventure tours India, Ladakh tour packages, Spiti valley trip, Kashmir tour packages, Himalayan treks, camping trips Himachal',
  });

  const filteredTours = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TOURS.filter((tour) => {
      const matchesCat = selectedCategory === 'all' || tour.category === selectedCategory;
      const matchesQuery =
        !q ||
        tour.title.toLowerCase().includes(q) ||
        tour.region.toLowerCase().includes(q) ||
        tour.shortDescription.toLowerCase().includes(q) ||
        tour.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="bg-forest-900 text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-medium text-summit-400">
              All 18 Himalayan Experiences · Himachal Pradesh, Ladakh & Kashmir
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              Himalayan Adventure Tours & Mountain Activities
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Filter by regional expedition, trek, mountain sport, or evening bonfire dining. Every
              category below opens a dedicated itinerary with highlights, inclusions, and demo
              pricing.
            </p>
          </div>
        </div>
      </section>

      {/* Filters & Search Bar */}
      <section className="border-b border-forest-900/10 bg-forest-50 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter tours by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {(Object.keys(CATEGORY_LABELS) as Array<TourCategoryGroup | 'all'>).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-forest-900 text-white'
                      : 'bg-white text-forest-900/75 border border-forest-900/12 hover:text-forest-900'
                  }`}
                >
                  {CATEGORY_LABELS[cat]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-forest-900/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Ladakh, skiing, bonfire..."
              aria-label="Search tours by destination or activity"
              className="w-full pl-10 pr-4 py-2 text-sm bg-white text-forest-900 border border-forest-900/15 rounded-lg placeholder:text-forest-900/45 focus:outline-none focus:border-forest-800"
            />
          </div>
        </div>
      </section>

      {/* Tours Grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs sm:text-sm text-forest-900/60 mb-6 font-mono tabular-nums">
            Showing {filteredTours.length} of {TOURS.length} tour categories
          </p>

          {filteredTours.length === 0 ? (
            <div className="p-10 rounded-2xl border border-forest-900/12 bg-forest-50 text-center space-y-3">
              <h2 className="font-display text-xl font-bold text-forest-900">
                No matching tours found
              </h2>
              <p className="text-sm text-forest-900/70">
                Try clearing your search or switching back to All Experiences.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="px-4 py-2 text-sm font-semibold text-white bg-forest-900 rounded-lg cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredTours.map((tour) => (
                <article
                  key={tour.slug}
                  className="group rounded-2xl overflow-hidden border border-forest-900/12 bg-white flex flex-col justify-between hover:border-forest-900/30 transition-colors"
                >
                  <div>
                    <Link
                      to={`/${tour.slug}`}
                      className="block aspect-[4/3] overflow-hidden bg-forest-900"
                    >
                      <SmartImage
                        src={tour.image}
                        alt={tour.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </Link>

                    <div className="p-6 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-x-2 text-xs text-forest-900/60">
                        <span>{tour.region}</span>
                        <span aria-hidden="true">·</span>
                        <span>{tour.duration}</span>
                        <span aria-hidden="true">·</span>
                        <span>{tour.difficulty}</span>
                      </div>

                      <h2 className="font-display text-xl font-bold text-forest-900">
                        <Link
                          to={`/${tour.slug}`}
                          className="hover:text-summit-600 transition-colors"
                        >
                          {tour.title}
                        </Link>
                      </h2>

                      <p className="text-sm text-forest-900/72 leading-relaxed">
                        {tour.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-forest-900/8 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-xs text-forest-900/55 block">Demo Starting Price</span>
                      <span className="font-mono text-lg font-semibold text-forest-900 tabular-nums">
                        {tour.priceDemo}
                      </span>
                      <span className="text-xs text-forest-900/60"> / {tour.priceUnit}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        to={`/${tour.slug}`}
                        className="inline-flex items-center gap-1 px-3.5 py-2 text-xs sm:text-sm font-semibold text-forest-900 border border-forest-900/18 hover:border-forest-900 rounded-lg transition-colors whitespace-nowrap"
                      >
                        Itinerary
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => onOpenBooking(tour.title)}
                        className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-summit-600 hover:bg-summit-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Enquire
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
