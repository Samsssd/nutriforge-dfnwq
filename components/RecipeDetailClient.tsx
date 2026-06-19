"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Clock,
  Flame,
  Users,
  Gauge,
  Leaf,
  Utensils,
  ChefHat,
  AlertCircle,
} from "lucide-react";
import { useRecipesStore } from "@/lib/stores/recipes";
import { useProductsStore } from "@/lib/stores/products";
import { type Recipe, type Product } from "@/lib/supabase/tables";
import RecipeCard from "@/components/RecipeCard";
import ProductCard from "@/components/ProductCard";

function asStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter((v): v is string => typeof v === "string");
  }
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) {
        return parsed.filter((v): v is string => typeof v === "string");
      }
    } catch {
      return value ? [value] : [];
    }
  }
  return [];
}

function formatMeta(value: unknown, suffix = ""): string {
  if (value === null || value === undefined || value === "") return "—";
  return `${value}${suffix}`;
}

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as const },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

function MetaCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-accent">
        {icon}
      </div>
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        <p className="text-lg font-semibold text-foreground">{value}</p>
      </div>
    </div>
  );
}

export default function RecipeDetailClient(props: { slug: string }) {
  const { slug } = props;
  const {
    items: recipes,
    loading: recipesLoading,
    error: recipesError,
    fetchRecipes,
    fetchRecipeBySlug,
  } = useRecipesStore();
  const { items: products, fetchProducts } = useProductsStore();

  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let mounted = true;
    setIsLoading(true);
    setNotFound(false);

    async function loadRecipe() {
      const bySlug = await fetchRecipeBySlug(slug);
      if (!mounted) return;

      if (bySlug) {
        setRecipe(bySlug);
        setIsLoading(false);
        return;
      }

      await fetchRecipes();
      if (!mounted) return;

      const retry = await fetchRecipeBySlug(slug);
      if (retry) {
        setRecipe(retry);
      } else {
        setNotFound(true);
      }
      setIsLoading(false);
    }

    loadRecipe();
    return () => {
      mounted = false;
    };
  }, [slug, fetchRecipeBySlug, fetchRecipes]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const ingredients = asStringArray(recipe?.ingredients);
  const steps = asStringArray(recipe?.steps);
  const productIds = asStringArray(recipe?.product_ids);

  const associatedProducts = products.filter((product: Product) =>
    productIds.includes(product.id)
  );

  const relatedRecipes = recipes.filter(
    (r: Recipe) =>
      r.id !== recipe?.id &&
      asStringArray(r.product_ids).some((id) => productIds.includes(id))
  );

  if (isLoading || recipesLoading) {
    return (
      <section className="min-h-screen bg-background px-6 py-12 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 h-4 w-36 animate-pulse rounded-full bg-muted" />
          <div className="mb-8 aspect-[16/9] w-full animate-pulse rounded-3xl bg-muted md:aspect-[21/9]" />
          <div className="mb-6 h-12 w-2/3 animate-pulse rounded-xl bg-muted" />
          <div className="mb-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-28 animate-pulse rounded-2xl bg-muted"
              />
            ))}
          </div>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr]">
            <div className="h-96 animate-pulse rounded-3xl bg-muted" />
            <div className="h-96 animate-pulse rounded-3xl bg-muted" />
          </div>
        </div>
      </section>
    );
  }

  if (recipesError) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-background px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }}
          className="max-w-md rounded-3xl border border-border bg-card p-8 text-center"
        >
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-red-600">
            <AlertCircle size={32} />
          </div>
          <h1 className="mb-3 font-display text-2xl font-medium text-foreground">
            Oups, une erreur est survenue
          </h1>
          <p className="mb-8 text-muted-foreground">{recipesError}</p>
          <Link
            href="/recettes"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <ArrowLeft size={16} />
            Retour aux recettes
          </Link>
        </motion.div>
      </section>
    );
  }

  if (notFound || !recipe) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-background px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }}
          className="max-w-md rounded-3xl border border-border bg-card p-8 text-center"
        >
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-accent">
            <ChefHat size={32} />
          </div>
          <h1 className="mb-3 font-display text-2xl font-medium text-foreground">
            Recette introuvable
          </h1>
          <p className="mb-8 text-muted-foreground">
            La recette que vous cherchez n’existe pas ou a été déplacée.
          </p>
          <Link
            href="/recettes"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <ArrowLeft size={16} />
            Retour aux recettes
          </Link>
        </motion.div>
      </section>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <section className="px-6 py-12 md:py-20">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="mb-8">
              <Link
                href="/recettes"
                className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft
                  size={16}
                  className="transition-transform group-hover:-translate-x-1"
                />
                Retour aux recettes
              </Link>
            </motion.div>

            <motion.div variants={fadeInUp} className="mb-10">
              <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-muted md:aspect-[21/9]">
                {recipe.image_url ? (
                  <Image
                    src={recipe.image_url}
                    alt={recipe.title || "Recette NutriForge"}
                    fill
                    priority
                    unoptimized
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
                    <ChefHat size={80} />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="mb-12">
              <h1 className="mb-4 font-display text-4xl font-medium leading-tight text-foreground md:text-6xl">
                {recipe.title}
              </h1>
              {recipe.description && (
                <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
                  {recipe.description}
                </p>
              )}
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="mb-16 grid grid-cols-2 gap-4 md:grid-cols-4"
            >
              <MetaCard
                icon={<Clock size={20} />}
                label="Préparation"
                value={formatMeta(recipe.prep_time, " min")}
              />
              <MetaCard
                icon={<Flame size={20} />}
                label="Cuisson"
                value={formatMeta(recipe.cook_time, " min")}
              />
              <MetaCard
                icon={<Users size={20} />}
                label="Portions"
                value={formatMeta(recipe.servings)}
              />
              <MetaCard
                icon={<Gauge size={20} />}
                label="Difficulté"
                value={formatMeta(recipe.difficulty)}
              />
            </motion.div>

            <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
              <motion.div variants={fadeInUp}>
                <div className="rounded-3xl border border-border bg-card p-6 md:p-8">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-accent">
                      <Utensils size={24} />
                    </div>
                    <h2 className="font-display text-2xl font-medium text-foreground">
                      Ingrédients
                    </h2>
                  </div>

                  {ingredients.length > 0 ? (
                    <ul className="space-y-3">
                      {ingredients.map((ingredient, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-3 text-foreground"
                        >
                          <Leaf
                            size={16}
                            className="mt-1 shrink-0 text-accent"
                          />
                          <span className="leading-relaxed">{ingredient}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted-foreground">
                      Aucun ingrédient renseigné.
                    </p>
                  )}
                </div>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <div className="h-full rounded-3xl border border-border bg-card p-6 md:p-8">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-accent">
                      <ChefHat size={24} />
                    </div>
                    <h2 className="font-display text-2xl font-medium text-foreground">
                      Préparation
                    </h2>
                  </div>

                  {steps.length > 0 ? (
                    <ol className="relative space-y-8">
                      {steps.map((step, index) => (
                        <li key={index} className="relative pl-14">
                          <span className="absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                            {index + 1}
                          </span>
                          <p className="pt-1 leading-relaxed text-foreground">
                            {step}
                          </p>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <p className="text-muted-foreground">
                      Aucune étape renseignée.
                    </p>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {associatedProducts.length > 0 && (
            <motion.section
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="mt-24"
            >
              <motion.h2
                variants={fadeInUp}
                className="mb-8 font-display text-3xl font-medium text-foreground"
              >
                Produits associés
              </motion.h2>
              <motion.div
                variants={staggerContainer}
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {associatedProducts.map((product: Product) => (
                  <motion.div key={product.id} variants={fadeInUp}>
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </motion.div>
            </motion.section>
          )}

          {relatedRecipes.length > 0 && (
            <motion.section
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="mt-24"
            >
              <motion.h2
                variants={fadeInUp}
                className="mb-8 font-display text-3xl font-medium text-foreground"
              >
                Vous aimerez aussi
              </motion.h2>
              <motion.div
                variants={staggerContainer}
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {relatedRecipes.map((relatedRecipe: Recipe) => (
                  <motion.div key={relatedRecipe.id} variants={fadeInUp}>
                    <RecipeCard recipe={relatedRecipe} />
                  </motion.div>
                ))}
              </motion.div>
            </motion.section>
          )}
        </div>
      </section>
    </main>
  );
}
