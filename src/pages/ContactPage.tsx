import React from 'react';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useSeo } from '../hooks/useSeo';
import { EnquiryForm } from '../components/EnquiryForm';
import { InstagramIcon, FacebookIcon, YouTubeIcon, WhatsAppIcon } from '../components/SocialIcons';

export function ContactPage() {
  useSeo({
    title: 'Contact Shepherd in Mountains – Manali Office, Phone & Trip Enquiry',
    description:
      "Contact Shepherd in Mountains on Circuit House Road near Johnson's Cafe, Manali. Call +91 97367 44322 or enquire online for Ladakh, Spiti, Kashmir & Himachal tours.",
    canonicalPath: '/contact',
  });

  const { lat, lng } = SITE_CONFIG.contact.address.coordinates;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.012}%2C${lat - 0.008}%2C${lng + 0.012}%2C${lat + 0.008}&layer=mapnik&marker=${lat}%2C${lng}`;
  const directionsUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=16/${lat}/${lng}`;

  return (
    <div className="bg-white">
      <section className="bg-forest-900 text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-medium text-summit-400">
              Manali Expedition Base · Himachal Pradesh
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              Contact Shepherd in Mountains
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Call our Customer Care desk, drop by our office near Johnson’s Cafe on Circuit House
              Road in Manali, or send an enquiry below for custom routes and group quotes.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Details + Map */}
          <div className="lg:col-span-5 space-y-7">
            <div className="p-6 rounded-2xl bg-forest-50 border border-forest-900/12 space-y-5">
              <h2 className="font-display text-xl font-bold text-forest-900">
                Direct Contact Desk
              </h2>

              <div className="space-y-4 text-sm text-forest-900/80">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-summit-600 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-forest-900">Customer Care Numbers</p>
                    <ul className="mt-1 space-y-1 font-mono text-sm tabular-nums">
                      {SITE_CONFIG.contact.phones.map((phone) => (
                        <li key={phone.display}>
                          <a
                            href={phone.href}
                            className="hover:text-summit-600 transition-colors"
                          >
                            {phone.display}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-summit-600 shrink-0 mt-1" aria-hidden="true" />
                  <div className="space-y-1.5">
                    <p className="font-semibold text-forest-900">Email Desks</p>
                    <p>
                      <a
                        href={`mailto:${SITE_CONFIG.contact.emails.support.address}`}
                        className="font-medium text-forest-900 hover:text-summit-600 transition-colors"
                      >
                        {SITE_CONFIG.contact.emails.support.address}
                      </a>
                      <span className="block text-xs text-forest-900/60">
                        {SITE_CONFIG.contact.emails.support.label}
                      </span>
                    </p>
                    <p>
                      <a
                        href={`mailto:${SITE_CONFIG.contact.emails.partner.address}`}
                        className="font-medium text-forest-900 hover:text-summit-600 transition-colors"
                      >
                        {SITE_CONFIG.contact.emails.partner.address}
                      </a>
                      <span className="block text-xs text-forest-900/60">
                        {SITE_CONFIG.contact.emails.partner.label}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-summit-600 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-forest-900">Manali Office Address</p>
                    <p className="mt-0.5 text-forest-900/75">
                      {SITE_CONFIG.contact.address.line1}
                      <br />
                      {SITE_CONFIG.contact.address.line2}
                      <br />
                      {SITE_CONFIG.contact.address.state}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-summit-600 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-forest-900">Hours</p>
                    <p className="mt-0.5 text-forest-900/75">{SITE_CONFIG.contact.officeHours}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-forest-900/10 flex items-center gap-2.5">
                <a
                  href={SITE_CONFIG.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white border border-forest-900/15 text-forest-900 hover:border-summit-600 transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={SITE_CONFIG.social.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white border border-forest-900/15 text-forest-900 hover:border-summit-600 transition-colors"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href={SITE_CONFIG.social.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white border border-forest-900/15 text-forest-900 hover:border-summit-600 transition-colors"
                >
                  <YouTubeIcon className="w-4 h-4" />
                </a>
                <a
                  href={SITE_CONFIG.social.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white border border-forest-900/15 text-forest-900 hover:border-summit-600 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Embedded Location Map for Circuit House Road, Manali */}
            <div className="rounded-2xl overflow-hidden border border-forest-900/12 bg-forest-50">
              <iframe
                title="Shepherd in Mountains Office Map – Circuit House Road, Manali"
                src={osmEmbedUrl}
                loading="lazy"
                className="w-full h-64 border-0"
              />
              <div className="px-4 py-3 bg-white border-t border-forest-900/10 flex items-center justify-between gap-2 text-xs">
                <span className="text-forest-900/75 font-medium truncate">
                  Circuit House Rd, Near Johnson’s Cafe, Manali
                </span>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-summit-600 hover:text-summit-700 whitespace-nowrap shrink-0"
                >
                  Open Map
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-forest-50 border border-forest-900/12">
            <EnquiryForm
              heading="Send Us a Trip Enquiry"
              subheading="Planning a Ladakh convoy, Spiti trip, skiing batch, college tour, or bonfire evening? Fill out the details below."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
