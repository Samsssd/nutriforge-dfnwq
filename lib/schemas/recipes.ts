import { z } from "zod";
import { TABLES } from "@/lib/supabase/tables";
import type { Recipe } from "@/lib/supabase/tables";

export const recipeInsertSchema = z.object({
  title: z.string().min(1, "Le titre est requis"),
  slug: z.string().min(1, "Le slug est requis"),
  description: z.string().min(1, "La description est requise"),
  prep_time: z.coerce.number().int().positive("Le temps de préparation doit être un nombre positif"),
  cook_time: z.coerce.number().int().positive("Le temps de cuisson doit être un nombre positif"),
  servings: z.coerce.number().int().positive("Le nombre de portions doit être un nombre positif"),
  difficulty: z.string().min(1, "Le niveau de difficulté est requis"),
  image_url: z.string().url("L'URL de l'image doit être valide"),
  ingredients: z.array(z.string()).min(1, "Les ingrédients sont requis"),
  steps: z.array(z.string()).min(1, "Les étapes sont requises"),
  product_ids: z.array(z.string().min(1, "L'ID du produit est requis")),
});

export const recipeUpdateSchema: z.ZodType<Partial<Omit<Recipe, 'id' | 'created_at'>>> = recipeInsertSchema.partial();
