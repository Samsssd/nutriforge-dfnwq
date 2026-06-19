import { create } from "zustand";
import { supabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";
import type { Recipe } from "@/lib/supabase/tables";

type RecipesState = {
  items: Recipe[];
  loading: boolean;
  error: string | null;
  fetchRecipes: () => Promise<void>;
  fetchRecipeBySlug: (slug: string) => Promise<Recipe | null>;
};

export const useRecipesStore = create<RecipesState>((set) => ({
  items: [],
  loading: false,
  error: null,

  fetchRecipes: async () => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from(TABLES.recipes)
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      set({ items: data || [], loading: false });
    } catch (err) {
      set({ error: "Échec du chargement des recettes", loading: false });
    }
  },

  fetchRecipeBySlug: async (slug: string) => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from(TABLES.recipes)
        .select("*")
        .eq("slug", slug)
        .single();

      if (error) throw error;
      set({ loading: false });
      return data;
    } catch (err) {
      set({ error: "Recette introuvable", loading: false });
      return null;
    }
  },
}));
