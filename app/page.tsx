"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChefHat, Leaf, Sparkles } from "lucide-react";

import { useProductsStore } from "@/lib/stores/products";
import { useRecipesStore } from "@/lib/stores/recipes";
import { useCartStore } from "@/lib/stores/cart";

import ProductCard from "@/components/ProductCard";
import RecipeCard from "@/components/RecipeCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

export default function HomePage() {
  const {
    items: products,
    loading: productsLoading,
    error: productsError,
    fetchProducts,
  } = useProductsStore();

  const {
    items: recipes,
    loading: recipesLoading,
    error: recipesError,
    fetchRecipes,
  } = useRecipesStore();

  const { items: cartItems } = useCartStore();

  const cartItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    fetchProducts();
    fetchRecipes();
  }, [fetchProducts, fetchRecipes]);

  const featuredProducts = products.filter((p) => p.is_featured).slice(0, 4);
  const popularRecipes = recipes.slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Header cartItemCount={cartItemCount} />

      <main>
        <section className="relative overflow-hidden bg-secondary/30">
          <div className="container mx-auto px-4 py-24 md:py-32 lg:py-40">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.7,
                  ease: [0.4, 0, 0.2, 1] as const,
                }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                  <Sparkles className="w-4 h-4" />
                  Compléments artisanaux 100% naturels
                </span>
                <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6">
                  Forgez votre <span className="text-primary">bien-être</span> au quotidien
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl">
                  Découvrez nos compléments alimentaires artisanaux et nos recettes healthy pour un mode de vie sain et équilibré.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/produits"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-[var(--radius)] font-medium hover:bg-primary/90 transition-colors"
                  >
                    Découvrir nos produits
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/recettes"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-card text-foreground border border-border rounded-[var(--radius)] font-medium hover:bg-secondary transition-colors"
                  >
                    Explorer les recettes
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.7,
                  delay: 0.2,
                  ease: [0.4, 0, 0.2, 1] as const,
                }}
                className="relative aspect-square rounded-3xl overflow-hidden bg-card border border-border"
              >
                {products[0]?.image_url ? (
                  <img
                    src={products[0].image_url}
                    alt={products[0].name}
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <div className="flex items-center justify-center w-full h-full bg-secondary/50">
                    <Leaf className="w-24 h-24 text-primary/30" />
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                ease: [0.4, 0, 0.2, 1] as const,
              }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
            >
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
                  Produits phares
                </h2>
                <p className="text-muted-foreground max-w-xl">
                  Nos compléments les plus appréciés, sélectionnés pour leur qualité et leur efficacité.
                </p>
              </div>
              <Link
                href="/produits"
                className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
              >
                Voir tous les produits
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {productsLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-[3/4] rounded-2xl bg-secondary/50 animate-pulse"
                  />
                ))}
              </div>
            ) : productsError ? (
              <div className="rounded-2xl bg-card border border-border p-8 text-center">
                <p className="text-foreground mb-4">{productsError}</p>
                <button
                  onClick={fetchProducts}
                  className="px-6 py-2 bg-primary text-primary-foreground rounded-[var(--radius)] font-medium hover:bg-primary/90 transition-colors"
                >
                  Réessayer
                </button>
              </div>
            ) : featuredProducts.length === 0 ? (
              <div className="rounded-2xl bg-card border border-border p-12 text-center">
                <p className="text-muted-foreground">
                  Aucun produit phare pour le moment.
                </p>
              </div>
            ) : (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {featuredProducts.map((product) => (
                  <motion.div key={product.id} variants={itemVariants}>
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </section>

        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                ease: [0.4, 0, 0.2, 1] as const,
              }}
              className="flex flex-col lg:flex-row items-center justify-between gap-8 rounded-3xl bg-primary-foreground/10 p-8 md:p-12"
            >
              <div className="max-w-2xl">
                <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent text-sm font-medium mb-4">
                  Offre limitée
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                  -20% sur votre première commande
                </h2>
                <p className="text-primary-foreground/80 text-lg">
                  Profitez d'une remise de bienvenue sur tous nos compléments alimentaires artisanaux. Offre valable pour les nouveaux clients.
                </p>
              </div>
              <Link
                href="/produits"
                className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-foreground rounded-[var(--radius)] font-semibold hover:bg-accent/90 transition-colors whitespace-nowrap"
              >
                J'en profite
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-secondary/20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                ease: [0.4, 0, 0.2, 1] as const,
              }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
            >
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
                  Recettes populaires
                </h2>
                <p className="text-muted-foreground max-w-xl">
                  Des recettes healthy et gourmandes pour accompagner vos compléments au quotidien.
                </p>
              </div>
              <Link
                href="/recettes"
                className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
              >
                Voir toutes les recettes
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {recipesLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-[4/3] rounded-2xl bg-secondary/50 animate-pulse"
                  />
                ))}
              </div>
            ) : recipesError ? (
              <div className="rounded-2xl bg-card border border-border p-8 text-center">
                <p className="text-foreground mb-4">{recipesError}</p>
                <button
                  onClick={fetchRecipes}
                  className="px-6 py-2 bg-primary text-primary-foreground rounded-[var(--radius)] font-medium hover:bg-primary/90 transition-colors"
                >
                  Réessayer
                </button>
              </div>
            ) : popularRecipes.length === 0 ? (
              <div className="rounded-2xl bg-card border border-border p-12 text-center">
                <p className="text-muted-foreground">
                  Aucune recette disponible pour le moment.
                </p>
              </div>
            ) : (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {popularRecipes.map((recipe) => (
                  <motion.div key={recipe.id} variants={itemVariants}>
                    <RecipeCard recipe={recipe} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </section>

        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                ease: [0.4, 0, 0.2, 1] as const,
              }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Pourquoi choisir NutriForge ?
              </h2>
              <p className="text-muted-foreground text-lg">
                Des produits pensés pour votre santé, avec des ingrédients transparents et une fabrication artisanale.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Leaf,
                  title: "100% naturel",
                  desc: "Des ingrédients d'origine naturelle, sans additifs inutiles.",
                },
                {
                  icon: Sparkles,
                  title: "Artisanal",
                  desc: "Fabriqués en petites séries pour garantir fraîcheur et qualité.",
                },
                {
                  icon: ChefHat,
                  title: "Recettes healthy",
                  desc: "Des idées recettes pour intégrer nos compléments à votre alimentation.",
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.1,
                    ease: [0.4, 0, 0.2, 1] as const,
                  }}
                  className="p-8 rounded-2xl bg-card border border-border text-center"
                >
                  <div className="w-14 h-14 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
