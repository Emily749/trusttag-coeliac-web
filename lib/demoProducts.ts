import { getAIVerdict, type AIVerdictResult } from "./mockAI";

export type DemoProduct = {
  id: string;
  name: string;
  retailer: string;
  ingredients: string;
  mayContain?: string;
};

export const DEMO_PRODUCTS: DemoProduct[] = [
  {
    id: "malt-vinegar",
    name: "Classic Malt Vinegar",
    retailer: "Tesco",
    ingredients: "Malt vinegar (from barley), water.",
  },
  {
    id: "porridge-oats",
    name: "Everyday Porridge Oats",
    retailer: "Sainsbury's",
    ingredients: "Oats (100%).",
    mayContain: "May contain wheat, barley, rye.",
  },
  {
    id: "gf-oats",
    name: "Certified Gluten-Free Porridge Oats",
    retailer: "Waitrose",
    ingredients: "Gluten-free certified oats (100%).",
  },
  {
    id: "soy-marinade",
    name: "Teriyaki Marinade",
    retailer: "Ocado",
    ingredients: "Soy sauce, sugar, ginger, garlic, sesame oil, rice wine.",
  },
  {
    id: "gf-bread",
    name: "Seeded Gluten-Free Loaf",
    retailer: "Tesco",
    ingredients:
      "Water, tapioca starch, potato starch, rice flour, sunflower seeds, linseed, psyllium husk, yeast, salt. Certified gluten-free.",
  },
  {
    id: "digestive-biscuits",
    name: "Original Digestive Biscuits",
    retailer: "Sainsbury's",
    ingredients: "Wheat flour, vegetable oil, sugar, wholemeal wheat flour, malt extract, raising agents, salt.",
  },
  {
    id: "rice-crackers",
    name: "Plain Rice Crackers",
    retailer: "Waitrose",
    ingredients: "Rice, sunflower oil, salt.",
    mayContain: "May contain sesame.",
  },
  {
    id: "chicken-stock",
    name: "Chicken Stock Cubes",
    retailer: "Tesco",
    ingredients: "Salt, chicken fat, yeast extract, hydrolysed wheat protein, dried chicken, spices, turmeric.",
  },
];

export function demoVerdict(product: DemoProduct): AIVerdictResult {
  return getAIVerdict(
    { name: product.name, ingredients: product.ingredients, mayContain: product.mayContain },
    { traceSensitivity: "strict", oatsPolicy: "certified-gf-only" },
  );
}
