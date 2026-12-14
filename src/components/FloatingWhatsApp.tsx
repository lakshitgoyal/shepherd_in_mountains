import React from 'react';
import { useLocation } from 'react-router-dom';
import { buildWhatsAppLink } from '../data/siteConfig';
import { WhatsAppIcon } from './SocialIcons';

export function FloatingWhatsApp() {
  const location = useLocation();
  const pageContext =
    location.pathname === '/'
      ? 'Shepherd in Mountains website'
      : `Shepherd in Mountains (${location.pathname.replace('/', '')})`;

  const href = buildWhatsAppLink(
    `Hi Shepherd in Mountains! I'm browsing ${pageContext} and would like details on dates and pricing.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Shepherd in Mountains"
      title="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 px-4 rounded-full bg-[#1C8748] hover:bg-[#166E3A] text-white shadow-lg shadow-forest-950/25 transition-transform hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-900"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
}
