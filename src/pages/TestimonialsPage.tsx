import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/testimonials';
import { useSeo } from '../hooks/useSeo';

interface TestimonialsPageProps {
  onOpenBooking: (defaultTour?: string) => void;
}

export function TestimonialsPage({ onOpenBooking }: TestimonialsPageProps) {
  useSeo({
    title: 'Traveler Reviews & Testimonials | Shepherd in Mountains',
    description:
      'Read verified stories from solo travelers, couples, friends, and college groups who explored Ladakh, Spiti Valley, Kashmir, Manali & Dharamshala with Shepherd in Mountains.',
    canonicalPath: '/testimonials',
  });

  return (
    <div className="bg-white">
      <section className="bg-forest-900 text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-medium text-summit-400">
              Traveler Stories · Solo · Couples · Friends · College Crews
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              What Travelers Say After Coming Down From the Passes
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Real feedback from guests who joined our Spiti road trips, Ladakh 4x4 loops, Solang
              skiing batches, beginner Himalayan treks, and rover-side dinners.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="p-6 sm:p-7 rounded-2xl border border-forest-900/12 bg-white flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-forest-900/60">
                    <span>{item.date}</span>
                    <span>{item.city}</span>
                  </div>
                  <p className="text-sm sm:text-base text-forest-900/85 leading-relaxed">
                    “{item.quote}”
                  </p>
                </div>

                <footer className="pt-4 border-t border-forest-900/8 space-y-2">
                  <p className="text-xs font-semibold text-forest-700">{item.highlightOutcome}</p>
                  <div>
                    <p className="text-sm font-bold text-forest-900">
                      {item.name} ({item.age})
                    </p>
                    <p className="text-xs text-forest-900/60">{item.travelerType}</p>
                  </div>
                  <Link
                    to={`/${item.tripSlug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-summit-600 hover:text-summit-700 pt-1"
                  >
                    {item.tripTaken}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="mt-14 p-8 sm:p-10 rounded-2xl bg-forest-900 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Ready to Write Your Own Mountain Story?
              </h2>
              <p className="text-sm text-white/75">
                Tell us when you can get away—we will match you with an upcoming batch or build a
                private itinerary.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="px-6 py-3.5 text-sm font-semibold text-white bg-summit-600 hover:bg-summit-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Enquire Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
