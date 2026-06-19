import { supabase } from "@/lib/supabase/client";
import { orderInsertSchema, orderItemInsertSchema } from "@/lib/schemas/orders";
import { TABLES } from "@/lib/supabase/tables";
import { z } from "zod";

export async function createOrder(
  orderData: z.infer<typeof orderInsertSchema>,
  items: z.infer<typeof orderItemInsertSchema>[]
): Promise<{ success: boolean; error?: string }> {
  try {
    // Validate input data
    const validatedOrder = orderInsertSchema.parse(orderData);
    const validatedItems = z.array(orderItemInsertSchema).parse(items);

    // Calculate total from items (fetch current product prices)
    const productIds = validatedItems.map(item => item.product_id);
    const { data: products, error: productsError } = await supabase
      .from(TABLES.products)
      .select("id, price, stock")
      .in("id", productIds);

    if (productsError) {
      return { success: false, error: "Échec de la récupération des produits" };
    }

    if (!products || products.length !== validatedItems.length) {
      return { success: false, error: "Produits introuvables" };
    }

    // Calculate total and validate stock
    let total = 0;
    const stockUpdates = [];

    for (const item of validatedItems) {
      const product = products.find(p => p.id === item.product_id);
      if (!product) {
        return { success: false, error: "Produit introuvable" };
      }

      total += product.price * item.quantity;

      // Prepare stock update
      stockUpdates.push({
        id: product.id,
        stock: product.stock - item.quantity
      });

      // Validate stock
      if (product.stock < item.quantity) {
        return { success: false, error: "Stock insuffisant pour un ou plusieurs produits" };
      }
    }

    // Insert order
    const { data: order, error: orderError } = await supabase
      .from(TABLES.orders)
      .insert({
        ...validatedOrder,
        total,
        status: "pending"
      })
      .select()
      .single();

    if (orderError) {
      return { success: false, error: "Échec de la création de la commande" };
    }

    // Insert order items with current prices
    const orderItemsData = validatedItems.map(item => {
      const product = products.find(p => p.id === item.product_id);
      return {
        order_id: order.id,
        product_id: item.product_id,
        quantity: item.quantity,
        price: product?.price || 0
      };
    });

    const { error: itemsError } = await supabase
      .from(TABLES.order_items)
      .insert(orderItemsData);

    if (itemsError) {
      return { success: false, error: "Échec de l'ajout des articles à la commande" };
    }

    // Update product stock
    const { error: stockError } = await supabase
      .from(TABLES.products)
      .upsert(stockUpdates);

    if (stockError) {
      return { success: false, error: "Échec de la mise à jour du stock" };
    }

    return { success: true };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: "Données de commande invalides" };
    }
    return { success: false, error: "Une erreur est survenue lors de la création de la commande" };
  }
}
