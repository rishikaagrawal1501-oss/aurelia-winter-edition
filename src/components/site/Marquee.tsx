const items = [
  "Free Worldwide Shipping",
  "Lifetime Warranty",
  "Hand Finished in Italy",
  "30-Day Returns",
  "Carbon Neutral",
  "Members-Only Drops",
];

export function Marquee() {
  return (
    <div className="border-y border-border py-5 overflow-hidden bg-card/30">
      <div className="flex gap-16 animate-marquee whitespace-nowrap">
        {[...items, ...items, ...items].map((t, i) => (
          <div key={i} className="flex items-center gap-16 text-sm tracking-[0.2em] uppercase text-muted-foreground">
            <span className="font-display text-gold text-2xl leading-none">✦</span>
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}
