import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Heart, ShoppingBag, Star } from "lucide-react";

export type Product = {
  name: string;
  tag: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  stock: "in" | "low" | "out";
  img: string;
};

export function ProductCard({ p, index = 0 }: { p: Product; index?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 200, damping: 20 });
  const [liked, setLiked] = useState(false);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className="group relative rounded-3xl glass-card overflow-hidden"
    >
      <div className="relative aspect-square overflow-hidden bg-background">
        <motion.img
          src={p.img}
          alt={p.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          style={{ x: useTransform(mx, [-0.5, 0.5], [-12, 12]), y: useTransform(my, [-0.5, 0.5], [-12, 12]) }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />

        {p.oldPrice && (
          <div className="absolute top-4 left-4 rounded-full bg-gold text-background text-[11px] font-medium px-3 py-1 tracking-wider">
            −{Math.round((1 - p.price / p.oldPrice) * 100)}%
          </div>
        )}

        <button
          onClick={() => setLiked((v) => !v)}
          className="absolute top-4 right-4 h-10 w-10 rounded-full glass grid place-items-center hover:scale-110 transition-transform"
          aria-label="wishlist"
        >
          <Heart className={`h-4 w-4 transition-colors ${liked ? "fill-gold text-gold" : "text-foreground"}`} />
        </button>

        <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <button className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-soft text-background text-sm font-medium py-3 shadow-gold">
            <ShoppingBag className="h-4 w-4" />
            Add to Bag
          </button>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gold-soft uppercase tracking-widest">{p.tag}</span>
          <span className="flex items-center gap-1 text-muted-foreground">
            <Star className="h-3 w-3 fill-gold text-gold" />
            {p.rating} <span className="opacity-60">({p.reviews})</span>
          </span>
        </div>
        <h3 className="mt-2 font-display text-2xl leading-tight">{p.name}</h3>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg">${p.price.toLocaleString()}</span>
            {p.oldPrice && (
              <span className="text-xs text-muted-foreground line-through">
                ${p.oldPrice.toLocaleString()}
              </span>
            )}
          </div>
          <span
            className={`text-[11px] uppercase tracking-wider ${
              p.stock === "in" ? "text-emerald-400/80" :
              p.stock === "low" ? "text-amber-400/80" : "text-destructive"
            }`}
          >
            {p.stock === "in" ? "In stock" : p.stock === "low" ? "Few left" : "Sold out"}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
