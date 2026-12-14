import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { InstagramIcon, FacebookIcon, YouTubeIcon, WhatsAppIcon } from './SocialIcons';

const REGIONAL_LINKS = [
  { label: 'Ladakh Tours', to: '/ladakh-tours' },
  { label: 'Spiti Tours', to: '/spiti-tours' },
  { label: 'Lahaul Tours', to: '/lahaul-tours' },
  { label: 'Kashmir Tours', to: '/kashmir-tours' },
  { label: 'Srinagar Tours', to: '/srinagar-tours' },
  { label: 'Dharamshala Tea Gardens', to: '/dharamshala-tea-garden-tours' },
  { label: 'Dalai Lama Temple Tours', to: '/dalai-lama-temple-tours' },
];

const ACTIVITY_LINKS = [
  { label: 'Himalayan Treks', to: '/treks' },
  { label: 'Day Hikes', to: '/day-hikes' },
  { label: 'Camping Tours', to: '/camping-tours' },
  { label: 'Jeep Safaris', to: '/jeep-safaris' },
  { label: 'Skiing Courses', to: '/skiing-courses' },
  { label: 'Cycling Trails', to: '/cycling-trails' },
  { label: 'Group Tours', to: '/group-tours' },
  { label: 'Lahaul Toys Activity', to: '/lahaul-toys' },
];

const DINING_AND_COMPANY_LINKS = [
  { label: 'Bonfire Dinner Packages', to: '/bonfire-dinners' },
  { label: 'Rover-Side Dinners & Lunches', to: '/rover-side-dining' },
  { label: 'Alpine Picnic Lunches', to: '/picnic-lunches' },
  { label: 'About Us', to: '/about' },
  { label: 'Past Trip Gallery', to: '/gallery' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Travel Journal (Blog)', to: '/blog' },
  { label: 'Contact Us', to: '/contact' },
];

export function Footer() {
  return (
    <footer className="bg-forest-950 text-white/85 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Contact */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <Link
                to="/"
                className="font-display text-2xl font-bold text-white tracking-tight inline-block"
              >
                Shepherd in Mountains
              </Link>
              <p className="mt-2 text-sm text-white/70 leading-relaxed max-w-sm">
                Mountain adventure expeditions across Ladakh, Spiti, Lahaul, Kashmir, Srinagar, and
                Dharamshala — crafted from our base in Manali, Himachal Pradesh.
              </p>
            </div>

            <div className="space-y-3 text-sm text-white/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-summit-400 shrink-0 mt-1" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.address.full}</span>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-summit-400 shrink-0 mt-1" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono tabular-nums text-xs sm:text-sm">
                  {SITE_CONFIG.contact.phones.map((p) => (
                    <a
                      key={p.display}
                      href={p.href}
                      className="hover:text-white transition-colors"
                    >
                      {p.display}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-summit-400 shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-1 text-sm">
                  <div>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.emails.support.address}`}
                      className="hover:text-white transition-colors"
                    >
                      {SITE_CONFIG.contact.emails.support.address}
                    </a>{' '}
                    <span className="text-white/50">({SITE_CONFIG.contact.emails.support.label})</span>
                  </div>
                  <div>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.emails.partner.address}`}
                      className="hover:text-white transition-colors"
                    >
                      {SITE_CONFIG.contact.emails.partner.address}
                    </a>{' '}
                    <span className="text-white/50">({SITE_CONFIG.contact.emails.partner.label})</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={SITE_CONFIG.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/15 text-white/80 hover:text-white hover:border-summit-400 transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.social.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/15 text-white/80 hover:text-white hover:border-summit-400 transition-colors"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.social.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/15 text-white/80 hover:text-white hover:border-summit-400 transition-colors"
              >
                <YouTubeIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.social.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-white/15 text-white/80 hover:text-white hover:border-summit-400 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Regional Tours */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide mb-4">
              Regional Expeditions
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {REGIONAL_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Activities */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide mb-4">
              Adventures
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {ACTIVITY_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Dining & Company */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide mb-4">
              Dining & Company
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {DINING_AND_COMPANY_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
          <p>
            © {new Date().getFullYear()} Shepherd in Mountains (shepherdholidays.com). All rights
            reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
