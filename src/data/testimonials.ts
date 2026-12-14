export interface TestimonialItem {
  id: string;
  name: string;
  age: number;
  city: string;
  travelerType: string;
  tripTaken: string;
  tripSlug: string;
  date: string;
  quote: string;
  highlightOutcome: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Aarav Mehta',
    age: 26,
    city: 'Bengaluru',
    travelerType: 'Solo Traveler · Product Designer',
    tripTaken: 'Spiti Valley Trip (7 Days)',
    tripSlug: 'spiti-tours',
    date: 'June 2025',
    quote:
      'I signed up solo and was nervous about high altitude and driving across Kunzum Pass. Our Shepherd in Mountains captain paced our acclimatization smoothly, checked our oxygen every evening, and turned 11 strangers into a crew that still meets up every month.',
    highlightOutcome: 'Zero AMS issues across 15,000 ft passes with 11 new travel friends',
  },
  {
    id: 't2',
    name: 'Rhea & Siddharth Kapoor',
    age: 29,
    city: 'Mumbai',
    travelerType: 'Couple · Architect & Filmmaker',
    tripTaken: 'Rover-Side Dinner & Lahaul 4x4 Safari',
    tripSlug: 'rover-side-dining',
    date: 'October 2025',
    quote:
      'Instead of a crowded Manali restaurant for our anniversary, they drove us up an empty pine ridge in a 4x4 rover, lit brass lanterns, and served hot grilled trout and kahwa beside a crackling fire while snow peaks glowed purple. Easily the best evening of our trip.',
    highlightOutcome: 'Private twilight 4x4 overland dinner setup in 40 mins from Manali',
  },
  {
    id: 't3',
    name: 'Nikhil Sharma',
    age: 22,
    city: 'Delhi University',
    travelerType: 'College Group Leader (18 Students)',
    tripTaken: 'Hampta Pass Trek & Sethan Bonfire Camp',
    tripSlug: 'treks',
    date: 'July 2025',
    quote:
      'Organizing a Himalayan trek for 18 college friends usually ends in chaos. Shepherd in Mountains handled our permits, sleeping bags, vegetarian meal preferences, and safety gear without a single hiccup—and the post-trek bonfire dinner in Sethan was legendary.',
    highlightOutcome: 'All 18 first-time trekkers crossed 14,100 ft Hampta Pass safely',
  },
  {
    id: 't4',
    name: 'Meera Nair',
    age: 31,
    city: 'Pune',
    travelerType: 'Solo Female Traveler · Software Engineer',
    tripTaken: 'Ladakh Expedition (Manali to Leh)',
    tripSlug: 'ladakh-tours',
    date: 'August 2025',
    quote:
      'Safety and honest local leadership matter most when I travel solo. From clean homestays in Turtuk to a calm, experienced driver across Chang La, I felt looked after at every mile without ever feeling restricted.',
    highlightOutcome: '7-day Manali–Leh–Pangong loop completed smoothly as a solo traveler',
  },
  {
    id: 't5',
    name: 'Kabir & Friends',
    age: 24,
    city: 'Chandigarh',
    travelerType: 'Group of 5 Friends',
    tripTaken: 'Solang Valley Skiing Course (3 Days)',
    tripSlug: 'skiing-courses',
    date: 'February 2026',
    quote:
      'None of us had ever clipped into skis before. With a 1:4 instructor ratio and properly fitted boots, all five of us were linking turns down the main Solang slope by Day 3 afternoon. Already planning our Gulmarg progression next winter.',
    highlightOutcome: 'Complete beginners skiing linked blue runs within 72 hours',
  },
  {
    id: 't6',
    name: 'Ananya Chatterjee',
    age: 34,
    city: 'Kolkata',
    travelerType: 'Cultural & Outdoor Traveler',
    tripTaken: 'Dharamshala Tea Garden & Dalai Lama Temple Tour',
    tripSlug: 'dharamshala-tea-garden-tours',
    date: 'April 2025',
    quote:
      'The morning walk through the Kangra tea gardens with the snow-covered Dhauladhars looming overhead felt surreal. Our guide knew the estate pickers by name and took us to a quiet monastery courtyard in McLeod Ganj we would never have found alone.',
    highlightOutcome: 'Two full Kangra cultural days paired with 4-tea tasting flight',
  },
];
