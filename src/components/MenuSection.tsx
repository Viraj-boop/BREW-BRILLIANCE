import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import cafeInterior2 from "@/assets/cafe-interior-2.jpg";
import cafeInterior4 from "@/assets/cafe-interior-4.jpg";
import heroCoffee from "@/assets/hero-coffee.jpg";
import cafeInterior3 from "@/assets/cafe-interior-3.jpg";

const categories = ["All", "Coffee", "Cold Brews", "Desserts", "Snacks"];

const menuItems = [
  { name: "The Monsoon Malabar", price: "₹340", category: "Coffee", popular: true, image: heroCoffee, desc: "Single origin, full body, spice notes" },
  { name: "Nitro Cold Brew", price: "₹280", category: "Cold Brews", popular: false, image: cafeInterior2, desc: "Silky smooth, nitrogen-infused" },
  { name: "Saffron Pistachio Croissant", price: "₹220", category: "Desserts", popular: true, image: cafeInterior4, desc: "Flaky layers, Kashmiri saffron" },
  { name: "Pour Over Ethiopian", price: "₹380", category: "Coffee", popular: false, image: heroCoffee, desc: "Fruity, bright, clean finish" },
  { name: "Iced Caramel Latte", price: "₹260", category: "Cold Brews", popular: true, image: cafeInterior2, desc: "House caramel, oat milk option" },
  { name: "Dark Chocolate Brownie", price: "₹180", category: "Desserts", popular: false, image: cafeInterior4, desc: "70% cacao, walnut crust" },
  { name: "Avocado Toast", price: "₹290", category: "Snacks", popular: false, image: cafeInterior3, desc: "Sourdough, chili flakes, poached egg" },
  { name: "Matcha Latte", price: "₹300", category: "Cold Brews", popular: false, image: cafeInterior2, desc: "Ceremonial grade, creamy" },
];

const MenuSection = () => {
  const [active, setActive] = useState("All");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const filtered = active === "All" ? menuItems : menuItems.filter((i) => i.category === active);

  return (
    <section id="menu" className="py-24 md:py-32" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="section-label mb-4">What We Serve</p>
          <h2 className="section-heading text-foreground">Signature Menu</h2>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                active === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-muted"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((item, i) => (
            <motion.div
              key={item.name}
              className="surface-card overflow-hidden group cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="relative overflow-hidden rounded-t-3xl aspect-[4/3]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {item.popular && (
                  <span className="absolute top-3 right-3 bg-background/80 backdrop-blur-sm text-primary text-xs font-medium px-3 py-1 rounded-full">
                    Popular
                  </span>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display font-semibold text-foreground text-base leading-tight">
                    {item.name}
                  </h3>
                  <span className="text-primary font-display font-bold text-lg shrink-0">
                    {item.price}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
