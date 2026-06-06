import { motion } from "framer-motion";
import watch from "@/assets/product-watch.jpg";
import headphones from "@/assets/product-headphones.jpg";
import sneaker from "@/assets/product-sneaker.jpg";
import fragrance from "@/assets/product-fragrance.jpg";

const cats = [
  { name: "Timepieces", count: 42, img: watch, span: "md:col-span-2 md:row-span-2" },
  { name: "Audio", count: 18, img: headphones, span: "" },
  { name: "Footwear", count: 27, img: sneaker, span: "" },
  { name: "Fragrance", count: 14, img: fragrance, span: "md:col-span-2" },
];

export function Categories() {
  return (
    <section className="py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Universe</div>
            <h2 className="text-4xl md:text-6xl font-display">Explore the maisons.</h2>
          </div>
          <a href="#" className="hidden md:inline text-sm text-muted-foreground hover:text-gold transition">
            View all categories →
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] md:auto-rows-[240px] gap-4">
          {cats.map((c, i) => (
            <motion.a
              key={c.name}
              href="#"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={`group relative overflow-hidden rounded-3xl glass-card ${c.span}`}
            >
              <img
                src={c.img}
                alt={c.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-70 transition-all duration-700 group-hover:scale-110 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="text-xs text-gold-soft tracking-widest uppercase">
                  {c.count} pieces
                </div>
                <div className="text-2xl md:text-3xl font-display mt-1 group-hover:text-gold transition-colors">
                  {c.name}
                </div>
              </div>
              <div className="absolute top-4 right-4 h-10 w-10 rounded-full glass grid place-items-center opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-y-2 group-hover:translate-y-0">
                <span className="text-gold">↗</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
