import { SITE_CONFIG } from './siteConfig';

export type TourCategoryGroup = 'regional' | 'treks-trails' | 'activities' | 'dining';

export interface ItineraryStep {
  label: string;
  title: string;
  details: string;
}

export interface PricingTier {
  name: string;
  price: string;
  unit: string;
  note: string;
}

export interface TourItem {
  slug: string;
  title: string;
  shortTitle: string;
  h1: string;
  category: TourCategoryGroup;
  categoryLabel: string;
  region: string;
  tagline: string;
  shortDescription: string;
  overview: string;
  duration: string;
  maxAltitude: string;
  difficulty: string;
  bestSeason: string;
  groupSize: string;
  startingPoint: string;
  priceDemo: string;
  priceNumeric: number;
  priceUnit: string;
  pricingTiers: PricingTier[];
  image: string;
  imageAlt: string;
  featured?: boolean;
  highlights: string[];
  itinerary: ItineraryStep[];
  inclusions: string[];
  exclusions: string[];
  seo: {
    title: string;
    description: string;
    keywords: string;
  };
}

export const CATEGORY_LABELS: Record<TourCategoryGroup | 'all', string> = {
  all: 'All Experiences',
  regional: 'Regional Tours',
  'treks-trails': 'Treks & Trails',
  activities: 'Mountain Activities',
  dining: 'Bonfire & Dining',
};

/**
 * Editable master catalog of all 18 Shepherd in Mountains tours & experiences.
 * To update pricing, itineraries, or client photos, edit the fields below.
 */
