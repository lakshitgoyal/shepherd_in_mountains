import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { InstagramIcon, FacebookIcon, YouTubeIcon, WhatsAppIcon } from './SocialIcons';

interface NavbarProps {
  onOpenBooking: (defaultTour?: string) => void;
}

const PRIMARY_LINKS = [
  { label: 'Tours', to: '/tours' },
  { label: 'Dining', to: '/bonfire-dinners' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const MOBILE_EXTRA_LINKS = [
  { label: 'Ladakh Tours', to: '/ladakh-tours' },
  { label: 'Spiti Valley Tours', to: '/spiti-tours' },
  { label: 'Kashmir Tours', to: '/kashmir-tours' },
  { label: 'Himalayan Treks', to: '/treks' },
  { label: 'Camping Tours', to: '/camping-tours' },
  { label: 'Jeep Safaris', to: '/jeep-safaris' },
  { label: 'Rover-Side Dining', to: '/rover-side-dining' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Travel Journal', to: '/blog' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-forest-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean wordmark */}
        <Link
          to="/"
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-forest-900 hover:text-forest-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-600 rounded"
        >
          Shepherd in Mountains
        </Link>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-forest-900/75"
        >
          {PRIMARY_LINKS.map((item) => {
            const isActive =
              location.pathname === item.to ||
              (item.to === '/tours' && location.pathname.endsWith('-tours'));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors hover:text-forest-900 relative after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:transition-transform after:origin-left ${
                  isActive
                    ? 'text-forest-900 font-semibold after:bg-summit-600 after:scale-x-100'
                    : 'after:bg-forest-900 after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Social links + 1 primary CTA */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <div className="hidden md:flex items-center gap-1.5 text-forest-900/65">
            <a
              href={SITE_CONFIG.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shepherd in Mountains on Instagram"
              className="p-2 rounded-lg hover:text-forest-900 hover:bg-forest-50 transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href={SITE_CONFIG.social.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shepherd in Mountains on Facebook"
              className="p-2 rounded-lg hover:text-forest-900 hover:bg-forest-50 transition-colors"
            >
              <FacebookIcon className="w-4 h-4" />
            </a>
            <a
              href={SITE_CONFIG.social.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shepherd in Mountains on YouTube"
              className="p-2 rounded-lg hover:text-forest-900 hover:bg-forest-50 transition-colors"
            >
              <YouTubeIcon className="w-4 h-4" />
            </a>
            <a
              href={SITE_CONFIG.social.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Shepherd in Mountains on WhatsApp"
              className="p-2 rounded-lg hover:text-forest-900 hover:bg-forest-50 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="px-4 py-2 text-sm font-semibold text-white bg-summit-600 hover:bg-summit-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900"
          >
            Book Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-forest-900 hover:bg-forest-50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-forest-900/10 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="px-4 py-5 space-y-6">
            <nav aria-label="Mobile Primary Navigation" className="grid grid-cols-1 gap-1">
              {PRIMARY_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="px-3 py-3 text-base font-medium text-forest-900 hover:bg-forest-50 rounded-lg transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="pt-4 border-t border-forest-900/10">
              <p className="px-3 text-xs font-medium text-forest-900/55 mb-2">
                Popular Expeditions & Pages
              </p>
              <div className="grid grid-cols-2 gap-1">
                {MOBILE_EXTRA_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="px-3 py-2.5 text-sm text-forest-900/80 hover:text-forest-900 hover:bg-forest-50 rounded-lg transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-forest-900/10 px-3 space-y-4">
              <a
                href={SITE_CONFIG.contact.phones[0].href}
                className="flex items-center gap-2 text-sm font-medium text-forest-900 font-mono tabular-nums"
              >
                <Phone className="w-4 h-4 text-summit-600" />
                {SITE_CONFIG.contact.phones[0].display}
              </a>

              <div className="flex items-center gap-3">
                <a
                  href={SITE_CONFIG.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-lg border border-forest-900/15 text-forest-900"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={SITE_CONFIG.social.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-lg border border-forest-900/15 text-forest-900"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href={SITE_CONFIG.social.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-lg border border-forest-900/15 text-forest-900"
                >
                  <YouTubeIcon className="w-4 h-4" />
                </a>
                <a
                  href={SITE_CONFIG.social.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-lg border border-forest-900/15 text-forest-900"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
