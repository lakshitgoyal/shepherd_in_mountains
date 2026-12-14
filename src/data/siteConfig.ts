/**
 * Central editable configuration for Shepherd in Mountains.
 * Update phone numbers, emails, social URLs, office details, or analytics IDs in one place.
 */
export const SITE_CONFIG = {
  brandName: 'Shepherd in Mountains',
  domain: 'https://shepherdholidays.com',
  tagline: 'Adventure Begins Where Roads End',
  regions: ['Ladakh', 'Spiti', 'Lahaul', 'Kashmir', 'Srinagar', 'Dharamshala'],
  contact: {
    phones: [
      { display: '+91 97367 44322', href: 'tel:+919736744322', primary: true },
      { display: '+91 98160 54322', href: 'tel:+919816054322', primary: false },
      { display: '+91 98162 54322', href: 'tel:+919816254322', primary: false },
    ],
    whatsappNumber: '919736744322',
    emails: {
      support: {
        label: 'Support & Help',
        address: 'help@roompapa.com',
      },
      partner: {
        label: 'Partner Inquiries',
        address: 'partner@roompapa.com',
      },
    },
    address: {
      line1: "Circuit House Road, Near Johnson's Cafe",
      line2: 'Manali - 175131, District - Kullu',
      state: 'Himachal Pradesh, India',
      full: "Circuit House Road, Near Johnson's Cafe, Manali - 175131, District - Kullu, Himachal Pradesh",
      coordinates: { lat: 32.2454, lng: 77.1887 },
    },
    officeHours: 'Mon – Sun, 8:00 AM – 9:00 PM IST',
  },
  social: {
    instagram: {
      handle: '@shepherdholidays',
      url: 'https://instagram.com/shepherdholidays',
    },
    facebook: {
      handle: 'Shepherd in Mountains',
      url: 'https://facebook.com/shepherdholidays',
    },
    youtube: {
      handle: '@shepherdholidays',
      url: 'https://youtube.com/@shepherdholidays',
    },
    whatsapp: {
      url: 'https://wa.me/919736744322?text=Hi%20Shepherd%20in%20Mountains%2C%20I%20would%20like%20to%20enquire%20about%20a%20Himalayan%20adventure%20tour.',
    },
  },
  images: {
    hero: '/src/assets/images/hero_himalayan_expedition_1796984001309.jpg',
    spiti: '/src/assets/images/spiti_monastery_valley_1796984004059.jpg',
    trek: '/src/assets/images/himalayan_alpine_trek_1796984005711.jpg',
    bonfire: '/src/assets/images/bonfire_rover_dinner_1796984004982.jpg',
    teaGardens: '/src/assets/images/dharamshala_tea_gardens_1796984007843.jpg',
  },
} as const;

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