export const TOURS: TourItem[] = [
  {
    slug: 'ladakh-tours',
    title: 'Ladakh Tours',
    shortTitle: 'Ladakh',
    h1: 'Ladakh Tour Packages & High-Pass Expeditions',
    category: 'regional',
    categoryLabel: 'Regional Tours',
    region: 'Ladakh',
    tagline: 'Cross Khardung La, camp beside Pangong Tso, and drive the Manali–Leh highway.',
    shortDescription:
      'High-altitude road expeditions linking Leh, Nubra Valley, Turtuk, and Pangong Lake with acclimatization built into every route.',
    overview:
      'Designed for road-trippers, friends, couples, and solo travelers aged 18 to 45, our Ladakh tour packages balance dramatic high mountain passes with safe altitude pacing. Travel in maintained 4x4 SUVs or tempo travellers led by local Ladakhi and Himachali captains who know every glacier stream, monastery trail, and roadside tea tent.',
    duration: '7 Days / 6 Nights',
    maxAltitude: '17,982 ft',
    difficulty: 'Moderate',
    bestSeason: 'May – September',
    groupSize: '6 – 14 Travelers',
    startingPoint: 'Manali or Leh',
    priceDemo: '₹24,500',
    priceNumeric: 24500,
    priceUnit: 'per person',
    pricingTiers: [
      { name: 'Group Departure (Triple)', price: '₹24,500', unit: 'per person', note: 'Demo price · Fixed weekend departures' },
      { name: 'Double Sharing', price: '₹28,900', unit: 'per person', note: 'Demo price · Boutique stays & camps' },
      { name: 'Private 4x4 Expedition', price: '₹36,500', unit: 'per person', note: 'Demo price · Custom dates (min. 4)' },
    ],
    image: SITE_CONFIG.images.hero,
    imageAlt: 'Overland 4x4 expedition vehicle on a high-altitude mountain pass in Ladakh',
    featured: true,
    highlights: [
      'Drive across Khardung La and Chang La with oxygen backup and local expedition captain',
      'Sunset and starlit camp stay beside the changing blues of Pangong Tso',
      'Sand dunes of Hunder, Diskit Monastery, and apricots in Turtuk village',
      'Manali–Leh option via Atal Tunnel, Baralacha La, and Sarchu high-altitude plains',
      'Evening bonfire storytelling and freshly cooked Ladakhi thukpa dinners',
    ],
    itinerary: [
      { label: 'Day 01', title: 'Arrival in Leh & Acclimatization Walk', details: 'Check into your guesthouse, hydrate with ginger-lemon tea, and take a slow evening walk to Leh Market and Shanti Stupa.' },
      { label: 'Day 02', title: 'Sham Valley, Sangam & Magnetic Hill', details: 'Visit Hall of Fame, Gurudwara Pathar Sahib, the Indus–Zanskar confluence at Nimmu, and Alchi Monastery.' },
      { label: 'Day 03', title: 'Leh to Nubra Valley via Khardung La', details: 'Cross one of the world’s highest motorable passes, visit Diskit Maitreya Buddha, and unwind near the Hunder dunes.' },
      { label: 'Day 04', title: 'Turtuk Frontier Village Excursion', details: 'Explore Balti heritage alleys, glacial streams, and orchard homestays near the Shyok river.' },
      { label: 'Day 05', title: 'Nubra to Pangong Tso via Shyok Route', details: 'Scenic river-bed drive into the high-altitude lake basin. Overnight in insulated lake-view cottages or alpine camps.' },
      { label: 'Day 06', title: 'Pangong to Leh via Chang La & Thiksey', details: 'Sunrise photography by the lake before climbing Chang La back toward Thiksey Monastery and Leh.' },
      { label: 'Day 07', title: 'Departure or Manali Highway Extension', details: 'Airport drop in Leh or continue south on our overland Jeep Safari to Manali.' },
    ],
    inclusions: [
      '6 nights in vetted hotels, Ladakhi homestays, and lake-view Swiss camps',
      'Daily breakfast and freshly cooked hot dinners',
      'Inner Line Permits (ILP), wildlife fees, and environmental levies',
      'Experienced mountain driver, fuel, tolls, and dedicated Shepherd in Mountains trip captain',
      'Medical first-aid kit, pulse oximeter, and portable oxygen cylinders in every vehicle',
    ],
    exclusions: [
      'Flights or bus tickets to/from Leh or Manali',
      'Lunches on the road and personal café expenses',
      'Camel safari, ATV rides, or monastery entry tickets',
      'Travel insurance and costs due to landslides or weather delays',
    ],
    seo: {
      title: 'Ladakh Tour Packages from Manali & Leh | Shepherd in Mountains',
      description: 'Book guided Ladakh tour packages with Shepherd in Mountains. Explore Leh, Nubra Valley, Turtuk & Pangong Lake with local expedition captains, 4x4 jeeps, and bonfire camps.',
      keywords: 'Ladakh tour packages, Leh Ladakh trip, Manali to Leh expedition, Pangong lake tour, Shepherd in Mountains Ladakh',
    },
  },
  {
    slug: 'spiti-tours',
    title: 'Spiti Tours',
    shortTitle: 'Spiti Valley',
    h1: 'Spiti Valley Trip & Trans-Himalayan Circuit',
    category: 'regional',
    categoryLabel: 'Regional Tours',
    region: 'Spiti Valley',
    tagline: 'Ancient cliffside monasteries, Chandratal Lake, and the highest villages in Asia.',
    shortDescription:
      'Complete Spiti Valley road trips from Manali or Shimla covering Kaza, Key Monastery, Langza, Hikkim, Komic, and Chandratal.',
    overview:
      'Our Spiti Valley trip takes you deep into Himachal Pradesh’s cold desert, where carved mud canyons meet 1,000-year-old Tibetan monasteries. Whether you join a college/young-adult group departure or book a private SUV, every stop is curated for clear night skies, authentic Spitian hospitality, and memorable off-road passes.',
    duration: '7 Days / 6 Nights',
    maxAltitude: '15,059 ft',
    difficulty: 'Moderate',
    bestSeason: 'May – October (Winter Spiti: Jan – Mar)',
    groupSize: '6 – 12 Travelers',
    startingPoint: 'Manali or Shimla',
    priceDemo: '₹18,900',
    priceNumeric: 18900,
    priceUnit: 'per person',
    pricingTiers: [
      { name: 'Backpacker Group Batch', price: '₹18,900', unit: 'per person', note: 'Demo price · Shared tempo traveller' },
      { name: 'Comfort Double Stay', price: '₹22,500', unit: 'per person', note: 'Demo price · Handpicked Kaza stays' },
      { name: 'Private 4x4 Expedition', price: '₹29,800', unit: 'per person', note: 'Demo price · Flexible departure' },
    ],
    image: SITE_CONFIG.images.spiti,
    imageAlt: 'Key Monastery perched on a rocky mountain ridge overlooking the turquoise Spiti River',
    featured: true,
    highlights: [
      'Guided visit to Key Monastery and crossing the dramatic Chicham Suspension Bridge',
      'Send a postcard from Hikkim (world’s highest post office) and visit Komic & Langza',
      'Camp under the Milky Way near turquoise Chandratal Moon Lake',
      'Cross Kunzum Pass (15,059 ft) and drive through Atal Tunnel into Manali',
      'Warm homestay meals with local Spitian families and butter tea tastings',
    ],
    itinerary: [
      { label: 'Day 01', title: 'Manali to Kaza via Atal Tunnel & Kunzum Pass', details: 'Early morning mountain drive through Lahaul’s river valley, ascending Batal and Kunzum La into Losar and Kaza.' },
      { label: 'Day 02', title: 'Key Monastery, Kibber & Chicham Bridge', details: 'Explore the 11th-century Key Gompa, spot Himalayan ibex near Kibber, and cross Asia’s highest suspension bridge.' },
      { label: 'Day 03', title: 'Langza Fossil Village, Hikkim & Komic', details: 'Visit the golden Buddha statue at Langza, post letters from Hikkim, and dine at Komic village café.' },
      { label: 'Day 04', title: 'Pin Valley National Park & Mudh Village', details: 'Day excursion into green Pin Valley with riverside rover-side tea and short alpine ridge walks.' },
      { label: 'Day 05', title: 'Dhankar Monastery & Tabo Heritage', details: 'Walk up to cliff-clinging Dhankar Fort and explore the 996 AD mud-brick murals of Tabo Monastery.' },
      { label: 'Day 06', title: 'Kaza to Chandratal Lake Camp', details: 'Drive over Kunzum La to Chandratal. Evening hike along the crescent lake shoreline and stargazing dinner.' },
      { label: 'Day 07', title: 'Chandratal to Manali', details: 'Morning breakfast at camp followed by a scenic descent back to Circuit House Road, Manali.' },
    ],
    inclusions: [
      '6 nights stay in Kaza boutique guesthouses, village homestays, and Chandratal camps',
      'Breakfast and dinner every day (veg & local Spitian specialties)',
      '4x4 SUV or high-clearance tempo traveller with seasoned Spiti hill driver',
      'Trip leader, route permits, oxygen cylinder, and first-aid support',
    ],
    exclusions: [
      'Transport to Manali starting point',
      'Daytime meals and café stops',
      'Personal gear, tips, and monastery donation fees',
    ],
    seo: {
      title: 'Spiti Valley Trip & Tour Packages from Manali | Shepherd in Mountains',
      description: 'Join a Spiti Valley trip with Shepherd in Mountains. Visit Kaza, Key Monastery, Hikkim, Langza & Chandratal Lake with local guides, camps, and bonfire nights.',
      keywords: 'Spiti valley trip, Spiti tour packages, Manali to Spiti road trip, Chandratal lake camping, Kaza tour',
    },
  },
  {
    slug: 'lahaul-tours',
    title: 'Lahaul Tours',
    shortTitle: 'Lahaul Valley',
    h1: 'Lahaul Valley Tours: Sissu, Jispa & Keylong',
    category: 'regional',
    categoryLabel: 'Regional Tours',
    region: 'Lahaul',
    tagline: 'Emerald glacial valleys, roaring waterfalls, and uncrowded Buddhist villages beyond Atal Tunnel.',
    shortDescription:
      'Discover Lahaul’s dramatic side valleys—Sissu, Gondhla, Keylong, Jispa, Deepak Tal, and Miyar Valley—without the tourist crowds.',
    overview:
      'Just minutes north of Manali through the Atal Tunnel lies a completely different Himalaya. Our Lahaul tours unlock quiet glacial meadows, ancient Kardang and Shashur monasteries, riverside camps in Jispa, and hidden drives up to Baralacha La and Miyar Valley.',
    duration: '4 Days / 3 Nights',
    maxAltitude: '15,910 ft',
    difficulty: 'Easy – Moderate',
    bestSeason: 'April – November',
    groupSize: '2 – 12 Travelers',
    startingPoint: 'Manali',
    priceDemo: '₹12,400',
    priceNumeric: 12400,
    priceUnit: 'per person',
    pricingTiers: [
      { name: 'Group Weekend Batch', price: '₹12,400', unit: 'per person', note: 'Demo price · Fri–Mon departures' },
      { name: 'Couple Private SUV', price: '₹16,800', unit: 'per person', note: 'Demo price · Boutique Jispa camp' },
    ],
    image: SITE_CONFIG.images.hero,
    imageAlt: 'Scenic high-altitude road winding through Lahaul Valley with snow-capped peaks',
    featured: false,
    highlights: [
      'Cross Atal Tunnel into Sissu Waterfall and Gondhla Fort',
      'Riverside glamping along the Bhaga River in Jispa with bonfire dinner',
      'Day drive to emerald Deepak Tal, Suraj Tal, and snow walls at Baralacha La',
      'Visit Kardang Monastery and traditional Lahauli wood-carved homes',
    ],
    itinerary: [
      { label: 'Day 01', title: 'Manali to Sissu & Jispa', details: 'Cross Atal Tunnel, hike to Sissu Waterfall, stop at Tandi Sangam, and settle into riverside camps at Jispa.' },
      { label: 'Day 02', title: 'Jispa to Baralacha La & Suraj Tal', details: 'Scenic high-altitude excursion past Zing Zing Bar and Deepak Tal with rover-side hot lunch.' },
      { label: 'Day 03', title: 'Keylong Monasteries & Trilogy Temples', details: 'Visit Kardang Gompa, Trilokinath Temple, and Udeypur’s intricately carved Mrikula Devi temple.' },
      { label: 'Day 04', title: 'Morning Riverside Breakfast & Return to Manali', details: 'Leisurely drive back via Khoksar with panoramic views of the Pir Panjal glaciers.' },
    ],
    inclusions: [
      '3 nights in Jispa riverside camps and Keylong boutique stays',
      'Daily breakfast, bonfire evening snacks, and dinners',
      'Dedicated local 4x4 vehicle and driver from Manali',
      'Guided monastery and waterfall trail walks',
    ],
    exclusions: [
      'Personal shopping and lunches not listed',
      'Ziplining or optional local adventure fees at Sissu',
    ],
    seo: {
      title: 'Lahaul Valley Tours: Sissu, Jispa & Keylong | Shepherd in Mountains',
      description: 'Explore Lahaul Valley with Shepherd in Mountains. Visit Sissu, Jispa, Keylong, Deepak Tal & Baralacha La from Manali with riverside camps and local guides.',
      keywords: 'Lahaul tours, Jispa camping, Sissu tour from Manali, Keylong trip, Lahaul valley travel',
    },
  },
  {
    slug: 'kashmir-tours',
    title: 'Kashmir Tours',
    shortTitle: 'Kashmir',
    h1: 'Kashmir Adventure Tour Packages: Gulmarg, Pahalgam & Sonamarg',
    category: 'regional',
    categoryLabel: 'Regional Tours',
    region: 'Kashmir',
    tagline: 'Alpine meadows, glacier valleys, cedar forests, and warm Wazwan hospitality.',
    shortDescription:
      'Curated Kashmir tour packages blending Srinagar houseboats, Gulmarg powder slopes, Sonamarg glaciers, and Pahalgam river valleys.',
    overview:
      'Skip generic sightseeing bus itineraries. Shepherd in Mountains runs active Kashmir tour packages tailored for young explorers, couples, and friend groups—combining sunrise shikara rides, alpine ridge hikes in Aru & Betaab Valley, Gulmarg Gondola views, and riverside picnics in Sonamarg.',
    duration: '6 Days / 5 Nights',
    maxAltitude: '13,050 ft',
    difficulty: 'Easy – Moderate',
    bestSeason: 'Year-round (Snow: Dec – Mar, Meadows: Apr – Oct)',
    groupSize: '2 – 14 Travelers',
    startingPoint: 'Srinagar',
    priceDemo: '₹19,900',
    priceNumeric: 19900,
    priceUnit: 'per person',
    pricingTiers: [
      { name: 'Group Explorer', price: '₹19,900', unit: 'per person', note: 'Demo price · Shared stays & transport' },
      { name: 'Couples & Friends Private', price: '₹24,500', unit: 'per person', note: 'Demo price · Deluxe houseboat + resorts' },
    ],
    image: SITE_CONFIG.images.trek,
    imageAlt: 'Lush green Himalayan alpine meadow and snow-capped peaks in Kashmir',
    featured: true,
    highlights: [
      'Stay in a hand-carved cedar houseboat on Nigeen or Dal Lake',
      'Day hikes in Aru Valley, Lidderwat trail, and Baisaran pine meadows in Pahalgam',
      'Gulmarg Apharwat ridge exploration and winter skiing options',
      'Thajiwas Glacier walk in Sonamarg with hot Kashmiri kahwa breaks',
      'Authentic Wazwan dinner and old Srinagar heritage walk',
    ],
    itinerary: [
      { label: 'Day 01', title: 'Arrive Srinagar & Sunset Shikara', details: 'Airport pickup, check into a heritage lake houseboat, and enjoy a golden-hour shikara paddle through floating gardens.' },
      { label: 'Day 02', title: 'Srinagar to Sonamarg & Thajiwas Glacier', details: 'Drive along the Sind River to the Meadow of Gold for a guided glacier trail hike and riverside lunch.' },
      { label: 'Day 03', title: 'Gulmarg Meadows & Gondola Phase II', details: 'Ascend to Apharwat Peak views, pine-forest walks, and optional ATV or winter snow sports.' },
      { label: 'Day 04', title: 'Gulmarg to Pahalgam via Saffron Fields', details: 'Stop at Pampore saffron terraces and Avantipura ruins before arriving beside the roaring Lidder River.' },
      { label: 'Day 05', title: 'Aru Valley, Betaab Valley & Meadow Hike', details: 'Explore high pastures around Aru Valley with a Shepherd guide and evening riverside bonfire.' },
      { label: 'Day 06', title: 'Return to Srinagar Airport', details: 'Morning kahwa and walnut fudge shopping before drop-off at Srinagar Airport.' },
    ],
    inclusions: [
      '5 nights accommodation (1 night houseboat + 4 nights boutique mountain stays)',
      'Daily breakfast and dinner including one traditional Kashmiri feast',
      'Private or group AC/heated cab throughout Kashmir',
      '1-hour sunrise or sunset Shikara ride and local trip coordinator',
    ],
    exclusions: [
      'Flights to Srinagar',
      'Gulmarg Gondola tickets, pony rides, and local union cabs inside Aru/Betaab',
      'Personal expenses and lunches',
    ],
    seo: {
      title: 'Kashmir Tour Packages: Srinagar, Gulmarg & Pahalgam | Shepherd in Mountains',
      description: 'Discover Kashmir tour packages by Shepherd in Mountains. Experience Dal Lake houseboats, Gulmarg slopes, Sonamarg glaciers & Pahalgam hikes with local guides.',
      keywords: 'Kashmir tour packages, Gulmarg trip, Pahalgam valley tour, Kashmir adventure travel, Srinagar to Sonamarg',
    },
  },
  {
    slug: 'srinagar-tours',
    title: 'Srinagar Tours',
    shortTitle: 'Srinagar',
    h1: 'Srinagar Tours: Lakes, Mughal Gardens & Old City Culture',
    category: 'regional',
    categoryLabel: 'Regional Tours',
    region: 'Srinagar',
    tagline: 'Floating vegetable markets at dawn, terraced Mughal gardens, and craft workshops.',
    shortDescription:
      'Focused 3-day Srinagar cultural and outdoor getaways covering Nigeen Lake, Mughal Gardens, Dachigam foothills, and Old City trails.',
    overview:
      'Experience the quiet soul of Srinagar beyond standard postcards. Paddle through the 5:30 AM floating flower and vegetable market on Dal Lake, cycle along Foreshore Road past Nishat and Shalimar Bagh, taste freshly baked girda bread in Downtown Srinagar, and watch sunset from Pari Mahal.',
    duration: '3 Days / 2 Nights',
    maxAltitude: '5,200 ft',
    difficulty: 'Easy',
    bestSeason: 'March – November',
    groupSize: '2 – 10 Travelers',
    startingPoint: 'Srinagar',
    priceDemo: '₹9,800',
    priceNumeric: 9800,
    priceUnit: 'per person',
    pricingTiers: [
      { name: 'Weekend Explorer', price: '₹9,800', unit: 'per person', note: 'Demo price · Boutique hotel + houseboat' },
      { name: 'Private Heritage Edition', price: '₹13,500', unit: 'per person', note: 'Demo price · Includes dawn market boat' },
    ],
    image: SITE_CONFIG.images.teaGardens,
    imageAlt: 'Misty Himalayan mountain slopes and lush valley scenery around Srinagar and Kashmir',
    highlights: [
      'Early morning shikara ride to the iconic Dal Lake floating market',
      'Guided architectural tour of Shalimar Bagh, Nishat Bagh, and Pari Mahal',
      'Downtown Srinagar spice bazaar, copperware guild, and bakery walk',
      'Sunset panoramic views from Shankaracharya Hill overlooking the city',
    ],
    itinerary: [
      { label: 'Day 01', title: 'Houseboat Arrival & Lake Twilight Paddle', details: 'Check into your Nigeen or Dal Lake houseboat, sip saffron kahwa on the deck, and cruise past lotus channels.' },
      { label: 'Day 02', title: 'Floating Market, Mughal Gardens & Old City Walk', details: 'Dawn market boat ride followed by Nishat, Shalimar, Chashme Shahi, and an evening culinary trail in Downtown.' },
      { label: 'Day 03', title: 'Shankaracharya Hike & Artisans Studio', details: 'Morning hill climb overlooking the Jhelum, visit paper-mache and walnut wood workshops, then depart.' },
    ],
    inclusions: [
      '2 nights stay (1 night cedar houseboat + 1 night boutique hotel)',
      'Breakfast and dinner daily',
      'Private cab for city sightseeing and guided Old City walk',
      'Two curated Shikara sessions including floating market visit',
    ],
    exclusions: [
      'Airfare to Srinagar',
      'Garden monument entry tickets and lunches',
    ],
    seo: {
      title: 'Srinagar Tours: Dal Lake, Mughal Gardens & Heritage Walks | Shepherd in Mountains',
      description: 'Book curated Srinagar tours with Shepherd in Mountains. Experience Dal Lake floating markets, houseboat stays, Mughal Gardens, and Kashmiri food walks.',
      keywords: 'Srinagar tours, Dal Lake houseboat package, Srinagar weekend trip, Mughal gardens tour',
    },
  },
  {
    slug: 'dharamshala-tea-garden-tours',
    title: 'Dharamshala Tea Garden Tours',
    shortTitle: 'Tea Gardens',
    h1: 'Dharamshala Tea Garden Tour & Kangra Valley Walk',
    category: 'regional',
    categoryLabel: 'Regional Tours',
    region: 'Dharamshala',
    tagline: 'Walk terraced Kangra tea estates beneath the dramatic snow walls of the Dhauladhars.',
    shortDescription:
      'Half-day and full-day guided walks through historic Dharamshala & Palampur tea gardens with factory tasting and mountain picnic.',
    overview:
      'Kangra Valley has grown crisp orthodox green and black Himalayan teas since the 1850s. Our Dharamshala tea garden tour pairs an invigorating morning walk across rolling emerald plantations with a behind-the-scenes leaf-plucking & orthodox processing visit, fresh tea tasting, and an optional alpine picnic beneath the Dhauladhar peaks.',
    duration: 'Half Day / Full Day',
    maxAltitude: '4,800 ft',
    difficulty: 'Easy',
    bestSeason: 'March – November',
    groupSize: '2 – 15 Travelers',
    startingPoint: 'Dharamshala / McLeod Ganj',
    priceDemo: '₹1,850',
    priceNumeric: 1850,
    priceUnit: 'per person',
    pricingTiers: [
      { name: 'Half-Day Estate Walk & Tasting', price: '₹1,850', unit: 'per person', note: 'Demo price · 4 hours with local guide' },
      { name: 'Full-Day Tea & Picnic Experience', price: '₹3,200', unit: 'per person', note: 'Demo price · Includes estate picnic lunch' },
    ],
    image: SITE_CONFIG.images.teaGardens,
    imageAlt: 'Lush terraced green tea gardens of Dharamshala with snow-covered Dhauladhar mountain range behind',
    featured: true,
    highlights: [
      'Guided morning trail through Mann & Kunal Pathri terraced tea plantations',
      'Interactive session on Kangra orthodox tea leaf plucking and rolling',
      'Guided tasting of first-flush white, oolong, green, and spiced Kangra teas',
      'Golden-hour photography facing the 15,000 ft Dhauladhar granite wall',
    ],
    itinerary: [
      { label: '08:30 AM', title: 'Pickup from McLeod Ganj / Dharamshala', details: 'Short scenic drive down into the cedar-fringed Kangra Valley plantations.' },
      { label: '09:15 AM', title: 'Guided Plantation Trail & Leaf Plucking', details: 'Walk shaded estate paths while your guide explains Kangra’s 170-year tea heritage.' },
      { label: '11:00 AM', title: 'Tea Factory Tour & Guided Tasting Flight', details: 'Watch withering and rolling machines, then sample four signature Himalayan brews.' },
      { label: '12:30 PM', title: 'Optional Meadow Picnic & Return', details: 'Relax over a freshly packed mountain lunch before returning to Dharamshala.' },
    ],
    inclusions: [
      'Local heritage guide and plantation access permits',
      '4-variety artisanal Kangra tea tasting flight',
      'Transfers from Dharamshala or McLeod Ganj',
      'Artisanal snacks (and full picnic lunch on Full-Day option)',
    ],
    exclusions: [
      'Tea tins purchased at the estate shop',
      'Hotel accommodation in Dharamshala',
    ],
    seo: {
      title: 'Dharamshala Tea Garden Tour & Kangra Tea Tasting | Shepherd in Mountains',
      description: 'Experience the best Dharamshala tea garden tour with Shepherd in Mountains. Guided plantation walks, Kangra tea factory visits, tastings, and Dhauladhar views.',
      keywords: 'Dharamshala tea garden tour, Kangra valley tea estate walk, Dharamshala day tour, McLeod Ganj tours',
    },
  },
  {
    slug: 'dalai-lama-temple-tours',
    title: 'Dalai Lama Temple Tours',
    shortTitle: 'Dalai Lama Temple',
    h1: 'Dalai Lama Temple Tour & McLeod Ganj Heritage Walk',
    category: 'regional',
    categoryLabel: 'Regional Tours',
    region: 'Dharamshala',
    tagline: 'Prayer wheels, forest kora trails, Tibetan art, and peaceful monastery courtyards.',
    shortDescription:
      'Respectful, insider-led cultural tours of Tsuglagkhang (Dalai Lama Temple), the Tibet Museum, Namgyal Monastery, and Bhagsunag trails.',
    overview:
      'Go deeper than a quick temple stop. Our Dalai Lama Temple tour in McLeod Ganj blends spiritual context, Tibetan exile history, and forest walking—guiding you along the cedar-lined Lingkhor kora path, through the Tibet Museum, inside Namgyal Monastery’s chanting halls, and into Dharamkot’s quiet cafés.',
    duration: 'Full Day (6 Hours)',
    maxAltitude: '6,830 ft',
    difficulty: 'Easy',
    bestSeason: 'Year-round',
    groupSize: '2 – 12 Travelers',
    startingPoint: 'McLeod Ganj Main Square',
    priceDemo: '₹1,650',
    priceNumeric: 1650,
    priceUnit: 'per person',
    pricingTiers: [
      { name: 'Small-Group Cultural Walk', price: '₹1,650', unit: 'per person', note: 'Demo price · Includes Tibetan lunch' },
      { name: 'Private Guided Tour + Norbulingka', price: '₹2,950', unit: 'per person', note: 'Demo price · Includes private cab' },
    ],
    image: SITE_CONFIG.images.spiti,
    imageAlt: 'Himalayan Tibetan Buddhist monastery complex and colorful prayer flags in mountain light',
    highlights: [
      'Guided tour of Tsuglagkhang Complex (His Holiness the Dalai Lama Temple)',
      'Walk the peaceful forested Kora circuit lined with prayer wheels and stupas',
      'Visit the Tibet Museum and observe monk philosophical debates (seasonal)',
      'Authentic Tibetan momo, thenthuk, and butter tea lunch in McLeod Ganj',
      'Optional extension to Norbulingka Institute for thangka painting & woodcarving',
    ],
    itinerary: [
      { label: '09:00 AM', title: 'Tsuglagkhang Complex & Namgyal Monastery', details: 'Meet your local cultural guide for an insightful walkthrough of the main shrine, Kalachakra murals, and courtyard.' },
      { label: '11:00 AM', title: 'Tibet Museum & Forest Kora Trail', details: 'Explore oral histories at the Tibet Museum before walking the quiet cedar-shaded kora loop.' },
      { label: '01:00 PM', title: 'Traditional Tibetan Lunch', details: 'Enjoy handmade steamed momos, shapta, and Himalayan herbal tea at a beloved community kitchen.' },
      { label: '02:30 PM', title: 'St. John in the Wilderness & Dharamkot', details: 'Stroll beneath towering deodars to the 1852 neo-Gothic church and finish with mountain views in Upper Dharamkot.' },
    ],
    inclusions: [
      'Knowledgeable local Tibetan/Himachali cultural guide',
      'Traditional Tibetan lunch and butter tea tasting',
      'Transfers for Norbulingka extension (on Private option)',
    ],
    exclusions: [
      'Personal donations and handicrafts',
      'Stay in McLeod Ganj',
    ],
    seo: {
      title: 'Dalai Lama Temple Tour in McLeod Ganj, Dharamshala | Shepherd in Mountains',
      description: 'Join a guided Dalai Lama Temple tour in McLeod Ganj with Shepherd in Mountains. Explore Tsuglagkhang, Tibet Museum, forest kora trails, and Tibetan cuisine.',
      keywords: 'Dalai Lama temple tour, McLeod Ganj walking tour, Tsuglagkhang guide, Dharamshala cultural tour',
    },
  },
  {
    slug: 'treks',
    title: 'Himalayan Treks',
    shortTitle: 'Treks',
    h1: 'Himalayan Treks for Beginners & Alpine Explorers',
    category: 'treks-trails',
    categoryLabel: 'Treks & Trails',
    region: 'Himachal & Kashmir',
    tagline: 'Cross high passes, camp in flower-carpeted bugyals, and summit 14,000 ft ridges.',
    shortDescription:
      'Guided multi-day treks including Hampta Pass, Bhrigu Lake, Triund–Indrahar, Beas Kund, and Kashmir Great Lakes.',
    overview:
      'Built for first-time trekkers and seasoned hikers alike, our Himalayan treks prioritize certified mountaineering leaders, warm dome tents, hot nutritious trail food, and small batch sizes. Choose from 2-day beginner alpine lake treks near Manali or 5-to-7-day dramatic crossover expeditions.',
    duration: '3 – 6 Days',
    maxAltitude: '14,100 ft',
    difficulty: 'Easy to Challenging',
    bestSeason: 'April – November (Snow Treks: Dec – Mar)',
    groupSize: '8 – 16 Trekkers',
    startingPoint: 'Manali / Dharamshala / Srinagar',
    priceDemo: '₹6,999',
    priceNumeric: 6999,
    priceUnit: 'per person',
    pricingTiers: [
      { name: 'Bhrigu Lake / Beas Kund (3D)', price: '₹6,999', unit: 'per person', note: 'Demo price · Beginner friendly' },
      { name: 'Hampta Pass + Chandratal (5D)', price: '₹9,850', unit: 'per person', note: 'Demo price · Most popular crossover' },
      { name: 'Kashmir Great Lakes (7D)', price: '₹16,900', unit: 'per person', note: 'Demo price · Alpine lakes circuit' },
    ],
    image: SITE_CONFIG.images.trek,
    imageAlt: 'Young hikers trekking across a lush green Himalayan alpine meadow with snow peaks behind',
    featured: true,
    highlights: [
      'IMF/NIM-certified trek leaders with high-altitude first-aid training',
      'Signature routes: Hampta Pass, Bhrigu Lake, Beas Kund, Triund & Kashmir Great Lakes',
      'High-grade four-season dome tents, sleeping bags (-10°C rated), and kitchen tent',
      'Hot soups, balanced Indian/Himalayan trail meals, and evening campfires below treeline',
      'Leave-No-Trace green trails policy with eco-friendly waste pack-out',
    ],
    itinerary: [
      { label: 'Day 01', title: 'Basecamp Drive & Forest Trail to Camp 1', details: 'Meet at our Manali office, drive to Jobra/trailhead, and ascend gently through maple and oak forests to camp.' },
      { label: 'Day 02', title: 'Alpine Meadows & Glacial Valley Camp', details: 'Follow turquoise glacial streams across wide pastures framed by vertical snow peaks.' },
      { label: 'Day 03', title: 'Pass Crossing / Summit Ridge Day', details: 'Early alpine start to reach the 14,000 ft pass or glacial lake, celebrating with hot trail tea and panoramic views.' },
      { label: 'Day 04', title: 'Descent & Return to Manali', details: 'Descend into the valley roadhead and drive back for celebratory showers and debrief.' },
    ],
    inclusions: [
      'All trail permits, forest camping fees, and local base transfers',
      'Shared alpine dome tents, sleeping bags, foam mats, and dining tent',
      'All nutritious vegetarian/eggetarian meals from Day 1 lunch to final breakfast',
      'Certified trek leader, local mountain guides, cooks, and safety gear (microspikes/gaiters when needed)',
    ],
    exclusions: [
      'Personal trekking boots, backpack, or off-loading mule charges',
      'Travel to Manali or Srinagar base',
    ],
    seo: {
      title: 'Himalayan Treks for Beginners & Experienced Hikers | Shepherd in Mountains',
      description: 'Join guided Himalayan treks from Manali, Dharamshala & Kashmir. Book Hampta Pass, Bhrigu Lake, Beas Kund & Kashmir Great Lakes with certified leaders.',
      keywords: 'Himalayan treks for beginners, Hampta Pass trek, Bhrigu Lake trek, Manali trekking packages, Kashmir Great Lakes trek',
    },
  },
  {
    slug: 'day-hikes',
    title: 'Day Hikes',
    shortTitle: 'Day Hikes',
    h1: 'Guided Himalayan Day Hikes in Manali, Lahaul & Dharamshala',
    category: 'treks-trails',
    categoryLabel: 'Treks & Trails',
    region: 'Himachal Pradesh',
    tagline: 'Big mountain views before sunset—no heavy packs, no overnight camping required.',
    shortDescription:
      'Half-day and full-day guided ridge walks including Jogini Falls, Lama Dugh, Sissu Ridge, Triund Day Push, and Bijli Mahadev.',
    overview:
      'Short on time or easing into mountain altitude? Our guided day hikes take you off crowded mall roads into whispering deodar forests, hidden waterfalls, and panoramic 10,000 ft meadows—complete with a local mountain guide, trail snacks, and a hot meadow picnic lunch.',
    duration: '5 – 8 Hours',
    maxAltitude: '10,100 ft',
    difficulty: 'Easy – Moderate',
    bestSeason: 'March – December',
    groupSize: '2 – 12 Travelers',
    startingPoint: 'Manali / Dharamshala',
    priceDemo: '₹1,750',
    priceNumeric: 1750,
    priceUnit: 'per person',
    pricingTiers: [
      { name: 'Half-Day Waterfall & Village Hike', price: '₹1,750', unit: 'per person', note: 'Demo price · Jogini / Jana Trail' },
      { name: 'Full-Day Ridge Hike + Picnic', price: '₹2,650', unit: 'per person', note: 'Demo price · Lama Dugh / Triund' },
    ],
    image: SITE_CONFIG.images.trek,
    imageAlt: 'Group of hikers walking along a sunlit mountain trail through pine forest and meadows',
    highlights: [
      'Handpicked trails: Lama Dugh meadow, Jogini–Vashisht ridge, Sissu Ridge & Triund',
      'Local naturalist guide sharing Himalayan flora, birds, and mountain folklore',
      'Freshly packed alpine picnic lunch and thermos of masala chai on the ridge',
      'Trekking poles and emergency first-aid kit carried by your guide',
    ],
    itinerary: [
      { label: '07:30 AM', title: 'Trailhead Meet & Warmup Briefing', details: 'Meet at Circuit House Road, Manali or your hotel; receive trekking poles and hydration tips.' },
      { label: '08:30 AM', title: 'Cedar Forest Ascent', details: 'Climb shaded switchbacks past wooden Himachali shrines and glacial streams.' },
      { label: '11:45 AM', title: 'Summit Meadow Views & Picnic Lunch', details: 'Unwind on a grassy knoll facing Indrasan and Deo Tibba peaks with hot chai and sandwiches.' },
      { label: '03:30 PM', title: 'Loop Descent to Base', details: 'Descend via an alternate village footpath and return in time for evening café hopping.' },
    ],
    inclusions: [
      'Local certified hiking guide',
      'Trailhead drop and pickup transfers',
      'Packed picnic lunch, seasonal fruits, energy bars, and hot mountain tea',
      'Trekking poles on complimentary loan',
    ],
    exclusions: [
      'Personal hiking shoes and rain jacket',
      'Extra café meals',
    ],
    seo: {
      title: 'Guided Day Hikes in Manali & Dharamshala | Shepherd in Mountains',
      description: 'Book scenic Himalayan day hikes in Manali, Lahaul & Dharamshala. Guided trails to Lama Dugh, Jogini Falls & Triund with trail picnics and local guides.',
      keywords: 'Manali day hikes, Lama Dugh hike, Triund day trek, Himachal day trails, guided mountain walks',
    },
  },
  {
    slug: 'camping-tours',
    title: 'Camping Tours',
    shortTitle: 'Camping',
    h1: 'Himalayan Camping Trips in Himachal, Spiti & Ladakh',
    category: 'activities',
    categoryLabel: 'Mountain Activities',
    region: 'Himachal & Ladakh',
    tagline: 'Wake up beside glacier rivers, pine clearings, and starry high-altitude lakes.',
    shortDescription:
      'Riverside and alpine meadow camping trips in Manali, Sethan, Jispa, Chandratal, and Pangong with bonfires and warm bedding.',
    overview:
      'Our camping trips in Himachal Pradesh and Ladakh blend rugged wilderness settings with genuine comfort. Sleep in weatherproof alpine dome tents or luxury Swiss glamping tents with thick thermal blankets, clean washroom facilities, acoustic bonfire nights, and hot home-style mountain meals.',
    duration: '2 Days / 1 Night (Custom up to 5N)',
    maxAltitude: '14,100 ft',
    difficulty: 'Easy',
    bestSeason: 'March – November',
    groupSize: '2 – 30 Travelers',
    startingPoint: 'Manali / Kasol / Jispa',
    priceDemo: '₹2,499',
    priceNumeric: 2499,
    priceUnit: 'per person',
    pricingTiers: [
      { name: 'Alpine Dome Camp (1N/2D)', price: '₹2,499', unit: 'per person', note: 'Demo price · Dinner, bonfire & breakfast' },
      { name: 'Riverside Glamping Swiss Tent', price: '₹3,850', unit: 'per person', note: 'Demo price · Attached washroom & BBQ' },
      { name: 'College / Group Camp Package (10+)', price: '₹2,150', unit: 'per person', note: 'Demo price · Includes team trail walk' },
    ],
    image: SITE_CONFIG.images.bonfire,
    imageAlt: 'Glowing canvas mountain tents beside a roaring bonfire under starry skies in Himachal Pradesh',
    featured: true,
    highlights: [
      'Scenic campsites in Sethan, Solang forest edge, Jispa riverbanks & Chandratal',
      'Evening wood-fired bonfire with acoustic music and tandoori snacks',
      'Clean hygienic washrooms, warm sleeping gear, and power backup',
      'Optional morning guided nature walk or riverside picnic add-on',
    ],
    itinerary: [
      { label: '02:00 PM', title: 'Camp Check-In & Welcome Tea', details: 'Arrive at our pine-fringed campsite, settle into your tent, and enjoy hot Himachali pakoras and chai.' },
      { label: '04:30 PM', title: 'Sunset Trail or River Walk', details: 'Join our camp host for an easy walk along the glacier stream or forest viewpoint.' },
      { label: '07:30 PM', title: 'Bonfire, Star-Gazing & Mountain Dinner', details: 'Gather around crackling cedar logs for live appetizers, stories, and a steaming hot buffet dinner.' },
      { label: '08:00 AM', title: 'Alpine Breakfast & Check-Out', details: 'Wake to mountain birdsong, enjoy a hearty hot breakfast, and depart refreshed.' },
    ],
    inclusions: [
      'Overnight stay in alpine dome or Swiss camp tent with thermal bedding',
      'Evening tea with snacks, bonfire setup, hot dinner, and next-day breakfast',
      'Guided sunset nature walk around the campsite',
    ],
    exclusions: [
      'Transfers to campsite (can be added from Manali)',
      'Personal beverages and extra BBQ orders',
    ],
    seo: {
      title: 'Camping Trips in Himachal Pradesh, Manali & Jispa | Shepherd in Mountains',
      description: 'Book riverside and alpine camping trips in Himachal with Shepherd in Mountains. Sethan, Manali, Jispa & Chandratal camps with bonfires, hot dinners & starry skies.',
      keywords: 'camping trips Himachal, Manali riverside camping, Sethan camping, Chandratal camps, bonfire camping India',
    },
  },
  {
    slug: 'jeep-safaris',
    title: 'Jeep Safaris',
    shortTitle: 'Jeep Safaris',
    h1: '4x4 Himalayan Jeep Safaris: Off-Road Expeditions',
    category: 'activities',
    categoryLabel: 'Mountain Activities',
    region: 'Himachal & Ladakh',
    tagline: 'Conquer dirt tracks, water crossings, and 16,000 ft passes in expedition-ready 4x4s.',
    shortDescription:
      'Half-day 4x4 trails in Sethan & Hampta Valley or multi-day trans-Himalayan jeep safaris across Spiti, Sach Pass, and Zanskar.',
    overview:
      'Built for thrill-seekers who want to go where ordinary cars turn back. Climb aboard our rugged, mountain-tuned 4x4 jeeps and rovers with experienced Himachali off-road drivers—tackling snow ruts, glacier river crossings, cliffside dirt tracks in Sach Pass and Pangi Valley, or sunset ridge trails above Manali.',
    duration: '1 Day to 8 Days',
    maxAltitude: '16,500 ft',
    difficulty: 'Moderate',
    bestSeason: 'April – November (Snow 4x4: Jan – Mar)',
    groupSize: '4 – 16 Travelers (4 per Jeep)',
    startingPoint: 'Manali',
    priceDemo: '₹4,500',
    priceNumeric: 4500,
    priceUnit: 'per person',
    pricingTiers: [
      { name: 'Full-Day Manali–Sethan 4x4 Safari', price: '₹4,500', unit: 'per person', note: 'Demo price · Includes rover-side lunch' },
      { name: 'Sach Pass & Pangi Valley (5D)', price: '₹21,500', unit: 'per person', note: 'Demo price · True off-road circuit' },
      { name: 'Zanskar & Shinku La 4x4 (7D)', price: '₹28,900', unit: 'per person', note: 'Demo price · Remote glacier highway' },
    ],
    image: SITE_CONFIG.images.hero,
    imageAlt: 'Rugged 4x4 expedition jeep parked on a dramatic Himalayan gravel pass road at golden hour',
    featured: true,
    highlights: [
      'Fleet of well-maintained 4x4 SUVs with recovery gear, roof racks, and radio comms',
      'Routes include Hampta Valley, Sethan snow trails, Shinku La, Zanskar & Sach Pass',
      'Signature rover-side hot coffee, mountain lunch, and photo stops at hidden passes',
      'Veteran local hill drivers trained in snow chains and glacial stream crossings',
    ],
    itinerary: [
      { label: 'Stage 01', title: 'Manali Briefing & Gear Check', details: 'Meet your expedition captain, load bags onto roof racks, and roll out along the Beas gorge.' },
      { label: 'Stage 02', title: 'Off-Road Ascent & High-Pass Tracks', details: 'Leave paved tarmac behind on sweeping dirt hairpins with panoramic views of snow-draped peaks.' },
      { label: 'Stage 03', title: 'Rover-Side Mountain Lunch', details: 'Set up camp chairs beside the 4x4 for hot parathas, rajma chawal, and steaming masala chai.' },
      { label: 'Stage 04', title: 'Valley Exploration & Golden-Hour Return', details: 'Cross glacial streams and capture dramatic twilight silhouettes before rolling back to camp.' },
    ],
    inclusions: [
      'Dedicated 4x4 expedition jeep, fuel, driver allowance, and mountain permits',
      'Rover-side hot tea and picnic lunch on day safaris (full stays & meals on multi-day)',
      'First-aid kit, recovery winch/straps, and oxygen backup',
    ],
    exclusions: [
      'Personal camera gear or drone permits',
      'Accommodation on 1-day safari packages',
    ],
    seo: {
      title: '4x4 Himalayan Jeep Safaris from Manali, Spiti & Zanskar | Shepherd in Mountains',
      description: 'Go off-road with Shepherd in Mountains 4x4 Jeep Safaris across Manali, Sethan, Spiti, Sach Pass & Zanskar. Rugged vehicles, local drivers & rover-side meals.',
      keywords: 'Himalayan jeep safari, Manali 4x4 tour, Spiti jeep expedition, Sach Pass 4x4 trip, Zanskar safari',
    },
  },
  {
    slug: 'skiing-courses',
    title: 'Skiing Courses',
    shortTitle: 'Skiing Courses',
    h1: 'Himalayan Skiing Courses in Solang Valley & Gulmarg',
    category: 'activities',
    categoryLabel: 'Mountain Activities',
    region: 'Manali & Gulmarg',
    tagline: 'Learn alpine carving from certified instructors on fresh Himalayan winter powder.',
    shortDescription:
      'Structured 3-day beginner and 7-day intermediate alpine skiing courses in Solang Valley (Manali), Sethan, and Gulmarg.',
    overview:
      'Turn winter in the Himalayas into a lifelong skill. Our structured skiing courses are taught by certified national-level instructors from Himachal and Kashmir—taking complete beginners from snowplow turns on gentle Solang slopes to confident parallel runs, with full European-grade ski gear and warm lodge stays included.',
    duration: '3 Days / 5 Days / 7 Days',
    maxAltitude: '10,500 ft',
    difficulty: 'Beginner & Intermediate',
    bestSeason: 'January – March',
    groupSize: '4 – 10 Students (1:4 instructor ratio)',
    startingPoint: 'Manali (Solang) or Gulmarg',
    priceDemo: '₹14,900',
    priceNumeric: 14900,
    priceUnit: 'per person',
    pricingTiers: [
      { name: '3-Day Beginner Intro Course', price: '₹14,900', unit: 'per person', note: 'Demo price · Solang Valley slopes' },
      { name: '6-Day Complete Alpine Certificate', price: '₹26,500', unit: 'per person', note: 'Demo price · Full gear + heated stay' },
      { name: 'Gulmarg Powder Progression (5D)', price: '₹34,000', unit: 'per person', note: 'Demo price · Intermediate skiers' },
    ],
    image: SITE_CONFIG.images.hero,
    imageAlt: 'Snow-covered Himalayan peaks and winter alpine slopes in Himachal Pradesh',
    highlights: [
      'Small 1:4 instructor-to-learner ratio for fast, safe progression',
      'Full rental kit included: carved skis, boots, poles, helmet, and goggles',
      'Heated mountain lodge accommodation with hot soups and high-energy breakfasts',
      'Course completion certificate and video technique review each evening',
    ],
    itinerary: [
      { label: 'Day 01', title: 'Gear Fitting, Balance & Snowplow Basics', details: 'Boot fitting, stance drills, safe falling techniques, and first controlled glides on nursery slopes.' },
      { label: 'Day 02', title: 'Linked Turns & Speed Control', details: 'Master linked wedge turns, edge grip, and confident stopping on longer blue-grade runs.' },
      { label: 'Day 03', title: 'Slope Progression & Evening Video Review', details: 'Transition toward parallel turns, navigate varied snow, and receive your completion certificate.' },
    ],
    inclusions: [
      'Certified alpine ski instructor and daily 5-hour slope coaching',
      'Skis, ski boots, poles, and safety helmet rental',
      'Heated mountain lodge stay with breakfast and hot dinner',
      'Daily transfers between lodge and Solang / Gulmarg ski slopes',
    ],
    exclusions: [
      'Personal waterproof ski jacket, gloves, and thermal base layers (available for rent)',
      'Ski lift / gondola passes where applicable',
    ],
    seo: {
      title: 'Skiing Courses in Manali (Solang Valley) & Gulmarg | Shepherd in Mountains',
      description: 'Learn alpine skiing in the Himalayas with Shepherd in Mountains. 3-day to 7-day beginner & intermediate skiing courses in Solang Valley and Gulmarg with full gear.',
      keywords: 'skiing courses Manali, Solang Valley ski course, Gulmarg skiing lessons, learn skiing India, winter adventure Himachal',
    },
  },
  {
    slug: 'cycling-trails',
    title: 'Cycling Trails',
    shortTitle: 'Cycling Trails',
    h1: 'Himalayan Mountain Biking & Cycling Trails',
    category: 'treks-trails',
    categoryLabel: 'Treks & Trails',
    region: 'Himachal & Ladakh',
    tagline: 'Pedal winding forest singletracks, apple-orchard roads, and epic high-altitude descents.',
    shortDescription:
      'Guided half-day MTB rides around Manali & Naggar plus multi-day supported cycling expeditions across Lahaul, Spiti, and Ladakh.',
    overview:
      'Feel the mountain breeze on two wheels. Whether you want an exhilarating morning mountain-bike trail through Naggar’s apple orchards and pine forests or a fully van-supported Manali-to-Leh cycling expedition, Shepherd in Mountains supplies tuned hydraulic-disc MTBs, trail marshals, mechanical backup, and hydration stops.',
    duration: 'Half Day to 9 Days',
    maxAltitude: '17,582 ft (Expedition)',
    difficulty: 'Easy to Challenging',
    bestSeason: 'April – November',
    groupSize: '2 – 12 Riders',
    startingPoint: 'Manali / Dharamshala',
    priceDemo: '₹2,200',
    priceNumeric: 2200,
    priceUnit: 'per person',
    pricingTiers: [
      { name: 'Half-Day Naggar Orchard MTB', price: '₹2,200', unit: 'per person', note: 'Demo price · 24 km scenic trail' },
      { name: 'Full-Day Atal Tunnel & Sissu Ride', price: '₹3,900', unit: 'per person', note: 'Demo price · Backup van + lunch' },
      { name: 'Manali–Leh Supported Cycling (9D)', price: '₹38,500', unit: 'per person', note: 'Demo price · Full crew & camps' },
    ],
    image: SITE_CONFIG.images.teaGardens,
    imageAlt: 'Winding mountain valley trails surrounded by lush greenery and Himalayan peaks',
    highlights: [
      'Well-maintained Trek / Scott / Polygon MTBs with helmets and gloves',
      'Dedicated backup sweep vehicle carrying spare parts, water, and luggage on full-day & expedition rides',
      'Scenic forest descents past Naggar Castle, Jana Waterfall, and Sissu Valley',
      'High-energy trail snacks, electrolytes, and local riverside lunch stops',
    ],
    itinerary: [
      { label: '08:00 AM', title: 'Bike Fit & Safety Check in Manali', details: 'Adjust saddle height, test brakes and gears, and review mountain road etiquette.' },
      { label: '08:45 AM', title: 'Pine Forest & Left-Bank Orchard Ride', details: 'Roll past traditional slate-roofed villages, apple groves, and suspension bridges over the Beas.' },
      { label: '11:30 AM', title: 'Trailside Chai & Mechanical Check', details: 'Refuel with fresh mountain fruit, electrolytes, and hot parathas overlooking the valley.' },
      { label: '01:30 PM', title: 'Downhill Flow Finish & Van Pickup', details: 'Coast down quiet backroads to the finish point with backup vehicle transfer back to base.' },
    ],
    inclusions: [
      'Quality geared mountain bike, helmet, and riding gloves',
      'Experienced lead cyclist and bike mechanic',
      'Support backup vehicle on Full-Day and Expedition rides',
      'Hydration, trail snacks, and picnic lunch (Full-Day)',
    ],
    exclusions: [
      'Personal cycling shorts or clipless pedals',
      'Damage caused by reckless riding',
    ],
    seo: {
      title: 'Himalayan Cycling Trails & MTB Tours in Manali | Shepherd in Mountains',
      description: 'Ride scenic mountain biking and cycling trails in Manali, Lahaul, Spiti & Ladakh with Shepherd in Mountains. Geared MTBs, backup vans, and local trail leads.',
      keywords: 'Manali cycling trails, Himalayan MTB tours, Manali to Leh cycling, mountain biking Himachal',
    },
  },
  {
    slug: 'group-tours',
    title: 'Group Tours',
    shortTitle: 'Group Tours',
    h1: 'Fixed-Departure Group Tours for Young Travelers & Colleges',
    category: 'activities',
    categoryLabel: 'Mountain Activities',
    region: 'Ladakh, Spiti, Himachal & Kashmir',
    tagline: 'Arrive solo or with friends—leave with a lifelong mountain crew.',
    shortDescription:
      'High-energy curated group trips for ages 18–45, solo travelers, friend circles, and college outings across Ladakh, Spiti, Manali & Kashmir.',
    overview:
      'Over 60% of our group travelers join solo or in pairs. We design fixed-departure community trips where ice-breakers happen naturally around trail tea stops, jeep playlists, and starry mountain bonfires—backed by safe female-friendly stays, verified local captains, and transparent all-inclusive pricing.',
    duration: '4 – 8 Days',
    maxAltitude: '17,982 ft',
    difficulty: 'Easy – Moderate',
    bestSeason: 'Year-round Weekly Departures',
    groupSize: '10 – 18 Travelers (Ages 18–45)',
    startingPoint: 'Delhi / Chandigarh / Manali / Srinagar',
    priceDemo: '₹11,999',
    priceNumeric: 11999,
    priceUnit: 'per person',
    pricingTiers: [
      { name: 'Manali–Kasol–Sissu Weekend (4D)', price: '₹11,999', unit: 'per person', note: 'Demo price · College & youth favorite' },
      { name: 'Spiti Community Expedition (7D)', price: '₹18,900', unit: 'per person', note: 'Demo price · Every Saturday' },
      { name: 'Custom College / Corporate Batch (15+)', price: '₹9,500', unit: 'per person', note: 'Demo price · Custom dates & branding' },
    ],
    image: SITE_CONFIG.images.bonfire,
    imageAlt: 'Group of young travelers gathered happily around a mountain bonfire and dinner table in the Himalayas',
    featured: true,
    highlights: [
      'Curated community vibe specifically for ages 18–45 (solo-friendly & safe)',
      'Dedicated energetic trip captain handling logistics, permits, and group fun',
      'Evening bonfires, acoustic jam sessions, stargazing, and riverside picnics',
      'Special custom itineraries and group pricing for college clubs & office teams',
    ],
    itinerary: [
      { label: 'Day 01', title: 'Crew Meetup & Mountain Arrival', details: 'Board together or meet in Manali, check into mountain camps, and kick off with a sunset welcome bonfire.' },
      { label: 'Day 02', title: 'Signature Valley Expedition & Trail Walk', details: 'Head out in convoy for glacier waterfalls, high passes, and rover-side outdoor lunch.' },
      { label: 'Day 03', title: 'Adventure Day: Hike, Camp & Acoustic Night', details: 'Guided scenic hike followed by BBQ snacks, campfire games, and local Himachali feast.' },
      { label: 'Day 04', title: 'Café Morning & Group Farewell', details: 'Exchange photos, pick up local keepsakes, and depart with your new mountain crew.' },
    ],
    inclusions: [
      'Boutique hostels, mountain camps, or twin/triple sharing hotels',
      'All group transfers in tempo travellers or 4x4 convoy',
      'Breakfast, dinners, and minimum 2 bonfire evenings',
      'Dedicated Shepherd in Mountains trip captain throughout',
    ],
    exclusions: [
      'Personal shopping, café stops, and optional adventure add-ons',
      'Meals during transit unless specified',
    ],
    seo: {
      title: 'Himalayan Group Tours for Solo Travelers & Colleges | Shepherd in Mountains',
      description: 'Join fixed-departure Himalayan group tours for ages 18–45. Solo-friendly trips to Ladakh, Spiti, Kashmir & Manali with bonfires, captains & great company.',
      keywords: 'Himalayan group tours, college trips Himachal, solo traveler group trips India, youth adventure tours Manali',
    },
  },
  {
    slug: 'lahaul-toys',
    title: 'Lahaul Toys Cultural Trail',
    shortTitle: 'Lahaul Toys',
    h1: 'Lahaul Toys: Traditional Himalayan Craft & Village Heritage Activity',
    category: 'activities',
    categoryLabel: 'Mountain Activities',
    region: 'Lahaul',
    tagline: 'A hands-on cultural village activity celebrating Lahaul’s century-old folk woodcraft, woollen craft & mountain storytelling.',
    shortDescription:
      'An interactive local heritage tour & workshop activity in Lahaul Valley—walk historic villages, meet elders, and try traditional Himalayan wood & wool toy-making.',
    overview:
      'Far from a typical souvenir stop, our Lahaul Toys experience is an authentic cultural immersion tour and hands-on village activity in the quiet hamlets of Lahaul (Gondhla, Keylong & Trilokinath). Spend a crisp mountain day walking slate-roofed villages, learning the stories behind traditional winter-crafted Lahauli wooden and hand-spun wool folk toys, sitting beside local artisans to shape your own keepsake, and sharing hot salted tea and buckwheat chiltas in a heritage courtyard.',
    duration: 'Half Day / Full Day Activity',
    maxAltitude: '10,400 ft',
    difficulty: 'Easy (All Ages)',
    bestSeason: 'April – November',
    groupSize: '2 – 12 Travelers',
    startingPoint: 'Manali or Keylong',
    priceDemo: '₹2,400',
    priceNumeric: 2400,
    priceUnit: 'per person',
    pricingTiers: [
      { name: 'Half-Day Village Craft Activity', price: '₹2,400', unit: 'per person', note: 'Demo price · Guided village walk + workshop' },
      { name: 'Full-Day Lahaul Heritage & Lunch', price: '₹3,950', unit: 'per person', note: 'Demo price · Includes Manali transfers & home meal' },
    ],
    image: SITE_CONFIG.images.spiti,
    imageAlt: 'Traditional Himalayan valley village and mountain slopes in Lahaul Himachal Pradesh',
    highlights: [
      'Guided heritage walk through traditional timber-and-stone Lahauli villages',
      'Interactive hands-on folk toy carving & hand-spun wool craft session with local elders',
      'Direct community-supported tourism: 100% of workshop honorarium goes to village hosts',
      'Traditional Lahauli kitchen hospitality with chiltas, walnut chutney, and salted butter tea',
      'Can be seamlessly paired with any Sissu, Jispa, or Spiti itinerary',
    ],
    itinerary: [
      { label: '09:00 AM', title: 'Scenic Drive Through Atal Tunnel into Lahaul', details: 'Cross into the sunlit Chandra Valley with a local Lahauli cultural host.' },
      { label: '10:30 AM', title: 'Village Courtyard Welcome & Folk Stories', details: 'Sip warm herbal tea while learning how winter-bound Lahauli families crafted folk wood and wool toys across generations.' },
      { label: '11:30 AM', title: 'Hands-On Craft Activity Session', details: 'Try traditional wool-twisting, natural-dye motifs, or soft pinewood shaping guided by village artisans.' },
      { label: '01:30 PM', title: 'Home-Cooked Lahauli Lunch & Village Walk', details: 'Dine with the host family and stroll past barley terraces before returning to Manali or Jispa.' },
    ],
    inclusions: [
      'Local Lahauli cultural guide and artisan workshop facilitation',
      'All natural craft materials for the hands-on activity',
      'Home-cooked traditional Lahauli lunch and butter tea',
      'Return vehicle transfers from Manali (on Full-Day option)',
    ],
    exclusions: [
      'Personal purchases from village weavers',
      'Overnight stay in Lahaul (can be added)',
    ],
    seo: {
      title: 'Lahaul Toys Cultural Tour & Village Activity | Shepherd in Mountains',
      description: 'Experience Lahaul Toys—a unique cultural village tour and hands-on Himalayan folk craft activity in Lahaul Valley with local artisans and home-cooked meals.',
      keywords: 'Lahaul toys activity, Lahaul cultural tour, Lahaul village experience, Manali cultural day tour',
    },
  },
  {
    slug: 'picnic-lunches',
    title: 'Alpine Picnic Lunches',
    shortTitle: 'Picnic Lunches',
    h1: 'Himalayan Meadow & Riverside Picnic Lunches',
    category: 'dining',
    categoryLabel: 'Bonfire & Dining',
    region: 'Manali, Lahaul & Dharamshala',
    tagline: 'Woven rugs, snow-peak views, and freshly prepared mountain picnics in secret clearings.',
    shortDescription:
      'Curated outdoor picnic lunches set in quiet deodar clearings, apple orchards, and glacial riverbanks for couples, friends, and families.',
    overview:
      'Trade noisy restaurants for a private mountain meadow. Our team scouts serene, uncrowded riverbanks and pine clearings around Manali, Sethan, Sissu, and Dharamshala—setting up warm woollen picnic rugs, low wooden tables, hot artisanal mountain dishes, chilled local apple juice, and freshly brewed masala chai.',
    duration: '3 – 4 Hours',
    maxAltitude: '8,800 ft',
    difficulty: 'Easy',
    bestSeason: 'March – November',
    groupSize: '2 – 20 Guests',
    startingPoint: 'Manali / Dharamshala',
    priceDemo: '₹1,450',
    priceNumeric: 1450,
    priceUnit: 'per person',
    pricingTiers: [
      { name: 'Couples Private Meadow Picnic', price: '₹3,600', unit: 'per couple', note: 'Demo price · Custom setup & 3-course menu' },
      { name: 'Friends & Group Picnic (4+)', price: '₹1,450', unit: 'per person', note: 'Demo price · Hot grill + orchard snacks' },
    ],
    image: SITE_CONFIG.images.trek,
    imageAlt: 'Sunlit green Himalayan alpine meadow overlooking pine forests and snow peaks',
    highlights: [
      'Handpicked private spots beside glacial streams, apple orchards, or cedar groves',
      'Freshly cooked Himachali Siddu, grilled trout/paneer, artisanal sandwiches & seasonal fruit',
      'Comfortable woollen blankets, cushions, low camp tables, and shade canopy',
      'Strict Leave-No-Trace setup with reusable copper and ceramic tableware',
    ],
    itinerary: [
      { label: '11:30 AM', title: 'Scenic Drive or Short Walk to the Clearing', details: 'Arrive to find your woven rug, cushions, and mountain backdrop ready.' },
      { label: '12:15 PM', title: 'Fresh Hot Mountain Lunch Service', details: 'Enjoy freshly prepared starters, local Himachali mains, and orchard juices.' },
      { label: '02:00 PM', title: 'Relax, Play & Pour-Over Coffee', details: 'Read, play acoustic guitar, or dip your feet in the glacial stream over hot chai.' },
    ],
    inclusions: [
      'Complete styled outdoor picnic setup (rugs, cushions, low table, tableware)',
      '3-course freshly cooked mountain lunch and hot chai / coffee',
      'Dedicated camp host and eco-friendly cleanup',
    ],
    exclusions: [
      'Return cab transfer if outside Manali town limits (available on request)',
    ],
    seo: {
      title: 'Himalayan Picnic Lunches in Manali & Dharamshala | Shepherd in Mountains',
      description: 'Book scenic riverside and meadow picnic lunches in Manali, Lahaul & Dharamshala with Shepherd in Mountains. Curated outdoor setups and fresh mountain food.',
      keywords: 'Manali picnic lunch, riverside picnic Himachal, outdoor dining Manali, couples mountain picnic',
    },
  },
  {
    slug: 'bonfire-dinners',
    title: 'Bonfires with Dinner Packages',
    shortTitle: 'Bonfire Dinners',
    h1: 'Bonfire Dinner Packages Under Himalayan Starlight',
    category: 'dining',
    categoryLabel: 'Bonfire & Dining',
    region: 'Manali, Sethan & Jispa',
    tagline: 'Crackling cedar logs, live mountain BBQ, warm lanterns, and acoustic nights under the stars.',
    shortDescription:
      'Private and group bonfire evening packages with live tandoor snacks, authentic Himachali & North Indian buffet dinner, and warm seating.',
    overview:
      'Nothing defines a mountain evening like gathering around a roaring wood fire as temperatures drop and stars fill the valley sky. Our Bonfire Dinner Packages are crafted for couples, friend groups, birthday celebrations, and college batches—hosted in scenic pine clearings and riverside lawns near Manali and Jispa.',
    duration: 'Evening (6:30 PM – 10:30 PM)',
    maxAltitude: '8,500 ft',
    difficulty: 'Easy',
    bestSeason: 'Year-round',
    groupSize: '2 – 40 Guests',
    startingPoint: 'Manali / Sethan / Jispa',
    priceDemo: '₹1,600',
    priceNumeric: 1600,
    priceUnit: 'per person',
    pricingTiers: [
      { name: 'Couples Private Bonfire Dinner', price: '₹4,500', unit: 'per couple', note: 'Demo price · Private firepit, lanterns & 4-course meal' },
      { name: 'Friends & Small Group (4 – 10)', price: '₹1,600', unit: 'per person', note: 'Demo price · Live BBQ starters + hot dinner' },
      { name: 'Large Group / College Party (12+)', price: '₹1,350', unit: 'per person', note: 'Demo price · Full buffet + acoustic setup' },
    ],
    image: SITE_CONFIG.images.bonfire,
    imageAlt: 'Crackling mountain bonfire with lantern-lit wooden dinner table and glowing tents under a starry sky',
    featured: true,
    highlights: [
      'Sustained seasoned-wood bonfire with comfortable log benches, camp chairs & warm blankets',
      'Live charcoal BBQ skewers (paneer, mountain chicken, roasted corn & Himalayan trout option)',
      'Steaming copper-pot dinner featuring Dal Makhani, Dham specialties, tandoori rotis & hot gulab jamun',
      'Warm brass lanterns, stargazing ambiance, and optional acoustic guitarist',
    ],
    itinerary: [
      { label: '06:30 PM', title: 'Arrival & Fire Lighting at Blue Hour', details: 'Welcome mug of hot ginger-honey-lemon or tomato-basil soup as dusk settles over the pines.' },
      { label: '07:15 PM', title: 'Live Charcoal Starters & Acoustic Vibes', details: 'Freshly grilled mountain skewers served straight off the embers.' },
      { label: '08:30 PM', title: 'Lantern-Lit Mountain Dinner Feast', details: 'Hearty hot main course spread served family-style beside the glowing firepit.' },
      { label: '10:00 PM', title: 'Hot Dessert & Stargazing Wrap-Up', details: 'Finish with warm gulab jamun or spiced mountain kahwa before safe return.' },
    ],
    inclusions: [
      'Private or group bonfire setup with firewood for 3.5+ hours',
      'Welcome hot soup, 2 live BBQ starters, full hot dinner, and hot dessert',
      'Warm fleece throws, brass lantern lighting, and dedicated hosts',
    ],
    exclusions: [
      'Live acoustic musician (optional add-on)',
      'Hotel pickup/drop outside 5 km of Manali Mall Road',
    ],
    seo: {
      title: 'Bonfire Dinner Packages in Manali & Himachal | Shepherd in Mountains',
      description: 'Book private & group bonfire dinner packages in Manali, Sethan & Jispa with Shepherd in Mountains. Live BBQ, lantern-lit tables, hot mountain meals & starry skies.',
      keywords: 'bonfire dinner Manali, bonfire packages Himachal, private mountain dinner Manali, group bonfire party',
    },
  },
  {
    slug: 'rover-side-dining',
    title: 'Rover-Side Dinners & Lunches',
    shortTitle: 'Rover-Side Dining',
    h1: 'Rover-Side Dinners & Lunches: Overland Expedition Dining',
    category: 'dining',
    categoryLabel: 'Bonfire & Dining',
    region: 'Manali, Lahaul, Spiti & Ladakh',
    tagline: 'Tailgate expedition dining beside our 4x4 rovers at jaw-dropping Himalayan viewpoints.',
    shortDescription:
      'Signature overland dining right beside our expedition 4x4 vehicles—complete with awning, camp kitchen, hot mountain meals, and firepit.',
    overview:
      'Our signature Shepherd in Mountains experience. We drive our equipped 4x4 expedition rover to a dramatic high-altitude ridge, snowline turnout, or glacial riverbed far from any café—deploying side awnings, folding oak tables, brass lanterns, and a live portable camp kitchen to serve piping hot lunches or starlit dinners right beside the rover.',
    duration: '3 – 4 Hours (Lunch or Dinner)',
    maxAltitude: '13,500 ft',
    difficulty: 'Easy',
    bestSeason: 'Year-round (Route adapted by snow season)',
    groupSize: '2 – 12 Guests',
    startingPoint: 'Manali / Jispa / Kaza',
    priceDemo: '₹2,250',
    priceNumeric: 2250,
    priceUnit: 'per person',
    pricingTiers: [
      { name: 'Rover-Side Scenic Lunch', price: '₹2,250', unit: 'per person', note: 'Demo price · 4x4 drive + live camp lunch' },
      { name: 'Twilight Rover-Side Dinner & Fire', price: '₹2,950', unit: 'per person', note: 'Demo price · Lantern table, BBQ & firepit' },
      { name: 'Private Couples Overland Table', price: '₹6,800', unit: 'per couple', note: 'Demo price · Exclusive rover, chef & route' },
    ],
    image: SITE_CONFIG.images.bonfire,
    imageAlt: 'Overland 4x4 rover parked next to a lantern-lit wooden dinner table and crackling bonfire in pine forest',
    featured: true,
    highlights: [
      'Off-road 4x4 scenic drive to a secluded panoramic Himalayan viewpoint',
      'Full overland tailgate setup: awning, timber table, camp chairs & warm storm lanterns',
      'Chef-prepared hot meal cooked fresh on-site—soups, grilled mains, Himachali breads & pour-over coffee',
      'Evening edition includes portable smokeless firepit and thermal lap blankets',
    ],
    itinerary: [
      { label: 'Step 01', title: '4x4 Pickup from Manali or Basecamp', details: 'Board our rigged expedition 4x4 and head off the highway toward a hidden ridge or riverbank.' },
      { label: 'Step 02', title: 'Overland Camp Kitchen Deployment', details: 'Watch the side awning, wooden table, and warm lanterns come alive against towering mountain peaks.' },
      { label: 'Step 03', title: 'Piping-Hot Multi-Course Meal', details: 'Savor freshly grilled mountain starters, slow-cooked mains, and spiced kahwa right beside the rover.' },
      { label: 'Step 04', title: 'Twilight Photos & Return Drive', details: 'Capture unforgettable overland photography before cruising comfortably back to your stay.' },
    ],
    inclusions: [
      '4x4 overland expedition vehicle with driver and scenic route access',
      'Full rover-side dining setup, chef, and multi-course hot lunch or dinner',
      'Portable firepit (for dinner edition) and warm fleece blankets',
    ],
    exclusions: [
      'Custom celebration cakes or floral decor (available as add-ons)',
    ],
    seo: {
      title: 'Rover-Side Dinners & Lunches in Manali & Himalayas | Shepherd in Mountains',
      description: 'Experience signature Rover-Side Dinners & Lunches with Shepherd in Mountains. 4x4 overland drive to hidden Himalayan viewpoints with live camp kitchen and firepit.',
      keywords: 'rover side dinner Manali, overland dining Himalayas, 4x4 lunch Manali, unique dining Himachal Pradesh',
    },
  },
];

export function getTourBySlug(slug: string): TourItem | undefined {
  return TOURS.find((tour) => tour.slug === slug);
}
