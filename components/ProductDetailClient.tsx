"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  Leaf,
  Minus,
  Plus,
  ShoppingCart,
} from "lucide-react";

import { useProductsStore } from "@/lib/stores/products";
import { useCartStore } from "@/lib/stores/cart";
import { Product } from "@/lib/supabase/tables";
import ProductCard from "@/components/ProductCard";

export default function ProductDetailClient({ slug }: { slug: string }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const fetchProductBySlug = useProductsStore((state) => state.fetchProductBySlug);
  const items = useProductsStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    let mounted = true;

    async function loadProduct() {
      try {
        setIsLoading(true);
        setFetchError(null);
        const data = await fetchProductBySlug(slug);
        if (mounted) {
          setProduct(data);
        }
      } catch (err) {
        if (mounted) {
          setFetchError(
            err instanceof Error
              ? err.message
              : "Impossible de charger le produit."
          );
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      mounted = false;
    };
  }, [slug, fetchProductBySlug]);

  const cachedProduct = items.find((item) => item.slug === slug);
  const displayProduct = product ?? cachedProduct ?? null;

  const increment = () => {
    if (displayProduct && quantity < displayProduct.stock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const decrement = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    if (!displayProduct || displayProduct.stock <= 0) return;

    addItem(displayProduct, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-background">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: [0.4, 0, 0.2, 1] as const,
          }}
          className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full"
        />
      </div>
    );
  }

  if (fetchError) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 bg-background text-center">
        <AlertCircle className="w-16 h-16 text-accent mb-4" />
        <h2 className="font-display text-2xl font-semibold text-foreground mb-2">
          Oups, une erreur est survenue
        </h2>
        <p className="text-muted-foreground max-w-md">{fetchError}</p>
      </div>
    );
  }

  if (!displayProduct) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 bg-background text-center">
        <Leaf className="w-16 h-16 text-muted-foreground mb-4" />
        <h2 className="font-display text-2xl font-semibold text-foreground mb-2">
          Produit introuvable
        </h2>
        <p className="text-muted-foreground max-w-md">
          Ce complément n&apos;existe pas ou a été retiré de notre catalogue.
        </p>
      </div>
    );
  }

  const relatedProducts = items
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  return (
    <div className="bg-background">
      <section className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] as const }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start"
        >
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-card border border-border">
            {displayProduct.image_url ? (
              <Image
                src={displayProduct.image_url}
                alt={displayProduct.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-secondary">
                <Leaf className="w-24 h-24 text-muted-foreground/50" />
              </div>
            )}
          </div>

          <div className="flex flex-col">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 text-sm font-medium text-accent mb-4"
            >
              <Leaf className="w-4 h-4" />
              Complément artisanal
            </motion.span>

            <h1 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-6">
              {displayProduct.name}
            </h1>

            <p className="text-3xl font-display font-semibold text-primary mb-8">
              {displayProduct.price.toFixed(2)} €
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              {displayProduct.description}
            </p>

            <div className="flex items-center gap-2 mb-8">
              {displayProduct.stock > 0 ? (
                <>
                  <Check className="w-5 h-5 text-primary" />
                  <span className="text-foreground font-medium">
                    En stock ({displayProduct.stock} unités disponibles)
                  </span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-5 h-5 text-accent" />
                  <span className="text-muted-foreground">Rupture de stock</span>
                </>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <div className="inline-flex items-center border border-border rounded-2xl bg-card overflow-hidden">
                <button
                  type="button"
                  onClick={decrement}
                  disabled={quantity <= 1}
                  className="p-4 hover:bg-secondary disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  aria-label="Diminuer la quantité"
                >
                  <Minus className="w-5 h-5 text-foreground" />
                </button>
                <span className="w-16 text-center font-semibold text-foreground">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={increment}
                  disabled={displayProduct.stock <= quantity}
                  className="p-4 hover:bg-secondary disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  aria-label="Augmenter la quantité"
                >
                  <Plus className="w-5 h-5 text-foreground" />
                </button>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                disabled={displayProduct.stock <= 0}
                className="flex-1 inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5" />
                    Ajouté !
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    Ajouter au panier
                  </>
                )}
              </motion.button>
            </div>

            {displayProduct.benefits && displayProduct.benefits.length > 0 && (
              <div className="mb-10">
                <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                  Bienfaits
                </h3>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {displayProduct.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-accent shrink-0" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {displayProduct.ingredients &&
              displayProduct.ingredients.length > 0 && (
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                    Ingrédients
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {displayProduct.ingredients.map((ingredient, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
                      >
                        {ingredient}
                      </span>
                    ))}
                  </div>
                </div>
              )}
          </div>
        </motion.div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
            <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-10">
              Vous aimerez aussi
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.map((related, index) => (
                <motion.div
                  key={related.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: [0.4, 0, 0.2, 1] as const,
                  }}
                >
                  <ProductCard product={related} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
