import { motion, useInView, useMotionValue, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { ShieldCheck, Truck, RefreshCw, Award } from "lucide-react";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const v = useMotionValue(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(v, to, { duration: 2, ease: "easeOut" });
    const unsub = v.on("change", (val) => {
      if (ref.current) ref.current.textContent = Math.round(val).toLocaleString() + suffix;
    });
    return () => { controls.stop(); unsub(); };
  }, [inView, to, suffix, v]);
  return <span ref={ref}>0{suffix}</span>;
}

const stats = [
  { label: "Happy Customers", value: 184000, suffix: "+" },
  { label: "Orders Delivered", value: 420000, suffix: "+" },
  { label: "Pieces Crafted", value: 96, suffix: "k" },
  { label: "Satisfaction", value: 99, suffix: "%" },
];

const promises = [
  { icon: ShieldCheck, title: "Secure Checkout", body: "256-bit encryption, PCI-DSS verified." },
  { icon: Truck, title: "Express Delivery", body: "Free white-glove shipping over $500." },
  { icon: RefreshCw, title: "30-Day Returns", body: "Change of heart? Send it back." },
  { icon: Award, title: "Lifetime Warranty", body: "Crafted to outlast trends." },
];

export function Trust() {
  return (
    <section className="py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-4 gap-6 mb-20">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="glass-card rounded-3xl p-8 text-center"
            >
              <div className="font-display text-5xl md:text-6xl text-gradient-gold">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          {promises.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-border p-6 hover:border-gold/40 transition-colors group"
            >
              <div className="h-11 w-11 rounded-full bg-gold/10 grid place-items-center mb-4 group-hover:bg-gold/20 transition">
                <p.icon className="h-5 w-5 text-gold" />
              </div>
              <div className="font-display text-xl">{p.title}</div>
              <div className="text-sm text-muted-foreground mt-1">{p.body}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
