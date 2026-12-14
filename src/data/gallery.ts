import { SITE_CONFIG } from './siteConfig';

export interface GalleryPhoto {
  id: string;
  title: string;
  location: string;
  region: 'Ladakh & Lahaul' | 'Spiti Valley' | 'Treks & Meadows' | 'Bonfire & Camping' | 'Dharamshala & Kashmir';
  caption: string;
  src: string;
  alt: string;
  tripSlug: string;
  /** True marks a clear ready-to-swap slot where the client can plug in their own field photos */
  clientPhotoSlotLabel?: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    title: 'Golden Hour at 16,000 ft',
    location: 'Manali – Leh High Pass',
    region: 'Ladakh & Lahaul',
    caption: 'Our 4x4 expedition convoy pausing where paved tarmac ends and trans-Himalayan gravel begins.',
    src: SITE_CONFIG.images.hero,
    alt: '4x4 expedition SUV parked on a dramatic high-altitude Ladakh mountain pass at golden hour',
    tripSlug: 'ladakh-tours',
  },
  {
    id: 'g2',
    title: 'Key Monastery Above the Spiti River',
    location: 'Kaza, Spiti Valley',
    region: 'Spiti Valley',
    caption: 'Crisp blue skies, fluttering prayer flags, and turquoise glacial waters cutting through sculpted cliffs.',
    src: SITE_CONFIG.images.spiti,
    alt: 'Key Monastery perched above the turquoise Spiti River under clear Himalayan skies',
    tripSlug: 'spiti-tours',
  },
  {
    id: 'g3',
    title: 'Morning Push Across the Bugyal',
    location: 'Hampta & Bhrigu Trail, Himachal',
    region: 'Treks & Meadows',
    caption: 'Our summer batch crossing emerald meadows with snow-dusted Pir Panjal peaks framing the ridge.',
    src: SITE_CONFIG.images.trek,
    alt: 'Group of young trekkers walking across a green Himalayan alpine meadow',
    tripSlug: 'treks',
  },
  {
    id: 'g4',
    title: 'Lantern-Lit Rover-Side Feast',
    location: 'Sethan Pine Clearing, Manali',
    region: 'Bonfire & Camping',
    caption: 'Crackling cedar logs, copper pots of hot mountain curry, and our 4x4 rover under starry skies.',
    src: SITE_CONFIG.images.bonfire,
    alt: 'Campfire and lantern-lit wooden dinner table beside an overland 4x4 vehicle under starry skies',
    tripSlug: 'bonfire-dinners',
  },
  {
    id: 'g5',
    title: 'Emerald Tea Slopes Beneath the Dhauladhars',
    location: 'Kangra Valley, Dharamshala',
    region: 'Dharamshala & Kashmir',
    caption: 'First-flush morning walks across terraced tea gardens with 15,000 ft granite peaks rising behind.',
    src: SITE_CONFIG.images.teaGardens,
    alt: 'Terraced green tea gardens in Dharamshala with snow-capped Dhauladhar peaks behind',
    tripSlug: 'dharamshala-tea-garden-tours',
  },
  {
    id: 'g6',
    title: 'Overland Jeep Convoy & Valley Ridge',
    location: 'Baralacha La, Lahaul',
    region: 'Ladakh & Lahaul',
    caption: 'High-clearance 4x4 safari climbing past snow walls and glacial meltwater streams.',
    src: SITE_CONFIG.images.hero,
    alt: 'Jeep safari vehicle overlooking alpine pine valleys and rugged peaks in Lahaul',
    tripSlug: 'jeep-safaris',
  },
  {
    id: 'g7',
    title: 'Alpine Meadow Day Hike Crew',
    location: 'Lama Dugh & Kashmir Great Lakes',
    region: 'Treks & Meadows',
    caption: 'Small-group guided hikes designed for friends, couples, and first-time Himalayan explorers.',
    src: SITE_CONFIG.images.trek,
    alt: 'Hikers trekking through wildflower meadows and cedar forests in the Himalayas',
    tripSlug: 'day-hikes',
  },
  {
    id: 'g8',
    title: 'Campfire Stories & Starlight Tents',
    location: 'Jispa Riverside Camp',
    region: 'Bonfire & Camping',
    caption: 'Insulated canvas tents glowing softly under tall deodars after a full day on the trail.',
    src: SITE_CONFIG.images.bonfire,
    alt: 'Canvas camp tents illuminated beside a warm mountain campfire at dusk',
    tripSlug: 'camping-tours',
  },
];

export const INSTAGRAM_FEED = [
  {
    id: 'ig1',
    image: SITE_CONFIG.images.hero,
    alt: 'Shepherd in Mountains Ladakh 4x4 mountain pass road trip',
    caption: 'Where the asphalt ends, the real stories begin. Next Ladakh batch leaves Saturday.',
    location: 'Khardung La · 17,982 ft',
    likes: '1,248',
  },
  {
    id: 'ig2',
    image: SITE_CONFIG.images.bonfire,
    alt: 'Shepherd in Mountains bonfire dinner beside overland rover in Manali',
    caption: 'Copper pots, warm cedar fire, and 0% city noise. Rover-side dinners running nightly in Sethan.',
    location: 'Sethan Valley, Manali',
    likes: '984',
  },
  {
    id: 'ig3',
    image: SITE_CONFIG.images.spiti,
    alt: 'Spiti Valley Key Monastery prayer flags and turquoise river',
    caption: 'Stillness at 13,668 ft. Morning butter tea overlooking the Spiti River.',
    location: 'Key Monastery, Spiti',
    likes: '1,612',
  },
  {
    id: 'ig4',
    image: SITE_CONFIG.images.trek,
    alt: 'Himalayan trekking crew walking on alpine meadows',
    caption: 'Sunday morning commute > every traffic jam. Join our next beginner-friendly trek.',
    location: 'Hampta Meadows, HP',
    likes: '873',
  },
  {
    id: 'ig5',
    image: SITE_CONFIG.images.teaGardens,
    alt: 'Dharamshala Kangra tea estates under Dhauladhar mountains',
    caption: 'Fresh Kangra first-flush brews with snow peaks in the rear-view.',
    location: 'Dharamshala Tea Gardens',
    likes: '1,105',
  },
];
