import { supabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  CheckCircle,
  Package,
  Truck,
  Mail,
  User,
  MapPin,
  CreditCard,
} from "lucide-react";

const statusLabels: Record<string, string> = {
  pending: "En attente",
  processing: "En préparation",
  shipped: "Expédiée",
  delivered: "Livrée",
  cancelled: "Annulée",
};

const statusStyles: Record<string, string> = {
  pending: "bg-secondary text-secondary-foreground",
  processing: "bg-primary/10 text-primary",
  shipped: "bg-accent/10 text-accent",
  delivered: "bg-primary text-primary-foreground",
  cancelled: "bg-red-100 text-red-700",
};

function formatPrice(amount: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(amount);
}

export default async function OrderConfirmationPage(props: {
  searchParams: Promise<{ order_id: string }>;
}) {
  const { order_id: orderId } = await props.searchParams;

  if (!orderId) {
    return (
      <>
        <Header cartItemCount={0} />
        <main className="min-h-[60vh] bg-background py-24">
          <div className="mx-auto max-w-xl px-6 text-center">
            <div className="rounded-[var(--radius)] border border-border bg-card p-10">
              <Package className="mx-auto h-12 w-12 text-muted-foreground" />
              <h1 className="mt-6 font-display text-2xl font-semibold text-foreground">
                Commande introuvable
              </h1>
              <p className="mt-3 text-muted-foreground">
                Aucun identifiant de commande n’a été fourni.
              </p>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const [{ data: order, error: orderError }, { data: items, error: itemsError }] =
    await Promise.all([
      supabase.from(TABLES.orders).select("*").eq("id", orderId).single(),
      supabase
        .from(TABLES.order_items)
        .select(`*, product:${TABLES.products}(name)`)
        .eq("order_id", orderId),
    ]);

  if (orderError || itemsError || !order) {
    return (
      <>
        <Header cartItemCount={0} />
        <main className="min-h-[60vh] bg-background py-24">
          <div className="mx-auto max-w-xl px-6 text-center">
            <div className="rounded-[var(--radius)] border border-border bg-card p-10">
              <Package className="mx-auto h-12 w-12 text-muted-foreground" />
              <h1 className="mt-6 font-display text-2xl font-semibold text-foreground">
                Impossible de charger la commande
              </h1>
              <p className="mt-3 text-muted-foreground">
                Une erreur est survenue lors de la récupération des détails de
                votre commande. Veuillez réessayer plus tard.
              </p>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const status = order.status || "pending";
  const badgeClass =
    statusStyles[status] || "bg-secondary text-secondary-foreground";

  return (
    <>
      <Header cartItemCount={0} />
      <main className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center">
            <div className="inline-flex items-center justify-center rounded-full bg-primary/10 p-4">
              <CheckCircle className="h-10 w-10 text-primary" />
            </div>
            <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight text-foreground lg:text-4xl">
              Merci pour votre commande
            </h1>
            <p className="mt-3 text-muted-foreground">
              Votre commande a bien été enregistrée. Un récapitulatif vous a été
              envoyé par email.
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-[var(--radius)] border border-border bg-card">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-border bg-secondary/30 px-6 py-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm text-muted-foreground">Commande n°</p>
                <p className="font-display font-medium text-foreground">
                  {order.id}
                </p>
              </div>
              <span
                className={`inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium ${badgeClass}`}
              >
                {statusLabels[status] || status}
              </span>
            </div>

            <div className="grid gap-6 px-6 py-8 sm:grid-cols-2">
              <div className="flex items-start gap-4">
                <div className="rounded-full bg-secondary p-2.5">
                  <User className="h-5 w-5 text-secondary-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Client</p>
                  <p className="mt-0.5 text-muted-foreground">
                    {order.customer_name}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-full bg-secondary p-2.5">
                  <Mail className="h-5 w-5 text-secondary-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Email</p>
                  <p className="mt-0.5 text-muted-foreground">
                    {order.customer_email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 sm:col-span-2">
                <div className="rounded-full bg-secondary p-2.5">
                  <MapPin className="h-5 w-5 text-secondary-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Adresse de livraison
                  </p>
                  <p className="mt-0.5 whitespace-pre-line text-muted-foreground">
                    {order.shipping_address}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-border px-6 py-6">
              <h2 className="font-display text-lg font-medium text-foreground">
                Articles commandés
              </h2>
              <ul className="mt-4 divide-y divide-border">
                {(items || []).map((item) => {
                  const productName =
                    (item.product && (item.product as { name: string }).name) ||
                    "Produit";
                  return (
                    <li
                      key={item.id}
                      className="flex items-center justify-between py-4"
                    >
                      <div>
                        <p className="font-medium text-foreground">
                          {productName}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Quantité : {item.quantity}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-foreground">
                          {formatPrice((item.price || 0) * item.quantity)}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {formatPrice(item.price || 0)} / unité
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 flex items-center justify-between border-t border-border pt-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-secondary p-2">
                    <CreditCard className="h-5 w-5 text-secondary-foreground" />
                  </div>
                  <span className="text-muted-foreground">Total</span>
                </div>
                <span className="font-display text-2xl font-semibold text-foreground">
                  {formatPrice(order.total || 0)}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Truck className="h-5 w-5 text-muted-foreground" />
            <p className="text-center text-sm text-muted-foreground">
              Vous recevrez un email dès que votre colis sera expédié.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
