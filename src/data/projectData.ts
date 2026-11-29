// Project Data and content matching ERA Estate
export interface Apartment {
  id: string;
  building: string;
  section: string;
  floor: number;
  rooms: number;
  area: number;
  price: string;
  status: 'available' | 'reserved' | 'sold';
  features: string[];
  image: string;
}

export const APARTMENTS_DATA: Apartment[] = [
  {
    id: 'ERA-304',
    building: 'Tower I — Dawn',
    section: 'West Wing',
    floor: 4,
    rooms: 1,
    area: 54.2,
    price: '34 800 000 ₽',
    status: 'available',
    features: ['Panoramic glazing', 'Ceiling 3.4m', 'River view terrace', 'Art Deco arched entry'],
    image: '/assets/images/interior_living.jpg'
  },
  {
    id: 'ERA-712',
    building: 'Tower II — Zenith',
    section: 'Central Gallery',
    floor: 12,
    rooms: 2,
    area: 88.5,
    price: '58 200 000 ₽',
    status: 'available',
    features: ['Master bedroom with en-suite', 'Double orientation', 'Derbenevskaya Embankment view'],
    image: '/assets/images/apt_zenith.jpg'
  },
  {
    id: 'ERA-1402',
    building: 'Tower III — Meridian',
    section: 'North Tower',
    floor: 18,
    rooms: 3,
    area: 124.0,
    price: '89 500 000 ₽',
    status: 'available',
    features: ['Corner panoramic views', 'Private elevator access', 'Artisan fireplace area', 'Walk-in dressing room'],
    image: '/assets/images/apt_meridian.jpg'
  },
  {
    id: 'ERA-PH01',
    building: 'Tower I — Dawn',
    section: 'Penthouse Crown',
    floor: 32,
    rooms: 4,
    area: 210.8,
    price: '175 000 000 ₽',
    status: 'available',
    features: ['360° Moscow panorama', 'Private rooftop terrace', 'Art Deco ceiling 4.2m', 'Individual climate zones'],
    image: '/assets/images/interior_bathroom.jpg'
  },
  {
    id: 'ERA-508',
    building: 'Tower IV — Solstice',
    section: 'East Garden',
    floor: 8,
    rooms: 2,
    area: 76.4,
    price: '49 900 000 ₽',
    status: 'available',
    features: ['Park & courtyard view', 'French balcony', 'Smart home automation'],
    image: '/assets/images/apt_solstice.jpg'
  },
  {
    id: 'ERA-905',
    building: 'Tower V — Aurora',
    section: 'Waterfront Frontage',
    floor: 15,
    rooms: 3,
    area: 112.3,
    price: '79 100 000 ₽',
    status: 'reserved',
    features: ['Riverbend panorama', 'Wine cabinet alcove', '2 parking spaces included'],
    image: '/assets/images/apt_aurora.jpg'
  }
];

export const LIFESTYLE_SLIDES = [
  {
    id: '01',
    category: 'WATERFRONT & EMBANKMENT',
    title: 'Morning serenity on Derbenevskaya',
    time: '2 MIN',
    distance: 'Walk to river promenade',
    description: 'Direct pedestrian access to the redesigned riverside boulevard. Jogging tracks, riverboat moorings, and gentle morning breeze from the Moskva River.',
    image: '/assets/images/lifestyle_waterfront.jpg'
  },
  {
    id: '02',
    category: 'MUSIC & CULTURE',
    title: 'House of Music & Tretyakov Gallery',
    time: '7 MIN',
    distance: 'Drive to cultural centers',
    description: 'Surrounded by the capital’s high-culture epicenter. Enjoy philharmonic concerts, avant-garde art exhibitions, and curated theatrical seasons right at your doorstep.',
    image: '/assets/images/lifestyle_culture.jpg'
  },
  {
    id: '03',
    category: 'PARKS & NATURE',
    title: 'Centennial landscaped courtyards',
    time: '0 MIN',
    distance: 'Private inner garden estate',
    description: 'An exclusive 1.8-hectare secluded oasis by renowned landscape masters. Century-old linden trees, stepped water cascades, and private reading pavilions.',
    image: '/assets/images/lifestyle_park.jpg'
  },
  {
    id: '04',
    category: 'GASTRONOMY',
    title: 'Haute cuisine and artisan markets',
    time: '5 MIN',
    distance: 'Paveletskaya Plaza culinary district',
    description: 'Michelin-starred dining concepts, private club bars, organic farm markets, and artisanal French boulangeries within a stone’s throw.',
    image: '/assets/images/lifestyle_dining.jpg'
  },
  {
    id: '05',
    category: 'LUXURY SHOPPING',
    title: 'Curated concept boutiques & galleries',
    time: '8 MIN',
    distance: 'Zamoskvorechye historical boutiques',
    description: 'Private shopping lounges, bespoke tailoring houses, interior design ateliers, and signature lifestyle stores.',
    image: '/assets/images/lifestyle_shopping.jpg'
  }
];

export const AMENITIES_DATA = [
  {
    title: 'The Grand Art Deco Lobby',
    subtitle: 'Triple-height ceiling with bespoke chandelier',
    description: 'Natural Brazilian marble, fluted brass pilasters, and 24/7 concierge assistance crafted to echo 1930s Manhattan grandeur.',
    image: '/assets/images/interior_lobby.jpg'
  },
  {
    title: 'Private Wellness & Spa Club',
    subtitle: 'Thermal suite and 25m infinity pool',
    description: 'State-of-the-art recovery zone reserved exclusively for ERA residents, featuring cedar saunas, cryotherapy, and personal wellness coaches.',
    image: '/assets/images/amenity_wellness.jpg'
  },
  {
    title: 'The Sky Cigar & Business Lounge',
    subtitle: 'Floor 28 executive enclave',
    description: 'A private retreat with panoramic skyline views, secured meeting rooms, collector’s library, and bespoke sommelier service.',
    image: '/assets/images/amenity_lounge.jpg'
  },
  {
    title: 'Private Underground Sanctuary',
    subtitle: 'Valet parking & climate storage',
    description: 'Multilevel subterranean parking with high-speed EV chargers, car spa, private vault storage, and license-plate recognition gates.',
    image: '/assets/images/amenity_parking.jpg'
  }
];

export const LOCATION_POINTS = [
  { id: 1, name: 'ERA Quarter', type: 'residence', coords: [0, 0, 0], desc: 'Derbenevskaya Embankment, 15B' },
  { id: 2, name: 'Derbenevskaya Quay', type: 'waterfront', coords: [-12, 0, 8], desc: '200 meters to water promenade' },
  { id: 3, name: 'Paveletskaya Plaza', type: 'transport', coords: [-18, 0, -15], desc: 'Aeroexpress to Sheremetyevo & high-speed links' },
  { id: 4, name: 'Moscow International House of Music', type: 'culture', coords: [15, 0, -10], desc: 'World-renowned concert halls' },
  { id: 5, name: 'Zamoskvorechye Historical Core', type: 'lifestyle', coords: [10, 0, 16], desc: 'Historical merchant estates and parks' },
  { id: 6, name: 'Danilovsky District Park', type: 'park', coords: [-14, 0, 22], desc: 'Lush green public park & jogging paths' }
];
