import { DestinationItem } from '../types/rental';

/**
 * Sample regional destinations & outstation corridors based on the reference site
 * architecture. Configurable per client hub & operating region.
 */
export const POPULAR_DESTINATIONS: DestinationItem[] = [
  {
    id: 'srirangam',
    name: 'Srirangam Heritage Circuit',
    region: 'Local River Island Loop',
    distanceLabel: '12 km from City Centre',
    highlight: 'Sri Ranganathaswamy & Jambukeswarar',
    description:
      'Half-day and full-day chauffeured heritage loops covering major island temples with convenient parking drop-offs.',
    image: '/images/destinations/srirangam.jpg',
    category: 'Heritage & Pilgrimage',
  },
  {
    id: 'rockfort',
    name: 'Rockfort & Woraiyur Core',
    region: 'Historic City Sector',
    distanceLabel: 'Central City Circuit',
    highlight: 'Ucchi Pillayar & Vekkaliamman',
    description:
      'Flexible city-zone travel through historic temple hills and market quarters in nimble hatchbacks or sedans.',
    image: '/images/destinations/rockfort.jpg',
    category: 'Heritage & Pilgrimage',
  },
  {
    id: 'samayapuram',
    name: 'Samayapuram & Northern Corridor',
    region: 'North-Eastern Circuit',
    distanceLabel: '20 km Corridor',
    highlight: 'Samayapuram & Tirupattur',
    description:
      'Dedicated morning or full-day family MUV routes with spacious 6- and 7-seater cabins.',
    image: '/images/destinations/samayapuram.jpg',
    category: 'Heritage & Pilgrimage',
  },
  {
    id: 'viralimalai',
    name: 'Viralimalai & Vayalur Trail',
    region: 'Suburban Hill & Green Belt',
    distanceLabel: '28 km Scenic Drive',
    highlight: 'Hilltop Murugan & Countryside',
    description:
      'Relaxed countryside self-drive or chauffeured escape through agricultural belts and granite hilltops.',
    image: '/images/destinations/viralimalai.jpg',
    category: 'Hill Station & Scenic',
  },
  {
    id: 'ooty-kodaikanal',
    name: 'Kodaikanal & Ooty Hill Retreats',
    region: 'Western Ghats Outstation',
    distanceLabel: '200 – 280 km',
    highlight: 'Multi-Day Hill Station Touring',
    description:
      'High-torque SUVs and Innova Crysta rentals tuned for ghat climbs, weekend retreats, and family holidays.',
    category: 'Hill Station & Scenic',
  },
  {
    id: 'intercity',
    name: 'Chennai · Madurai · Coimbatore · Rameswaram',
    region: 'Statewide Intercity Corridors',
    distanceLabel: '140 – 330 km',
    highlight: 'One-Way & Round-Trip Outstation',
    description:
      'Reliable point-to-point airport connects, corporate commutes, and coastal pilgrimage routes.',
    category: 'Intercity Corridor',
  },
];
