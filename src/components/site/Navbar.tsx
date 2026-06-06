import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, Heart, ShoppingBag, User, Menu } from "lucide-react";

const links = ["Shop", "Categories", "New", "Best Sellers", "Offers", "About"];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-6"
      }`}
    >
      <div
        className={`mx-auto max-w-7xl px-6 transition-all duration-500 ${
          scrolled ? "glass rounded-full" : ""
        }`}
      >
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-gold to-gold-soft grid place-items-center shadow-gold">
              <span className="font-display text-background text-lg leading-none">A</span>
            </div>
            <span className="font-display text-xl tracking-wide">Aurelia</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm">
            {links.map((l) => (
              <a
                key={l}
                href="#"
                className="relative text-foreground/80 hover:text-foreground transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full"
              >
                {l}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            {[Search, Heart, User].map((Icon, i) => (
              <button
                key={i}
                className="hidden sm:grid h-10 w-10 place-items-center rounded-full hover:bg-secondary transition-colors"
                aria-label="action"
              >
                <Icon className="h-[18px] w-[18px]" />
              </button>
            ))}
            <button className="relative h-10 w-10 grid place-items-center rounded-full hover:bg-secondary transition-colors" aria-label="cart">
              <ShoppingBag className="h-[18px] w-[18px]" />
              <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-gold text-[10px] font-medium text-background grid place-items-center">
                3
              </span>
            </button>
            <button className="md:hidden h-10 w-10 grid place-items-center rounded-full hover:bg-secondary" aria-label="menu">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
