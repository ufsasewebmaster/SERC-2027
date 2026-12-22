export type ExploreCategoryId = "eat" | "stay" | "explore" | "parking";

export type ExplorePlace = {
  name: string;
  tag?: string;
  description?: string;
  location: string;
  website?: string;
  mapsUrl: string;
  badge?: string;
  booking?: { label: string; href: string };
};

export type ExploreCategory = {
  id: ExploreCategoryId;
  label: string;
  color: string;
  pin: { x: number; y: number };
  parkingNote?: {
    summary: string;
    reminder: string;
  };
  places: ExplorePlace[];
};

export const exploreCategories: ExploreCategory[] = [
  {
    id: "parking",
    label: "Parking",
    color: "bg-star",
    pin: { x: 25, y: 44 },
    parkingNote: {
      summary: "No permit needed on weekends.",
      reminder: "Check signs and avoid reserved spaces.",
    },
    places: [
      {
        name: "Reitz Union Parking Garage",
        badge: "Closest",
        description: "Next to the Reitz Union.",
        location: "737 Reitz Union Drive",
        mapsUrl: "https://maps.app.goo.gl/Xxx7xh1aqAWhtpUS6",
      },
      {
        name: "Malachowsky Hall Lot",
        badge: "Close",
        description: "Directly across from the Reitz Union.",
        location: "Center Drive & Museum Road",
        mapsUrl: "https://maps.app.goo.gl/r1icYZY5TU6CTLC7A",
      },
      {
        name: "McCarty Lot",
        description: "Walk along McCarty Drive to reach the Reitz Union.",
        location: "McCarty Drive, near IFAS",
        mapsUrl: "https://maps.app.goo.gl/KSDdcku4zie4Nbvz7",
      },
      {
        name: "Garage 5",
        location: "966 Gale Lemerand Drive",
        mapsUrl: "https://maps.app.goo.gl/SPXwRXbSpx5DCJeH8",
      },
      {
        name: "Garage 14",
        location: "1104 Gale Lemerand Drive",
        mapsUrl: "https://maps.app.goo.gl/A9nLUMGTjcUKkT4cA",
      },
      {
        name: "Garage 4",
        description:
          "Next to Honors Village, in front of the police department building.",
        location: "759 Newell Drive",
        mapsUrl: "https://maps.app.goo.gl/m8oYA3hjE18twnMm6",
      },
    ],
  },
  {
    id: "stay",
    label: "Stay",
    color: "bg-sky",
    pin: { x: 73, y: 44 },
    places: [
      {
        name: "Hilton University of Florida Conference Center",
        tag: "Group Booking",
        description:
          "Use the group booking link below to reserve Hilton rooms.",
        location: "1714 SW 34th Street",
        website:
          "https://www.hilton.com/en/hotels/gvncchf-hilton-university-of-florida-conference-center-gainesville/",
        mapsUrl: "https://maps.app.goo.gl/BujJGT6JHZcFe5mQ7",
        booking: {
          label: "Book Group Rooms",
          href: "https://group.hilton.com/363ogt",
        },
      },
      {
        name: "Reitz Union Hotel",
        badge: "Closest",
        tag: "On Campus",
        description:
          "Stay inside the Reitz Union, where the conference takes place.",
        location: "655 Reitz Union Drive",
        website: "https://union.ufl.edu/hotel-amenities/",
        mapsUrl: "https://maps.app.goo.gl/n3bfPTCEBtWpi2KF8",
      },
      {
        name: "Holiday Inn Gainesville – University Center",
        tag: "Near Campus",
        description:
          "Across from UF. Ask about UF student discounts when booking.",
        location: "1250 W University Avenue",
        website:
          "https://www.ihg.com/holidayinn/hotels/us/en/gainesville/gnvuc/hoteldetail",
        mapsUrl: "https://maps.app.goo.gl/WSXkJaL9Pc3kavhh7",
      },
    ],
  },
  {
    id: "eat",
    label: "Eat & Drink",
    color: "bg-blush",
    pin: { x: 25, y: 85 },
    places: [
      {
        name: "Opus Coffee at Innovation",
        tag: "Between UF & Downtown",
        description: "A coffee stop between campus and downtown.",
        location: "800 SW 2nd Avenue",
        website: "https://opuscoffee.com/locations/",
        mapsUrl: "https://maps.app.goo.gl/FPXMEgVtXgF1ZZcBA",
      },
      {
        name: "Piesanos – University Avenue",
        tag: "Pizza & Italian",
        description:
          "Stone-fired pizza and Italian food next to campus, inside the Holiday Inn.",
        location: "1250 W University Avenue",
        website: "https://piesanos.com/locations/gainesville-university-ave/",
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Piesanos+1250+W+University+Avenue+Gainesville+FL",
      },
      {
        name: "Tea Moment",
        tag: "Boba & Tea",
        description: "Milk tea, fruit tea, and snacks near campus.",
        location: "16 NW 18th Street",
        website: "https://www.teamomentus.com/",
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Tea+Moment+16+NW+18th+Street+Gainesville+FL",
      },
    ],
  },
  {
    id: "explore",
    label: "Explore",
    color: "bg-sage",
    pin: { x: 74, y: 85 },
    places: [
      {
        name: "Harn Museum of Art",
        tag: "Art & Free Admission",
        description: "Explore art exhibitions on UF’s campus.",
        location: "3259 Hull Road",
        website: "https://harn.ufl.edu/visit/",
        mapsUrl: "https://maps.app.goo.gl/TPxM1wBxm8ffG5Dr9",
      },
      {
        name: "Cade Museum for Creativity & Invention",
        tag: "Creativity & Invention",
        description: "Blind boxes are sold in the lobby!",
        location: "811 South Main Street",
        website: "https://cademuseum.org/",
        mapsUrl: "https://maps.app.goo.gl/wR4S78o8YUofVX1q6",
      },
      {
        name: "Depot Park",
        tag: "Outdoors & Downtown",
        location: "874 SE 4th Street",
        website: "https://www.depotpark.org/directions/",
        mapsUrl: "https://maps.app.goo.gl/MB5dX61g4RY6uWQAA",
      },
    ],
  },
];
