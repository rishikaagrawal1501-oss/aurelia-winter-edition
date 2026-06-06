import { Instagram, Twitter, Youtube, Facebook } from "lucide-react";

const cols = [
  { title: "Shop", links: ["Timepieces", "Audio", "Footwear", "Fragrance", "Gift Cards"] },
  { title: "House", links: ["About", "Atelier", "Sustainability", "Press", "Careers"] },
  { title: "Support", links: ["Contact", "Shipping", "Returns", "Warranty", "FAQ"] },
  { title: "Legal", links: ["Privacy", "Terms", "Cookies", "Accessibility"] },
];

export function Footer() {
  return (
    <footer className="border-t border-border pt-20 pb-10 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-[1.4fr_repeat(4,1fr)] gap-10 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-gold to-gold-soft grid place-items-center">
                <span className="font-display text-background text-lg leading-none">A</span>
              </div>
              <span className="font-display text-xl tracking-wide">Aurelia</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              A house of considered objects. Crafted in limited numbers, intended to last a lifetime.
            </p>
            <div className="flex gap-2 mt-6">
              {[Instagram, Twitter, Youtube, Facebook].map((I, i) => (
                <a
                  key={i}
                  href="#"
                  className="h-10 w-10 rounded-full border border-border grid place-items-center hover:border-gold hover:text-gold transition-colors"
                  aria-label="social"
                >
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <div className="text-xs uppercase tracking-[0.25em] text-gold mb-4">{c.title}</div>
              <ul className="space-y-3 text-sm">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Aurelia Maison. All rights reserved.</div>
          <div className="flex items-center gap-2">
            <span className="text-gold">✦</span>
            Crafted with intention
          </div>
        </div>
      </div>
    </footer>
  );
}
