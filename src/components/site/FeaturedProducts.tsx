import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProductCard, type Product } from "./ProductCard";
import watch from "@/assets/product-watch.jpg";
import headphones from "@/assets/product-headphones.jpg";
import sneaker from "@/assets/product-sneaker.jpg";
import fragrance from "@/assets/product-fragrance.jpg";

const all: Record<string, Product[]> = {
  Trending: [
    { name: "Chronos Noir", tag: "Timepiece", price: 2890, oldPrice: 3400, rating: 4.9, reviews: 214, stock: "in", img: watch },
    { name: "Aura Pro", tag: "Audio", price: 690, rating: 4.8, reviews: 482, stock: "in", img: headphones },
    { name: "Velour 01", tag: "Footwear", price: 540, oldPrice: 620, rating: 4.7, reviews: 138, stock: "low", img: sneaker },
    { name: "Ombré Cuir", tag: "Fragrance", price: 220, rating: 4.9, reviews: 901, stock: "in", img: fragrance },
  ],
  "New Arrivals": [
    { name: "Aura Pro", tag: "Audio", price: 690, rating: 4.8, reviews: 482, stock: "in", img: headphones },
    { name: "Velour 01", tag: "Footwear", price: 540, rating: 4.7, reviews: 138, stock: "in", img: sneaker },
    { name: "Chronos Noir", tag: "Timepiece", price: 2890, rating: 4.9, reviews: 214, stock: "low", img: watch },
    { name: "Ombré Cuir", tag: "Fragrance", price: 220, rating: 4.9, reviews: 901, stock: "in", img: fragrance },
  ],
  "Best Sellers": [
    { name: "Ombré Cuir", tag: "Fragrance", price: 220, oldPrice: 280, rating: 4.9, reviews: 901, stock: "in", img: fragrance },
    { name: "Chronos Noir", tag: "Timepiece", price: 2890, rating: 4.9, reviews: 214, stock: "in", img: watch },
    { name: "Aura Pro", tag: "Audio", price: 690, oldPrice: 790, rating: 4.8, reviews: 482, stock: "low", img: headphones },
    { name: "Velour 01", tag: "Footwear", price: 540, rating: 4.7, reviews: 138, stock: "out", img: sneaker },
  ],
};

const tabs = Object.keys(all);

export function FeaturedProducts() {
  const [active, setActive] = useState(tabs[0]);

  return (
    <section className="py-28 px-6 relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,oklch(0.82_0.13_85/0.08),transparent_60%)]" />
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">The Vault</div>
            <h2 className="text-4xl md:text-6xl font-display">Quietly extraordinary.</h2>
          </div>
          <div className="flex gap-2 glass rounded-full p-1 self-start">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setActive(t)}
                className={`relative px-5 py-2 text-sm rounded-full transition-colors ${
                  active === t ? "text-background" : "text-foreground/80 hover:text-foreground"
                }`}
              >
                {active === t && (
                  <motion.span
                    layoutId="tabbg"
                    className="absolute inset-0 bg-gradient-to-r from-gold to-gold-soft rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 28 }}
                  />
                )}
                <span className="relative">{t}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {all[active].map((p, i) => (
              <ProductCard key={p.name + i} p={p} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
