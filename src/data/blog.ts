import { SITE_CONFIG } from './siteConfig';

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  publishedDate: string;
  readTime: string;
  author: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  targetKeyword: string;
  relatedTourSlug: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'ladakh-tour-packages-first-time-acclimatization-guide',
    title: 'Planning Your First Ladakh Tour Package: Routes, Permits & Altitude Guide',
    category: 'Ladakh Expeditions',
    publishedDate: 'March 2026',
    readTime: '6 min read',
    author: 'Tenzin Norbu · Expedition Captain',
    excerpt:
      'Everything adventurous travelers aged 18–45 need to know before choosing between the Manali–Leh highway and flying into Leh—plus how to avoid altitude sickness.',
    image: SITE_CONFIG.images.hero,
    imageAlt: 'Overland 4x4 SUV driving along a sunlit mountain highway in Ladakh',
    targetKeyword: 'Ladakh tour packages',
    relatedTourSlug: 'ladakh-tours',
    sections: [
      {
        heading: 'Manali–Leh Road Trip vs. Flying into Leh',
        paragraphs: [
          'If you have 8 to 10 days, starting from Manali lets your body climb gradually through Atal Tunnel, Jispa, and Sarchu—giving you unforgettable glacial crossings before reaching Leh. Travelers with 6 to 7 days should fly directly into Leh and dedicate the first 36 hours strictly to rest, hydration, and gentle walks around Sham Valley.',
          'Regardless of your entry route, our Ladakh tour packages carry pulse oximeters and portable oxygen in every 4x4 vehicle so you can focus on the landscapes of Nubra Valley and Pangong Tso with peace of mind.',
        ],
      },
      {
        heading: 'Permits, Packing Layers & Best Months',
        paragraphs: [
          'May through September offers clear high passes including Khardung La and Chang La. Expect 22°C sunshine at noon in Leh and near-freezing winds at Pangong Lake after sunset—meaning moisture-wicking thermals, a windproof fleece, UV sunglasses, and SPF 50 sunscreen are essential.',
          'Inner Line Permits (ILP) for Nubra, Turtuk, and Pangong are arranged automatically by Shepherd in Mountains before your departure so you never waste a morning standing in permit queues.',
        ],
      },
    ],
  },
  {
    slug: 'spiti-valley-trip-manali-vs-shimla-route',
    title: 'Spiti Valley Trip Guide: Choosing Between the Manali and Shimla Circuits',
    category: 'Spiti Valley',
    publishedDate: 'February 2026',
    readTime: '5 min read',
    author: 'Vikram Thakur · Manali Base Lead',
    excerpt:
      'Compare road conditions, Kunzum Pass opening dates, Chandratal camping windows, and monastery highlights for your upcoming Spiti Valley trip.',
    image: SITE_CONFIG.images.spiti,
    imageAlt: 'Key Monastery on a cliff above the winding turquoise Spiti River in Himachal Pradesh',
    targetKeyword: 'Spiti valley trip',
    relatedTourSlug: 'spiti-tours',
    sections: [
      {
        heading: 'When Does the Manali–Kaza Route Open?',
        paragraphs: [
          'Thanks to the Atal Tunnel, Lahaul stays open much longer, while Kunzum Pass (15,059 ft) and the Chandratal Lake link typically open from late May to mid-October. If you are traveling between November and April, the Shimla–Kinnaur highway remains open year-round for unforgettable Winter Spiti snow trips.',
        ],
      },
      {
        heading: 'Must-See Villages Around Kaza',
        paragraphs: [
          'Base yourself in Kaza for at least three nights so you can explore without rushing: visit 1,000-year-old Key Monastery at dawn, cross the dramatic Chicham Bridge, hunt for marine fossils in Langza, mail postcards from Hikkim, and sip sea-buckthorn tea at Komic.',
        ],
      },
    ],
  },
  {
    slug: 'himalayan-treks-for-beginners-himachal',
    title: '5 Best Himalayan Treks for Beginners in Himachal Pradesh',
    category: 'Trekking',
    publishedDate: 'January 2026',
    readTime: '5 min read',
    author: 'Rohan Negi · Certified Trek Leader',
    excerpt:
      'From 2-day alpine meadows at Bhrigu Lake to the dramatic Hampta Pass crossover into Lahaul—how to pick and train for your first Himalayan trek.',
    image: SITE_CONFIG.images.trek,
    imageAlt: 'Trekkers walking along a green mountain trail with snow-capped Himalayan peaks in the distance',
    targetKeyword: 'Himalayan treks for beginners',
    relatedTourSlug: 'treks',
    sections: [
      {
        heading: 'Start with High-Reward, Achievable Trails',
        paragraphs: [
          'You do not need technical mountaineering experience to stand above 13,000 feet. Trails like Triund (Dharamshala), Bhrigu Lake (Manali), Beas Kund, and Hampta Pass reward fit beginners with wildflower bugyals, glacial tarns, and views of 6,000-meter giants.',
        ],
      },
      {
        heading: 'Simple 4-Week Fitness Prep & Gear Essentials',
        paragraphs: [
          'Focus on brisk 5 km jogs or stair climbs four times a week, break in ankle-support waterproof trekking boots well before arriving in Manali, and pack light—Shepherd in Mountains supplies four-season dome tents, sub-zero sleeping bags, gaiters, and freshly cooked mountain meals.',
        ],
      },
    ],
  },
  {
    slug: 'dharamshala-tea-garden-tour-and-mcleod-ganj-weekend',
    title: 'A 48-Hour Guide to Dharamshala Tea Gardens & McLeod Ganj Trails',
    category: 'Dharamshala',
    publishedDate: 'December 2025',
    readTime: '4 min read',
    author: 'Simran Kaur · Kangra Cultural Guide',
    excerpt:
      'Pair morning walks through emerald Kangra tea plantations with the peaceful Dalai Lama Temple kora trail and hidden Dhauladhar picnic spots.',
    image: SITE_CONFIG.images.teaGardens,
    imageAlt: 'Terraced emerald green tea gardens of Dharamshala beneath the snow-covered Dhauladhar range',
    targetKeyword: 'Dharamshala tea garden tour',
    relatedTourSlug: 'dharamshala-tea-garden-tours',
    sections: [
      {
        heading: 'Morning Mist in the Kangra Tea Estates',
        paragraphs: [
          'Step into the terraced tea slopes around 8:30 AM when mist curls off the Dhauladhar granite wall. Walking with a local guide unlocks stories of Kangra’s 19th-century orthodox teas and lets you taste first-flush white and green harvests right beside the factory rollers.',
        ],
      },
      {
        heading: 'Afternoons in McLeod Ganj & Tsuglagkhang',
        paragraphs: [
          'Spend your afternoon spinning prayer wheels along the cedar-shaded kora trail encircling the Dalai Lama Temple complex, explore the Tibet Museum, and finish with steaming thukpa in Upper Dharamkot.',
        ],
      },
    ],
  },
  {
    slug: 'camping-trips-himachal-bonfire-and-rover-dining',
    title: 'Camping Trips in Himachal: Why Bonfire & Rover-Side Dining Beats Hotels',
    category: 'Camping & Dining',
    publishedDate: 'November 2025',
    readTime: '4 min read',
    author: 'Arjun Verma · Overland Host',
    excerpt:
      'Discover how Sethan, Jispa, and overland 4x4 rover dinners turn an ordinary weekend in Manali into a starry Himalayan escape.',
    image: SITE_CONFIG.images.bonfire,
    imageAlt: 'Glowing mountain campsite bonfire next to an expedition 4x4 vehicle and lantern-lit dinner table',
    targetKeyword: 'camping trips Himachal',
    relatedTourSlug: 'bonfire-dinners',
    sections: [
      {
        heading: 'Wilderness Settings Without Roughing It',
        paragraphs: [
          'Modern mountain camping in Manali and Lahaul no longer means freezing in thin tents. Our pine-forest and riverside sites combine insulated bedding, clean washrooms, warm brass lanterns, and freshly grilled Himachali cuisine served around a crackling cedar bonfire.',
        ],
      },
      {
        heading: 'What Makes Rover-Side Dining Special',
        paragraphs: [
          'Our 4x4 rover-side lunches and dinners take hospitality off the map—rolling out a timber table, camp kitchen, and firepit at quiet mountain ridges where the only neighbors are deodar trees and snow-clad peaks.',
        ],
      },
    ],
  },
];
