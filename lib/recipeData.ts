import { pizzaRecipes } from "./recipes/pizzas";

export type DietaryTag = "gluten-free-flour" | "long-fermentation";
export type BakeCategory = "pizza" | "pinsa" | "focaccia";

export interface Ingredient {
  name: string;
  amountPerPortion: number;
  unit: string;
}

export interface Recipe {
  id: string;
  slug: string;
  title: string;
  category: BakeCategory;
  defaultPortions: number;
  portionUnitName: string;
  timeMinutes: string;
  shortDescription: string;
  kitchenNote?: string;
  recommendedFlourId?: string;
  tags: readonly DietaryTag[];
  ingredients: Ingredient[];
  steps: string[];
}

export const DIETARY_TAG_LABELS: Record<DietaryTag, string> = {
  "gluten-free-flour": "Na bazie mąki bezglutenowej",
  "long-fermentation": "Długa fermentacja",
};

export const CATEGORY_LABELS: Record<BakeCategory, string> = {
  pizza: "Pizza",
  pinsa: "Pinsa",
  focaccia: "Focaccia",
};

export const RECIPES: Recipe[] = [...pizzaRecipes];
