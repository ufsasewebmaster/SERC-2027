export type ExploreCategoryId = "eat" | "stay" | "explore" | "venue";

export type ExplorePlace = {
  name: string;
  tag: string;
  description?: string;
  location: string;
  website: string;
  mapsQuery: string;
  note?: string;
};

export type ExploreCategory = {
  id: ExploreCategoryId;
  label: string;
  color: string;
  pin: { x: number; y: number };
  places: ExplorePlace[];
};

export const exploreCategories: ExploreCategory[] = [
  {
    id: "venue",
    label: "Venue & Parking",
    color: "bg-star",
    pin: { x: 25, y: 39 },
    places: [
      {
        name: "J. Wayne Reitz Union",
        tag: "Conference Venue",
        description:
          "SERC 2027 takes place at the University of Florida’s Reitz Union.",
        location: "655 Reitz Union Drive, Gainesville, FL 32611",
        website: "https://union.ufl.edu/location-and-parking/",
        mapsQuery: "Reitz Union 655 Reitz Union Drive Gainesville FL",
      },
      {
        name: "Bookstore / Welcome Center Garage",
        tag: "Visitor Parking",
        description:
          "Parking restrictions at the Reitz Union garage are lifted on weekends.",
        location: "Museum Road & Reitz Union Drive",
        website: "https://union.ufl.edu/location-and-parking/",
        mapsQuery: "UF Bookstore Welcome Center Parking Garage Gainesville FL",
      },
    ],
  },
  {
    id: "stay",
    label: "Stay",
    color: "bg-sky",
    pin: { x: 73, y: 39 },
    places: [
      {
        name: "Reitz Union Hotel",
        tag: "On Campus",
        description:
          "Guest rooms inside the Reitz Union, in the same building as the conference venue.",
        location: "655 Reitz Union Drive",
        website: "https://union.ufl.edu/hotel-amenities/",
        mapsQuery: "Reitz Union Hotel 655 Reitz Union Drive Gainesville FL",
      },
    ],
  },
  {
    id: "eat",
    label: "Eat & Drink",
    color: "bg-blush",
    pin: { x: 25, y: 80 },
    places: [
      {
        name: "Opus Coffee at Innovation",
        tag: "Between UF & Downtown",
        description:
          "A coffee stop for a morning pick-me-up or a little time with friends.",
        location: "800 SW 2nd Avenue",
        website: "https://opuscoffee.com/locations/",
        mapsQuery: "Opus Coffee Innovation 800 SW 2nd Avenue Gainesville FL",
      },
    ],
  },
  {
    id: "explore",
    label: "Explore",
    color: "bg-sage",
    pin: { x: 74, y: 80 },
    places: [
      {
        name: "Depot Park",
        tag: "Outdoors & Downtown",
        location: "874 SE 4th Street",
        website: "https://www.depotpark.org/directions/",
        mapsQuery: "Depot Park 874 SE 4th Street Gainesville FL",
      },
      {
        name: "Harn Museum of Art",
        tag: "Art & Free Admission",
        description:
          "Explore art exhibitions on UF’s campus during your weekend in Gainesville.",
        location: "UF Cultural Plaza",
        website: "https://harn.ufl.edu/visit/",
        mapsQuery: "Harn Museum of Art Gainesville FL",
      },
    ],
  },
];

export function directionsUrl(query: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}
