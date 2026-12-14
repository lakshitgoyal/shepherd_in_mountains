import React, { useState } from 'react';
import { Link2, Check } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { FacebookIcon, WhatsAppIcon } from './SocialIcons';

interface ShareButtonsProps {
  title: string;
  slug: string;
}

export function ShareButtons({ title, slug }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const shareUrl = `${SITE_CONFIG.domain}/${slug}`;
  const shareText = `Check out ${title} with Shepherd in Mountains in the Himalayas!`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-medium text-forest-900/60 mr-1">Share trip:</span>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-forest-900 border border-forest-900/15 hover:border-forest-900/40 rounded-lg transition-colors whitespace-nowrap"
      >
        <WhatsAppIcon className="w-3.5 h-3.5" />
        WhatsApp
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-forest-900 border border-forest-900/15 hover:border-forest-900/40 rounded-lg transition-colors whitespace-nowrap"
      >
        <FacebookIcon className="w-3.5 h-3.5" />
        Facebook
      </a>
      <a
        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-forest-900 border border-forest-900/15 hover:border-forest-900/40 rounded-lg transition-colors whitespace-nowrap"
      >
        X / Twitter
      </a>
      <button
        type="button"
        onClick={copyLink}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-forest-900 border border-forest-900/15 hover:border-forest-900/40 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-forest-700" />
            Copied
          </>
        ) : (
          <>
            <Link2 className="w-3.5 h-3.5" />
            Copy Link
          </>
        )}
      </button>
    </div>
  );
}
