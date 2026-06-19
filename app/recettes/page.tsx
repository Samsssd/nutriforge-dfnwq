"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, ChefHat, SlidersHorizontal, SearchX, AlertCircle } from "lucide-react";
import { useRecipesStore } from "@/lib/stores/recipes";
import { useCartStore } from "@/lib/stores/cart";
import RecipeCard from "@/components/RecipeCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type TimeFilter = "all" | "quick" | "medium" | "long";
type DifficultyFilter = "all" | "Facile" | "Moyen" | "Difficile";

export default function RecipesPage() {
  const { items, loading, error, fetchRecipes } = useRecipesStore();
  const cartItems = useCartStore((state) => state.items);

  const [time, setTime] = useState<TimeFilter>("all");
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("all");

  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes]);

  const filteredRecipes = useMemo(() => {
    return items.filter((recipe) => {
      const totalTime = recipe.prep_time + recipe.cook_time;

      let matchesTime = true;
      if (time === "quick") matchesTime = totalTime <= 15;
      else if (time === "medium") matchesTime = totalTime > 15 && totalTime <= 30;
      else if (time === "long") matchesTime = totalTime > 30;

      let matchesDifficulty = true;
      if (difficulty !== "all") matchesDifficulty = recipe.difficulty === difficulty;

      return matchesTime && matchesDifficulty;
    });
  }, [items, time, difficulty]);

  const cartItemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <>
      <Header cartItemCount={cartItemCount} />

      <main className="min-h-screen bg-background">
        <section className="relative overflow-hidden border-b border-border bg-secondary/40">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as const }}
            >
              <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
                <ChefHat className="h-4 w-4" />
                Bien manger, simplement
              </span>
              <h1 className="font-display text-4xl font-medium tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Nos recettes healthy
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
                Découvrez des recettes équilibrées, savoureuses et conçues pour sublimer nos compléments artisanaux.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.4, 0, 0.2, 1] as const }}
            className="mb-10 flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-2 text-foreground">
              <SlidersHorizontal className="h-5 w-5 text-accent" />
              <span className="font-medium">Filtrer les recettes</span>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value as TimeFilter)}
                  className="rounded-full border border-border bg-background px-4 py-2 text-sm text-foreground outline-none ring-accent transition focus:ring-2"
                >
                  <option value="all">Tous les temps</option>
                  <option value="quick">Rapide ≤ 15 min</option>
                  <option value="medium">Moyen 16-30 min</option>
                  <option value="long">Long &gt; 30 min</option>
                </select>
              </div>

              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as DifficultyFilter)}
                className="rounded-full border border-border bg-background px-4 py-2 text-sm text-foreground outline-none ring-accent transition focus:ring-2"
              >
                <option value="all">Toutes difficultés</option>
                <option value="Facile">Facile</option>
                <option value="Moyen">Moyen</option>
                <option value="Difficile">Difficile</option>
              </select>
            </div>
          </motion.div>

          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-10 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-red-800"
            >
              <AlertCircle className="h-5 w-5 shrink-0" />
              <div>
                <p className="font-medium">Impossible de charger les recettes</p>
                <p className="text-sm opacity-90">{error}</p>
              </div>
            </motion.div>
          )}

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="animate-pulse rounded-2xl border border-border bg-card p-3"
                >
                  <div className="aspect-[4/3] rounded-xl bg-muted" />
                  <div className="mt-4 h-5 w-2/3 rounded bg-muted" />
                  <div className="mt-2 h-4 w-1/2 rounded bg-muted" />
                  <div className="mt-4 flex gap-2">
                    <div className="h-8 w-20 rounded-full bg-muted" />
                    <div className="h-8 w-20 rounded-full bg-muted" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredRecipes.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] as const }}
              className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card py-24 text-center"
            >
              <SearchX className="h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 font-display text-xl font-medium text-foreground">
                Aucune recette trouvée
              </h3>
              <p className="mt-2 max-w-md text-muted-foreground">
                Essayez d&apos;élargir vos filtres pour découvrir toutes nos recettes healthy.
              </p>
              <button
                onClick={() => {
                  setTime("all");
                  setDifficulty("all");
                }}
                className="mt-6 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
              >
                Réinitialiser les filtres
              </button>
            </motion.div>
          ) : (
            <>
              <p className="mb-5 text-sm text-muted-foreground">
                {filteredRecipes.length} recette{filteredRecipes.length > 1 ? "s" : ""}
              </p>

              <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {filteredRecipes.map((recipe, index) => (
                    <motion.div
                      key={recipe.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.05,
                        ease: [0.4, 0, 0.2, 1] as const,
                      }}
                    >
                      <RecipeCard recipe={recipe} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}
