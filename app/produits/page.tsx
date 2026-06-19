"use client"

import { useEffect, useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  SlidersHorizontal,
  X,
  AlertCircle,
  Loader2,
  PackageOpen,
  ChevronDown,
} from "lucide-react"

import { useProductsStore } from "@/lib/stores/products"
import { useCartStore } from "@/lib/stores/cart"
import ProductCard from "@/components/ProductCard"
import Header from "@/components/Header"
import Footer from "@/components/Footer"

const EASE = [0.4, 0, 0.2, 1] as const

export default function ProductsPage() {
  const products = useProductsStore((state) => state.items)
  const loading = useProductsStore((state) => state.loading)
  const error = useProductsStore((state) => state.error)
  const fetchProducts = useProductsStore((state) => state.fetchProducts)

  const cartItems = useCartStore((state) => state.items)
  const cartItemCount = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.quantity, 0),
    [cartItems]
  )

  const [priceRange, setPriceRange] = useState<[number, number]>([0, 300])
  const [selectedBenefits, setSelectedBenefits] = useState<string[]>([])
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const maxPrice = useMemo(() => {
    if (products.length === 0) return 300
    return Math.ceil(Math.max(...products.map((p) => p.price)) / 5) * 5
  }, [products])

  useEffect(() => {
    if (products.length > 0) {
      setPriceRange([0, maxPrice])
    }
  }, [products.length, maxPrice])

  const allBenefits = useMemo(() => {
    const benefitsSet = new Set<string>()
    products.forEach((product) => {
      if (Array.isArray(product.benefits)) {
        product.benefits.forEach((benefit) => benefitsSet.add(benefit))
      }
    })
    return Array.from(benefitsSet).sort()
  }, [products])

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const withinPrice =
        product.price >= priceRange[0] && product.price <= priceRange[1]
      const hasBenefits =
        selectedBenefits.length === 0 ||
        (Array.isArray(product.benefits) &&
          selectedBenefits.every((b) => product.benefits.includes(b)))
      return withinPrice && hasBenefits
    })
  }, [products, priceRange, selectedBenefits])

  const toggleBenefit = (benefit: string) => {
    setSelectedBenefits((prev) =>
      prev.includes(benefit)
        ? prev.filter((b) => b !== benefit)
        : [...prev, benefit]
    )
  }

  const resetFilters = () => {
    setPriceRange([0, maxPrice])
    setSelectedBenefits([])
  }

  const hasActiveFilters =
    priceRange[0] > 0 || priceRange[1] < maxPrice || selectedBenefits.length > 0

  const FiltersContent = () => (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-lg font-medium text-foreground">
          Filtres
        </h2>
        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs font-medium text-accent transition-colors hover:text-foreground"
          >
            <X className="h-3 w-3" />
            Réinitialiser
          </button>
        )}
      </div>

      <div className="mb-8">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Prix
        </h3>
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-xs text-muted-foreground">
              Minimum
            </label>
            <input
              type="number"
              min={0}
              max={priceRange[1]}
              value={priceRange[0]}
              onChange={(e) =>
                setPriceRange([
                  Math.min(Number(e.target.value), priceRange[1]),
                  priceRange[1],
                ])
              }
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted-foreground">
              Maximum
            </label>
            <input
              type="number"
              min={priceRange[0]}
              value={priceRange[1]}
              onChange={(e) =>
                setPriceRange([
                  priceRange[0],
                  Math.max(Number(e.target.value), priceRange[0]),
                ])
              }
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
            />
          </div>
        </div>
      </div>

      {allBenefits.length > 0 && (
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Bénéfices
          </h3>
          <div className="space-y-3">
            {allBenefits.map((benefit) => (
              <label key={benefit} className="flex cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={selectedBenefits.includes(benefit)}
                  onChange={() => toggleBenefit(benefit)}
                  className="h-4 w-4 rounded border-border bg-background text-primary accent-primary focus:ring-primary"
                />
                <span className="text-sm text-foreground">{benefit}</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </>
  )

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Header cartItemCount={cartItemCount} />

      <main className="pb-20 pt-24">
        <section className="px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="mb-12 text-center"
            >
              <h1 className="font-display text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
                Nos compléments artisanaux
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Des formulations naturelles, pensées pour accompagner votre
                équilibre au quotidien.
              </p>
            </motion.div>

            <div className="flex flex-col gap-8 lg:flex-row">
              <div className="lg:hidden">
                <button
                  onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                  className="inline-flex w-full items-center justify-between rounded-[var(--radius)] border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  <span className="flex items-center gap-2">
                    <SlidersHorizontal className="h-4 w-4" />
                    Filtres
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${mobileFiltersOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence>
                  {mobileFiltersOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 rounded-[var(--radius)] border border-border bg-card p-5">
                        <FiltersContent />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <motion.aside
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
                className="hidden w-64 shrink-0 lg:block"
              >
                <div className="sticky top-28 rounded-[var(--radius)] border border-border bg-card p-6">
                  <FiltersContent />
                </div>
              </motion.aside>

              <div className="flex-1">
                {!loading && filteredProducts.length > 0 && (
                  <p className="mb-4 text-sm text-muted-foreground">
                    {filteredProducts.length} produit
                    {filteredProducts.length > 1 ? "s" : ""} trouvé
                    {filteredProducts.length > 1 ? "s" : ""}
                  </p>
                )}

                {loading ? (
                  <div className="flex h-96 flex-col items-center justify-center rounded-[var(--radius)] border border-border bg-card">
                    <Loader2 className="h-10 w-10 animate-spin text-accent" />
                    <p className="mt-4 text-muted-foreground">
                      Chargement des produits...
                    </p>
                  </div>
                ) : error ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ ease: EASE }}
                    className="flex h-96 flex-col items-center justify-center rounded-[var(--radius)] border border-border bg-card px-6 text-center"
                  >
                    <div className="rounded-full bg-secondary p-4">
                      <AlertCircle className="h-8 w-8 text-accent" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-medium text-foreground">
                      Erreur de chargement
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-muted-foreground">
                      {error}
                    </p>
                    <button
                      onClick={() => fetchProducts()}
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-105 active:scale-95"
                    >
                      Réessayer
                    </button>
                  </motion.div>
                ) : filteredProducts.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ ease: EASE }}
                    className="flex h-96 flex-col items-center justify-center rounded-[var(--radius)] border border-border bg-card px-6 text-center"
                  >
                    <div className="rounded-full bg-secondary p-4">
                      <PackageOpen className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-medium text-foreground">
                      Aucun produit trouvé
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-muted-foreground">
                      Aucun produit ne correspond à vos critères. Essayez
                      d&apos;ajuster vos filtres.
                    </p>
                    {hasActiveFilters && (
                      <button
                        onClick={resetFilters}
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-2.5 text-sm font-medium text-secondary-foreground transition-transform hover:scale-105 active:scale-95"
                      >
                        <X className="h-4 w-4" />
                        Réinitialiser les filtres
                      </button>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{
                      hidden: { opacity: 0 },
                      visible: {
                        opacity: 1,
                        transition: { staggerChildren: 0.08 },
                      },
                    }}
                    className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
                  >
                    {filteredProducts.map((product) => (
                      <motion.div
                        key={product.id}
                        variants={{
                          hidden: { opacity: 0, y: 24 },
                          visible: { opacity: 1, y: 0 },
                        }}
                        transition={{ duration: 0.5, ease: EASE }}
                      >
                        <ProductCard product={product} />
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
