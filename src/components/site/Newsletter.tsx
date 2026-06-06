import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

export function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <section className="py-28 px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-5xl relative overflow-hidden rounded-[2rem] glass-card p-10 md:p-16 text-center"
      >
        <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-gold/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />

        <div className="relative">
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Members Circle</div>
          <h2 className="text-4xl md:text-6xl font-display max-w-2xl mx-auto leading-tight">
            Receive <span className="italic shimmer-text">15% off</span> your first piece.
          </h2>
          <p className="mt-5 text-muted-foreground max-w-md mx-auto">
            Join the circle for private drops, early access and a welcome gift in your first shipment.
          </p>

          <form
            onSubmit={(e) => { e.preventDefault(); setDone(true); }}
            className="mt-10 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          >
            <input
              type="email"
              required
              placeholder="your@address.com"
              className="flex-1 rounded-full bg-background/60 border border-border px-6 py-4 text-sm outline-none focus:border-gold transition-colors"
            />
            <button className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold to-gold-soft text-background px-7 py-4 text-sm font-medium shadow-gold transition-transform hover:scale-[1.03]">
              {done ? "Welcome ✦" : "Subscribe"}
              {!done && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
