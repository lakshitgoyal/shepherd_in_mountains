import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight, Camera } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/gallery';
import { useSeo } from '../hooks/useSeo';
import { SmartImage } from '../components/SmartImage';

interface GalleryPageProps {
  onOpenBooking: (defaultTour?: string) => void;
}

const REGIONS = [
  'All Photos',
  'Ladakh & Lahaul',
  'Spiti Valley',
  'Treks & Meadows',
  'Bonfire & Camping',
  'Dharamshala & Kashmir',
] as const;

export function GalleryPage({ onOpenBooking }: GalleryPageProps) {
  const [selectedRegion, setSelectedRegion] = useState<string>('All Photos');
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  useSeo({
    title: 'Himalayan Trip Photo Gallery | Shepherd in Mountains',
    description:
      'Explore photos from Shepherd in Mountains past expeditions across Ladakh, Spiti Valley, Himalayan treks, Dharamshala tea gardens, camping & bonfire dinners.',
    canonicalPath: '/gallery',
  });

  const visiblePhotos =
    selectedRegion === 'All Photos'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.region === selectedRegion);

  return (
    <div className="bg-white">
      <section className="bg-forest-900 text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-medium text-summit-400">
              Field Archive · Himachal Pradesh, Ladakh & Kashmir
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              Moments From Our Past Himalayan Expeditions
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              High passes at sunrise, alpine meadow trails, Kangra tea slopes, and crackling bonfire
              tables. Click any photograph to view full screen or jump to its itinerary.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Filter gallery by region"
            className="flex flex-wrap items-center gap-2 mb-8"
          >
            {REGIONS.map((reg) => {
              const active = selectedRegion === reg;
              return (
                <button
                  key={reg}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedRegion(reg)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-forest-900 text-white'
                      : 'bg-forest-50 text-forest-900/75 border border-forest-900/12 hover:text-forest-900'
                  }`}
                >
                  {reg}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visiblePhotos.map((photo) => (
              <figure
                key={photo.id}
                className="group rounded-xl overflow-hidden border border-forest-900/12 bg-white flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  className="aspect-[4/3] overflow-hidden bg-forest-900 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-summit-600"
                >
                  <SmartImage
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
                <figcaption className="p-4 flex-1 flex flex-col justify-between space-y-2.5">
                  <div>
                    <p className="text-xs text-forest-900/55">{photo.location}</p>
                    <h2 className="font-display text-base font-bold text-forest-900 mt-0.5">
                      {photo.title}
                    </h2>
                    <p className="text-xs text-forest-900/72 mt-1 leading-relaxed">
                      {photo.caption}
                    </p>
                  </div>
                  <Link
                    to={`/${photo.tripSlug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-summit-600 hover:text-summit-700 pt-1"
                  >
                    See this tour
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Client Photo Swap Ready Banner */}
          <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-forest-50 border border-forest-900/12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <Camera className="w-6 h-6 text-summit-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-display text-xl font-bold text-forest-900">
                  Traveled With Shepherd in Mountains? Share Your Shots
                </h2>
                <p className="text-sm text-forest-900/72 mt-1">
                  Tag <span className="font-semibold text-forest-900">@shepherdholidays</span> on
                  Instagram or send your favorite trip photos on WhatsApp to be featured in our
                  seasonal Himalayan photo archive.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="px-5 py-3 text-sm font-semibold text-white bg-summit-600 hover:bg-summit-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Next Departure
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
          className="fixed inset-0 z-50 bg-forest-950/90 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-forest-950">
              <SmartImage
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close photo viewer"
                className="absolute top-3 right-3 w-10 h-10 inline-flex items-center justify-center rounded-full bg-forest-950/75 text-white hover:bg-forest-950 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-forest-900/60">
                  {lightboxPhoto.region} · {lightboxPhoto.location}
                </p>
                <h3 className="font-display text-xl font-bold text-forest-900">
                  {lightboxPhoto.title}
                </h3>
                <p className="text-sm text-forest-900/75 mt-1">{lightboxPhoto.caption}</p>
              </div>
              <Link
                to={`/${lightboxPhoto.tripSlug}`}
                onClick={() => setLightboxPhoto(null)}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-summit-600 hover:bg-summit-700 rounded-lg whitespace-nowrap shrink-0 text-center"
              >
                View Itinerary
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
