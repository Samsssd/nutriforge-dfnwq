"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Camera,
  ThumbsUp,
  MessageCircle,
  Leaf,
  Mail,
  MapPin,
} from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const },
  },
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12">
        <motion.div
          className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants} className="space-y-5">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Leaf className="h-5 w-5" />
              </div>
              <span className="font-display text-xl font-semibold tracking-tight">
                NutriForge
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Compléments alimentaires artisanaux et recettes healthy pour un
              mode de vie sain et équilibré.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-5">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider">
              Navigation
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Accueil", href: "/" },
                { label: "Nos produits", href: "/produits" },
                { label: "Nos recettes", href: "/recettes" },
                { label: "Votre panier", href: "/panier" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-4" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-5">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider">
              Informations légales
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Mentions légales", href: "/mentions-legales" },
                {
                  label: "Politique de confidentialité",
                  href: "/politique-confidentialite",
                },
                {
                  label: "Conditions générales de vente",
                  href: "/cgv",
                },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-4" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-5">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>bonjour@nutriforge.fr</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>123 Rue de la Santé, 75000 Paris</span>
              </li>
            </ul>
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: Camera, label: "Instagram" },
                { icon: ThumbsUp, label: "Facebook" },
                { icon: MessageCircle, label: "Twitter" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all hover:border-accent hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {currentYear} NutriForge. Tous droits réservés.
          </p>
          <p className="text-xs text-muted-foreground">
            Fabriqué avec soin en France.
          </p>
        </div>
      </div>
    </footer>
  );
}
