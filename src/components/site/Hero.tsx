import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import watch from "@/assets/product-watch.jpg";
import headphones from "@/assets/product-headphones.jpg";
import sneaker from "@/assets/product-sneaker.jpg";
import fragrance from "@/assets/product-fragrance.jpg";

const featured = [
  { src: watch, name: "Chronos Noir", tag: "Timepiece" },
  { src: headphones, name: "Aura Pro", tag: "Audio" },
  { src: sneaker, name: "Velour 01", tag: "Footwear" },
  { src: fragrance, name: "Ombré Cuir", tag: "Fragrance" },
];

export function Hero() {
  const [index, setIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // mouse-follow tilt for the showcase
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 18 });
  const tx = useSpring(useTransform(mx, [-0.5, 0.5], [-24, 24]), { stiffness: 100, damping: 20 });
  const ty = useSpring(useTransform(my, [-0.5, 0.5], [-24, 24]), { stiffness: 100, damping: 20 });

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % featured.length), 3500);
    return () => clearInterval(t);
  }, []);

  const onMove = (e: React.MouseEvent) => {
    const el = containerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const current = featured[index];

  return (
    <section
      ref={containerRef}
      onMouseMove={onMove}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      className="relative min-h-screen w-full overflow-hidden pt-32 pb-20"
    >
      {/* bg */}
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center opacity-60"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--background)_75%)]" />

      {/* floating gold particles */}
      {Array.from({ length: 14 }).map((_, i) => (
        <motion.span
          key={i}
          className="pointer-events-none absolute h-1 w-1 rounded-full bg-gold/60"
          style={{
            left: `${(i * 73) % 100}%`,
            top: `${(i * 41) % 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.9, 0.2],
          }}
          transition={{ duration: 5 + (i % 5), repeat: Infinity, delay: i * 0.3 }}
        />
      ))}

      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-[1.05fr_1fr] gap-16 items-center">
        {/* Left copy */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs tracking-widest uppercase text-gold-soft mb-8"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Winter Edition — 2026
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] font-display"
          >
            Objects of <span className="shimmer-text italic">desire</span>,
            <br />
            crafted in <span className="text-gradient-gold">gold</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="mt-7 max-w-lg text-base md:text-lg text-muted-foreground"
          >
            A curated house of timepieces, audio and atelier essentials.
            Engineered for the few. Loved by the discerning.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <button className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-soft px-7 py-3.5 text-sm font-medium text-background shadow-gold transition-transform hover:scale-[1.03]">
              Shop Now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button className="rounded-full border border-border px-7 py-3.5 text-sm hover:bg-secondary transition-colors">
              Explore Collection
            </button>
            <button className="rounded-full px-7 py-3.5 text-sm text-foreground/80 hover:text-gold transition-colors">
              Best Sellers →
            </button>
          </motion.div>

          {/* mini featured ticker */}
          <div className="mt-14 flex items-center gap-6">
            <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Now featuring
            </div>
            <div className="h-px flex-1 bg-border" />
            <motion.div
              key={current.name}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-sm"
            >
              <span className="text-gold-soft">{current.tag}</span>{" "}
              <span className="text-muted-foreground">— {current.name}</span>
            </motion.div>
          </div>
        </div>

        {/* Right showcase */}
        <motion.div
          style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
          className="relative aspect-square w-full max-w-[560px] mx-auto"
        >
          {/* gold glow */}
          <div className="absolute inset-8 rounded-full bg-gold/20 blur-3xl" />

          {/* rotating product */}
          {featured.map((p, i) => (
            <motion.img
              key={p.name}
              src={p.src}
              alt={p.name}
              width={1024}
              height={1024}
              loading={i === 0 ? "eager" : "lazy"}
              className="absolute inset-0 h-full w-full object-contain"
              style={{ x: tx, y: ty }}
              initial={false}
              animate={{
                opacity: i === index ? 1 : 0,
                scale: i === index ? 1 : 0.9,
                rotate: i === index ? 0 : -8,
              }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}

          {/* orbit ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-dashed border-gold/25"
          />

          {/* floating badges */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-6 -left-2 glass-card rounded-2xl px-4 py-3 text-xs"
          >
            <div className="text-muted-foreground">Free worldwide shipping</div>
            <div className="text-gold-soft mt-0.5">on orders over $500</div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
            className="absolute bottom-8 -right-2 glass-card rounded-2xl px-4 py-3 text-xs"
          >
            <div className="text-muted-foreground">Lifetime craftsmanship</div>
            <div className="text-gold-soft mt-0.5">guaranteed</div>
          </motion.div>

          {/* dots */}
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
            {featured.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-8 bg-gold" : "w-1.5 bg-border"
                }`}
                aria-label={`feature ${i + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
