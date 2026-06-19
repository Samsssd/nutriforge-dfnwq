"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle,
  Minus,
  PackageX,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { createOrder } from "@/app/actions/orders";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { useCartStore } from "@/lib/stores/cart";

export default function CartPage() {
  const router = useRouter();
  const { items, removeItem, updateQuantity, clearCart } = useCartStore();

  const [formData, setFormData] = useState({
    customer_name: "",
    customer_email: "",
    shipping_address: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const itemCount = items.reduce((count, item) => count + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const total = subtotal;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setOrderError(null);
    setIsSubmitting(true);

    try {
      const orderData = {
        customer_name: formData.customer_name,
        customer_email: formData.customer_email,
        shipping_address: formData.shipping_address,
      };

      const orderItems = items.map((item) => ({
        order_id: "",
        product_id: item.product.id,
        quantity: item.quantity,
      }));

      const result = await createOrder(orderData, orderItems);

      if (result.success) {
        setOrderSuccess(true);
        clearCart();
      } else {
        setOrderError(
          result.error || "Une erreur est survenue lors de la commande."
        );
      }
    } catch {
      setOrderError("Une erreur est survenue lors de la commande.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderSuccess) {
    return (
      <>
        <Header cartItemCount={0} />
        <main className="min-h-screen bg-background pt-24 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }}
              className="max-w-md mx-auto text-center bg-card border border-border rounded-[var(--radius)] p-8 sm:p-12"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-primary" />
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-foreground mb-3">
                Commande confirmée
              </h1>
              <p className="text-muted-foreground mb-8">
                Merci pour votre commande ! Vous recevrez bientôt un email de
                confirmation avec les détails de votre achat.
              </p>
              <button
                onClick={() => router.push("/produits")}
                className="inline-flex items-center justify-center gap-2 w-full bg-primary text-primary-foreground px-6 py-3 rounded-[var(--radius)] font-medium hover:bg-primary/90 transition-colors"
              >
                Continuer mes achats
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header cartItemCount={itemCount} />
      <main className="min-h-screen bg-background pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }}
          >
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground mb-2">
              Votre panier
            </h1>
            <p className="text-muted-foreground mb-10">
              {itemCount === 0
                ? "Prêt à composer votre panier ?"
                : `${itemCount} article${itemCount > 1 ? "s" : ""} dans votre panier`}
            </p>
          </motion.div>

          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }}
              className="max-w-md mx-auto text-center bg-card border border-border rounded-[var(--radius)] p-10"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
                <PackageX className="w-8 h-8 text-muted-foreground" />
              </div>
              <h2 className="font-display text-xl font-semibold text-foreground mb-2">
                Votre panier est vide
              </h2>
              <p className="text-muted-foreground mb-6">
                Découvrez nos compléments artisanaux et recettes healthy pour
                bien commencer.
              </p>
              <button
                onClick={() => router.push("/produits")}
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-[var(--radius)] font-medium hover:bg-primary/90 transition-colors"
              >
                Découvrir les produits
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-7 space-y-4">
                <AnimatePresence mode="popLayout">
                  {items.map((item, index) => (
                    <motion.div
                      key={item.product.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.05,
                        ease: [0.4, 0, 0.2, 1] as const,
                      }}
                      className="bg-card border border-border rounded-[var(--radius)] p-4 sm:p-5 flex gap-4"
                    >
                      <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0 rounded-xl overflow-hidden bg-secondary">
                        {item.product.image_url ? (
                          <Image
                            src={item.product.image_url}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                            sizes="(max-width: 640px) 96px, 112px"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <ShoppingBag className="w-8 h-8 text-muted-foreground/50" />
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <h3 className="font-display text-lg font-medium text-foreground truncate">
                            {item.product.name}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                            {item.product.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-2 bg-background border border-border rounded-lg p-1">
                            <button
                              type="button"
                              onClick={() =>
                                item.quantity > 1
                                  ? updateQuantity(
                                      item.product.id,
                                      item.quantity - 1
                                    )
                                  : removeItem(item.product.id)
                              }
                              className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-secondary transition-colors"
                              aria-label="Diminuer la quantité"
                            >
                              <Minus className="w-4 h-4 text-foreground" />
                            </button>
                            <span className="w-8 text-center text-sm font-medium text-foreground">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity + 1
                                )
                              }
                              className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-secondary transition-colors"
                              aria-label="Augmenter la quantité"
                            >
                              <Plus className="w-4 h-4 text-foreground" />
                            </button>
                          </div>

                          <div className="flex items-center gap-4">
                            <span className="font-display text-lg font-semibold text-foreground">
                              {(item.product.price * item.quantity).toFixed(2)}{" "}
                              €
                            </span>
                            <button
                              type="button"
                              onClick={() => removeItem(item.product.id)}
                              className="p-2 text-muted-foreground hover:text-accent transition-colors"
                              aria-label="Supprimer l'article"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <div className="lg:col-span-5">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.2,
                    ease: [0.4, 0, 0.2, 1] as const,
                  }}
                  className="bg-card border border-border rounded-[var(--radius)] p-6 sm:p-8 lg:sticky lg:top-24"
                >
                  <h2 className="font-display text-xl font-semibold text-foreground mb-6">
                    Récapitulatif
                  </h2>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Sous-total</span>
                      <span>{subtotal.toFixed(2)} €</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Livraison</span>
                      <span>Gratuite</span>
                    </div>
                    <div className="border-t border-border pt-3 flex justify-between">
                      <span className="font-display text-lg font-semibold text-foreground">
                        Total
                      </span>
                      <span className="font-display text-lg font-semibold text-accent">
                        {total.toFixed(2)} €
                      </span>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="customer_name"
                        className="block text-sm font-medium text-foreground mb-1.5"
                      >
                        Nom complet
                      </label>
                      <input
                        id="customer_name"
                        name="customer_name"
                        type="text"
                        required
                        value={formData.customer_name}
                        onChange={handleInputChange}
                        className="w-full bg-background border border-border rounded-[var(--radius)] px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                        placeholder="Jean Dupont"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="customer_email"
                        className="block text-sm font-medium text-foreground mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="customer_email"
                        name="customer_email"
                        type="email"
                        required
                        value={formData.customer_email}
                        onChange={handleInputChange}
                        className="w-full bg-background border border-border rounded-[var(--radius)] px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                        placeholder="jean@exemple.fr"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="shipping_address"
                        className="block text-sm font-medium text-foreground mb-1.5"
                      >
                        Adresse de livraison
                      </label>
                      <textarea
                        id="shipping_address"
                        name="shipping_address"
                        required
                        rows={3}
                        value={formData.shipping_address}
                        onChange={handleInputChange}
                        className="w-full bg-background border border-border rounded-[var(--radius)] px-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
                        placeholder="12 rue des Lilas, 75000 Paris"
                      />
                    </div>

                    {orderError && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3 bg-secondary border-l-4 border-accent rounded-r-[var(--radius)] text-sm text-foreground"
                      >
                        {orderError}
                      </motion.div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-primary text-primary-foreground px-6 py-3.5 rounded-[var(--radius)] font-medium hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                          Traitement...
                        </>
                      ) : (
                        <>
                          Passer commande
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>

                  <p className="mt-4 text-xs text-center text-muted-foreground">
                    Paiement sécurisé à la livraison
                  </p>
                </motion.div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
