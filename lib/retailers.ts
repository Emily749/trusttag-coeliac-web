export type RetailerId = "tesco" | "sainsburys" | "waitrose" | "ocado";

export type Retailer = {
  id: RetailerId;
  name: string;
  tagline: string;
  initials: string;
  domain: string;
};

export const RETAILERS: Retailer[] = [
  {
    id: "tesco",
    name: "Tesco",
    tagline: "Full grocery range, including the free-from aisle.",
    initials: "TS",
    domain: "tesco.com",
  },
  {
    id: "sainsburys",
    name: "Sainsbury's",
    tagline: "Groceries with detailed “free from” labelling.",
    initials: "SB",
    domain: "sainsburys.co.uk",
  },
  {
    id: "waitrose",
    name: "Waitrose",
    tagline: "Premium groceries and own-brand gluten-free ranges.",
    initials: "WT",
    domain: "waitrose.com",
  },
  {
    id: "ocado",
    name: "Ocado",
    tagline: "Wide online-only range with detailed ingredient text.",
    initials: "OC",
    domain: "ocado.com",
  },
];

export function getRetailer(id: string): Retailer | undefined {
  return RETAILERS.find((r) => r.id === id);
}
