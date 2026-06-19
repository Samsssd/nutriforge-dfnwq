import { z } from "zod";
import { type Product } from "@/lib/supabase/tables";

export const productInsertSchema = z.object({
  name: z.string().min(1, "Le nom est requis"),
  slug: z.string().min(1, "Le slug est requis"),
  description: z.string().min(1, "La description est requise"),
  price: z.coerce.number().positive("Le prix doit être positif"),
  stock: z.coerce.number().int().nonnegative("Le stock doit être un nombre entier positif ou nul"),
  image_url: z.string().url("L'URL de l'image doit être valide"),
  benefits: z.array(z.string()).min(1, "Les bénéfices sont requis"),
  ingredients: z.array(z.string()).min(1, "Les ingrédients sont requis"),
  is_featured: z.boolean().default(false),
});

export const productUpdateSchema: z.ZodType<Partial<Omit<Product, 'id' | 'created_at'>>> = productInsertSchema.partial();
