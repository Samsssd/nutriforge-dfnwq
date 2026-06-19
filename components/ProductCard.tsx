"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag, Check, AlertCircle, Package } from "lucide-react";
import { Product } from "@/lib/supabase/tables";
import { useCartStore } from "@/lib/stores/cart";

export default function ProductCard(props: { product: Product }) {
  const { product } = props;
  const [imageLoading, setImageLoading] = useState(true);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  if (!product) {
    return (
      <div className="bg-card rounded-[var(--radius)] border border-border p-8 flex flex-col items-center justify-center gap-4 min-h-[360px] text-center">
        <Package className="w-12 h-12 text-muted-foreground/60" />
        <p className="text-sm font-medium text-muted-foreground">Produit indisponible</p>
      </div>
    );
  }

  if (!product.name || product.price == null) {
    return (
      <div className="bg-card rounded-[var(--radius)] border border-border p-8 flex flex-col items-center justify-center gap-4 min-h-[360px] text-center">
        <AlertCircle className="w-12 h-12 text-muted-foreground/60" />
        <p className="text-sm font-medium text-muted-foreground">Informations produit incomplètes</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (added) return;
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] as const }}
      className="group bg-card rounded-[var(--radius)] border border-border overflow-hidden flex flex-col h-full shadow-sm hover:shadow-lg hover:shadow-foreground/5"
    >
      <Link href={`/produits/${product.slug}`} className="relative aspect-[4/3] overflow-hidden bg-secondary">
        {imageLoading && product.image_url && (
          <div className="absolute inset-0 animate-pulse bg-secondary" />
        )}
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            onLoad={() => setImageLoading(false)}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <Package className="w-12 h-12 text-muted-foreground/40" />
          </div>
        )}
        {product.is_featured && (
          <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
            Populaire
          </span>
        )}
      </Link>
      <div className="p-5 flex flex-col flex-1">
        <Link href={`/produits/${product.slug}`} className="block mb-3">
          <h3 className="font-display text-lg font-semibold text-foreground mb-1 group-hover:text-accent transition-colors duration-300">
            {product.name}
          </h3>
          {product.description ? (
            <p className="text-sm text-muted-foreground line-clamp-2">
              {product.description}
            </p>
          ) : null}
        </Link>
        <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-border/50">
          <span className="font-display text-xl font-bold text-foreground">
            {product.price.toFixed(2)} €
          </span>
          <button
            onClick={handleAddToCart}
            disabled={added || (product.stock ?? 0) < 1}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-foreground disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                Ajouté
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                Ajouter
              </>
            )}
          </button>
        </div>
        {(product.stock ?? 0) < 1 ? (
          <p className="mt-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Rupture de stock
          </p>
        ) : null}
      </div>
    </motion.article>
  );
}
