export type Partner = {
  name: string;
  logo: string;
  href?: string;
  logoFit?: "contain" | "cover";
};

export const partners: Partner[] = [
  {
    name: "NASA",
    logo: "/images/partners/nasa.webp",
    href: "https://www.nasa.gov/",
  },
  {
    name: "Microsoft",
    logo: "/images/partners/microsoft.svg",
    href: "https://www.microsoft.com/",
  },
  {
    name: "JPMorganChase",
    logo: "/images/partners/jpmorganchase.svg",
    href: "https://www.jpmorganchase.com/",
  },
  {
    name: "Mortenson",
    logo: "/images/partners/mortenson.png",
    href: "https://www.mortenson.com/",
  },
  {
    name: "Sandia National Laboratories",
    logo: "/images/partners/sandia.png",
    href: "https://www.sandia.gov/",
  },
  {
    name: "Mayo Clinic",
    logo: "/images/partners/mayo-clinic.png",
    href: "https://www.mayoclinic.org/",
  },
  {
    name: "PepsiCo",
    logo: "/images/partners/pepsico.png",
    href: "https://www.pepsico.com/",
    logoFit: "cover",
  },
  {
    name: "Mitsubishi Motors",
    logo: "/images/partners/mitsubishi-motors.webp",
    href: "https://www.mitsubishicars.com/",
  },
  {
    name: "Publix",
    logo: "/images/partners/publix.png",
    href: "https://www.publix.com/",
  },
  {
    name: "Michelin",
    logo: "/images/partners/michelin.webp",
    href: "https://www.michelin.com/",
  },
  {
    name: "Florida Department of Transportation",
    logo: "/images/partners/fdot.png",
    href: "https://www.fdot.gov/",
  },
  {
    name: "Tucker-Davis Technologies",
    logo: "/images/partners/tucker-davis.png",
    href: "https://www.tdt.com/",
  },
];

export const foodSponsors: Partner[] = [
  {
    name: "PUR Gum",
    logo: "/images/food-sponsors/pur-gum.png",
    href: "https://thepurcompany.com/",
  },
  {
    name: "Nami Matcha",
    logo: "/images/food-sponsors/nami-matcha.png",
    href: "https://namimatcha.com/",
  },
  {
    name: "JiMMYBAR",
    logo: "/images/food-sponsors/jimmybar.png",
    href: "https://jimmybars.com/",
  },
];
