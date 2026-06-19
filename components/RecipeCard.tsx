"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Clock, ChefHat, Users, AlertCircle, Loader2 } from "lucide-react";
import { Recipe } from "@/lib/supabase/tables";

interface RecipeCardProps {
  recipe: Recipe;
}

function difficultyLabel(difficulty?: string | null): string {
  switch (difficulty?.toLowerCase()) {
    case "easy":
    case "facile":
      return "Facile";
    case "medium":
    case "moyen":
    case "moyenne":
      return "Moyenne";
    case "hard":
    case "difficile":
      return "Difficile";
    default:
      return difficulty || "Non précisée";
  }
}

function difficultyVariant(difficulty?: string | null): string {
  switch (difficulty?.toLowerCase()) {
    case "easy":
    case "facile":
      return "bg-primary/10 text-primary border-primary/20";
    case "medium":
    case "moyen":
    case "moyenne":
      return "bg-accent/10 text-accent border-accent/20";
    case "hard":
    case "difficile":
      return "bg-foreground/10 text-foreground border-foreground/20";
    default:
      return "bg-secondary text-secondary-foreground border-border";
  }
}

export default function RecipeCard(props: RecipeCardProps) {
  const { recipe } = props;
  const hasContent = recipe && recipe.slug && recipe.title;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] as const }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-shadow"
    >
      {hasContent ? (
        <Link href={`/recettes/${recipe.slug}`} className="block">
          <ImageSection recipe={recipe} />
          <div className="flex flex-1 flex-col p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${difficultyVariant(
                  recipe.difficulty
                )}`}
              >
                {difficultyLabel(recipe.difficulty)}
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Users size={14} />
                {recipe.servings ?? "-"} pers.
              </span>
            </div>
            <h3 className="font-display text-xl font-semibold text-foreground line-clamp-2 group-hover:text-accent transition-colors">
              {recipe.title}
            </h3>
            {recipe.description && (
              <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                {recipe.description}
              </p>
            )}
            <div className="mt-auto pt-4 flex items-center gap-4 text-sm text-muted-foreground">
              {recipe.prep_time !== null && recipe.prep_time !== undefined && (
                <span className="flex items-center gap-1.5">
                  <Clock size={16} className="text-accent" />
                  {recipe.prep_time} min
                </span>
              )}
              {recipe.cook_time !== null && recipe.cook_time !== undefined && (
                <span className="flex items-center gap-1.5">
                  <ChefHat size={16} className="text-accent" />
                  {recipe.cook_time} min
                </span>
              )}
            </div>
          </div>
        </Link>
      ) : (
        <EmptyState />
      )}
    </motion.div>
  );
}

function ImageSection({ recipe }: { recipe: Recipe }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const hasImage = recipe.image_url && !error;

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
      {hasImage ? (
        <>
          {!loaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          )}
          <Image
            src={recipe.image_url}
            alt={recipe.title || "Recette"}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setLoaded(true)}
            onError={() => setError(true)}
            unoptimized={recipe.image_url?.startsWith("http")}
          />
        </>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
          <ChefHat size={40} className="opacity-40" />
          <span className="text-sm">Image indisponible</span>
        </div>
      )}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
      <AlertCircle size={32} className="text-muted-foreground opacity-50" />
      <div>
        <p className="font-display font-medium text-foreground">
          Recette indisponible
        </p>
        <p className="text-sm text-muted-foreground">
          Les informations de cette recette sont manquantes.
        </p>
      </div>
    </div>
  );
}
