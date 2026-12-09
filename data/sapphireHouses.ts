export interface ConceptGroup {
  id: string;
  title: string;
  images: string[];
}

export interface SapphireHouse {
  id: string;
  area: string;
  code: string;
  series: string;
  available: boolean;
  status: string;
  config: string;
  toilets: string;
  facing: string;
  uds: string;
  floorPlan: string;
  concept: ConceptGroup[];
}

export const sapphireHouses: SapphireHouse[] = [
  {
    id: "f1",
    area: "1,084",
    code: "F1, S1, T1",
    series: "Elite Series F1",
    available: false,
    status: "Sold Out",
    config: "3BHK Luxury Suite",
    toilets: "3",
    facing: "East Facing",
    uds: "485",
    floorPlan: "/images/blue-print/elite-series-f1-by-mala-constructions.webp",
    concept: [
      {
        id: "living",
        title: "Living & Dining",
        images: [
          "/images/sapphire-concepts/f1-living-1.webp",
          "/images/sapphire-concepts/f1-living-2.webp",
          "/images/sapphire-concepts/f1-living-3.webp",
          "/images/sapphire-concepts/f1-living-4.webp",
          "/images/sapphire-concepts/f1-living-5.webp",
        ],
      },
      {
        id: "b1",
        title: "Bedroom 1",
        images: [
          "/images/sapphire-concepts/f1-b1-1.webp",
          "/images/sapphire-concepts/f1-b1-2.webp",
          "/images/sapphire-concepts/f1-b1-3.webp",
          "/images/sapphire-concepts/f1-b1-4.webp",
        ],
      },
      {
        id: "b2",
        title: "Bedroom 2",
        images: [
          "/images/sapphire-concepts/f1-b2-1.webp",
          "/images/sapphire-concepts/f1-b2-2.webp",
          "/images/sapphire-concepts/f1-b2-3.webp",
          "/images/sapphire-concepts/f1-b2-4.webp",
        ],
      },
      {
        id: "b3",
        title: "Bedroom 3",
        images: [
          "/images/sapphire-concepts/f1-b3-1.webp",
          "/images/sapphire-concepts/f1-b3-2.webp",
          "/images/sapphire-concepts/f1-b3-3.webp",
          "/images/sapphire-concepts/f1-b3-4.webp",
        ],
      },
    ],
  },
  {
    id: "f2",
    area: "1,154",
    code: "F2, S2, T2",
    series: "Elite Series F2",
    available: true,
    status: "1 Unit Available",
    config: "3BHK Grand Suite",
    toilets: "3",
    facing: "East Facing",
    uds: "516",
    floorPlan: "/images/blue-print/elite-series-f2-by-mala-constructions.webp",
    concept: [
      {
        id: "living",
        title: "Living & Dining",
        images: [
          "/images/sapphire-concepts/f2-living-1.webp",
          "/images/sapphire-concepts/f2-living-2.webp",
          "/images/sapphire-concepts/f2-living-3.webp",
          "/images/sapphire-concepts/f2-living-4.webp",
          "/images/sapphire-concepts/f2-living-5.webp",
        ],
      },
      {
        id: "b1",
        title: "Bedroom 1",
        images: [
          "/images/sapphire-concepts/f2-b1-1.webp",
          "/images/sapphire-concepts/f2-b1-2.webp",
          "/images/sapphire-concepts/f2-b1-3.webp",
        ],
      },
      {
        id: "b2",
        title: "Bedroom 2",
        images: [
          "/images/sapphire-concepts/f2-b2-1.webp",
          "/images/sapphire-concepts/f2-b2-2.webp",
          "/images/sapphire-concepts/f2-b2-3.webp",
          "/images/sapphire-concepts/f2-b2-4.webp",
        ],
      },
      {
        id: "b3",
        title: "Bedroom 3",
        images: [
          "/images/sapphire-concepts/f2-b3-1.webp",
          "/images/sapphire-concepts/f2-b3-2.webp",
          "/images/sapphire-concepts/f2-b3-3.webp",
        ],
      },
    ],
  },
];
