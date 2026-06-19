import { create } from "zustand";
import { supabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";
import type { Product } from "@/lib/supabase/tables";

type ProductsState = {
  items: Product[];
  loading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  fetchProductBySlug: (slug: string) => Promise<Product | null>;
};

export const useProductsStore = create<ProductsState>((set) => ({
  items: [],
  loading: false,
  error: null,

  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from(TABLES.products)
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      set({ items: data || [], loading: false });
    } catch (err) {
      set({ error: "Échec du chargement des produits", loading: false });
    }
  },

  fetchProductBySlug: async (slug: string) => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from(TABLES.products)
        .select("*")
        .eq("slug", slug)
        .single();

      if (error) throw error;
      set({ loading: false });
      return data;
    } catch (err) {
      set({ error: "Produit introuvable", loading: false });
      return null;
    }
  },
}));
