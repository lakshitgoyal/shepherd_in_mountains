import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Compass, Users, Mountain } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useSeo } from '../hooks/useSeo';
import { SmartImage } from '../components/SmartImage';

interface AboutPageProps {
  onOpenBooking: (defaultTour?: string) => void;
}

const PRINCIPLES = [
  {
    icon: Compass,
    title: 'Born on Himachal & Kashmir Trails',
    body: 'Based right on Circuit House Road in Manali, we personally scout passes, check snowlines, and inspect every homestay and riverside camp before our travelers arrive.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety Without Compromising Adventure',
    body: 'Every high-altitude Ladakh and Spiti jeep carries portable oxygen, pulse oximeters, and recovery gear. Our trek leads hold recognized mountaineering and wilderness first-aid certifications.',
  },
  {
    icon: Users,
    title: 'Curated Community Energy (Ages 18–45)',
    body: 'Whether you arrive solo, as a couple, with college friends, or a corporate crew, we design itineraries that balance thrilling days with warm bonfire evenings.',
  },
  {
    icon: Mountain,
    title: 'Community-First Mountain Travel',
    body: 'From local Lahaul Toys village craft hosts to family-run Spitian kitchens and Kangra tea guides, your journey directly supports mountain livelihoods across six regions.',
  },
];

export function AboutPage({ onOpenBooking }: AboutPageProps) {
  useSeo({
    title: 'About Shepherd in Mountains – Local Himalayan Adventure Team in Manali',
    description:
      'Meet Shepherd in Mountains, a mountain adventure travel company based in Manali, Himachal Pradesh operating Ladakh, Spiti, Lahaul, Kashmir & Dharamshala tours.',
    canonicalPath: '/about',
  });

  return (
    <div className="bg-white">
      <section className="bg-forest-900 text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-medium text-summit-400">
              About Shepherd in Mountains · Manali, Himachal Pradesh
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              Led by Mountain Locals. Built for Modern Explorers.
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Shepherd in Mountains started with a simple conviction: the best Himalayan journeys happen
              past the last tourist bus parking lot—on quiet dirt passes, cedar-lined campfires, and
              shared tables with mountain families.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 rounded-2xl overflow-hidden min-h-[320px] bg-forest-900">
            <SmartImage
              src={SITE_CONFIG.images.trek}
              alt="Shepherd in Mountains trek group hiking through green Himalayan alpine meadows"
              className="w-full h-full lg:h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-forest-900">
              Six Iconic Regions, One Grounded Team
            </h2>
            <p className="text-base text-forest-900/78 leading-relaxed">
              Operating across Ladakh, Spiti Valley, Lahaul, Kashmir, Srinagar, and Dharamshala,
              our crew designs active trips for travelers aged 18 to 45 who crave genuine mountain
              character over cookie-cutter hotel checklists.
            </p>
            <p className="text-base text-forest-900/78 leading-relaxed">
              Whether you want to learn alpine skiing in Solang Valley, pedal mountain bikes past
              apple orchards, cross Khardung La in a 4x4 safari jeep, experience traditional Lahaul
              village craft, or share a lantern-lit rover-side dinner beneath starry skies, our team
              in Manali plans every kilometer in-house.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="px-5 py-3 text-sm font-semibold text-white bg-summit-600 hover:bg-summit-700 rounded-lg transition-colors cursor-pointer"
              >
                Plan a Trip With Us
              </button>
              <Link
                to="/tours"
                className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-semibold text-forest-900 border border-forest-900/20 hover:border-forest-900 rounded-lg transition-colors"
              >
                Explore All 18 Tours
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-forest-50 border-y border-forest-900/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-forest-900">
              How We Run Every Expedition
            </h2>
            <p className="text-sm sm:text-base text-forest-900/70 mt-2">
              Four commitments behind every Shepherd in Mountains itinerary.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRINCIPLES.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="p-6 sm:p-7 rounded-xl bg-white border border-forest-900/10 space-y-3"
                >
                  <Icon className="w-5 h-5 text-summit-600" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold text-forest-900">{p.title}</h3>
                  <p className="text-sm text-forest-900/75 leading-relaxed">{p.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
