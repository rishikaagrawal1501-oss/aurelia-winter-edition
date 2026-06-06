import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { name: "Eleanor V.", role: "Verified Buyer", text: "The Chronos Noir is the most considered object I own. Box, weight, finish — everything is intentional.", rating: 5 },
  { name: "Marcus T.", role: "Verified Buyer", text: "Audio quality on the Aura Pro is unreal. Looks even better in person. Worth every cent.", rating: 5 },
  { name: "Sofía R.", role: "Verified Buyer", text: "I rarely write reviews. Aurelia made me. The packaging alone is a moment.", rating: 5 },
];

export function Testimonials() {
  return (
    <section className="py-28 px-6 bg-card/30 border-y border-border">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Loved by</div>
          <h2 className="text-4xl md:text-6xl font-display">Words from the few.</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card rounded-3xl p-8"
            >
              <div className="flex gap-1 mb-5">
                {Array.from({ length: r.rating }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <blockquote className="font-display text-2xl leading-snug">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-gold/60 to-gold/20" />
                <div>
                  <div className="text-sm">{r.name}</div>
                  <div className="text-xs text-gold-soft tracking-wider uppercase">{r.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
