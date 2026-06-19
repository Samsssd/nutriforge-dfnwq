import { z } from "zod";
import { TABLES } from "@/lib/supabase/tables";
import type { Order, OrderItem } from "@/lib/supabase/tables";

export const orderInsertSchema = z.object({
  customer_email: z.string().email("L'email doit être valide"),
  customer_name: z.string().min(1, "Le nom est requis"),
  shipping_address: z.string().min(1, "L'adresse de livraison est requise"),
}) satisfies z.ZodType<Omit<Order, "id" | "created_at" | "status" | "total">>;

export const orderItemInsertSchema = z.object({
  order_id: z.string().min(1, "L'ID de commande est requis"),
  product_id: z.string().min(1, "L'ID du produit est requis"),
  quantity: z.coerce.number().int().positive("La quantité doit être un nombre positif"),
}) satisfies z.ZodType<Omit<OrderItem, "id" | "created_at" | "price">>;
