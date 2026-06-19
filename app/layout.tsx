"use client";

import { useEffect, useState } from "react";
import { useCartStore } from "@/lib/stores/cart";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props;
  const items = useCartStore((state) => state.items);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const cartItemCount = mounted
    ? items.reduce((total, item) => total + item.quantity, 0)
    : 0;

  return (
    <html lang="fr">
      <body className="relative min-h-screen bg-background text-foreground font-sans antialiased selection:bg-primary selection:text-primary-foreground overflow-x-hidden">
        <div className="flex min-h-screen flex-col">
          <Header cartItemCount={cartItemCount} />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
