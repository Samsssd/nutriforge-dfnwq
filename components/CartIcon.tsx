"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const MotionLink = motion(Link);

export default function CartIcon(props: { itemCount: number }) {
  const { itemCount } = props;
  const displayCount = Math.max(0, itemCount);

  return (
    <MotionLink
      href="/panier"
      aria-label={`Panier, ${displayCount} article${displayCount > 1 ? "s" : ""}`}
      className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-card border border-border text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] as const }}
    >
      <ShoppingCart className="w-5 h-5 text-muted-foreground" strokeWidth={1.8} />
      <AnimatePresence mode="popLayout">
        {displayCount > 0 && (
          <motion.span
            key="cart-badge"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 25 }}
            className="absolute -top-1 -right-1 flex items-center justify-center min-w-[1.25rem] h-5 px-1 text-[0.65rem] font-semibold leading-none rounded-full bg-primary text-primary-foreground shadow-md"
          >
            {displayCount > 99 ? "99+" : displayCount}
          </motion.span>
        )}
      </AnimatePresence>
    </MotionLink>
  );
}
