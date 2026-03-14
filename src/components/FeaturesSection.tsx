import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Wifi, Coffee, Armchair, Users } from "lucide-react";

const features = [
  { icon: Wifi, label: "Free High-Speed WiFi", desc: "Stay connected and productive" },
  { icon: Coffee, label: "Specialty Coffee", desc: "Single-origin, freshly roasted" },
  { icon: Armchair, label: "Cozy Ambience", desc: "Designed for comfort and focus" },
  { icon: Users, label: "Great for Meetings", desc: "Private corners and open spaces" },
];

const stats = [
  { target: 12000, suffix: "+", label: "Cups Brewed" },
  { target: 4.9, suffix: "/5", label: "Rating", decimals: 1 },
  { target: 8500, suffix: "+", label: "Happy Customers" },
  { target: 50, suffix: "+", label: "Menu Items" },
];

const AnimatedCounter = ({ target, suffix, decimals = 0, inView }: { target: number; suffix: string; decimals?: number; inView: boolean }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setValue(target);
        clearInterval(timer);
      } else {
        setValue(current);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span>
      {decimals > 0 ? value.toFixed(decimals) : Math.floor(value).toLocaleString()}
      {suffix}
    </span>
  );
};

const FeaturesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 md:py-32 bg-card" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label mb-4">Why Balance Brew</p>
          <h2 className="section-heading text-foreground">Why People Love Us</h2>
        </motion.div>

        {/* Features */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((f, i) => (
            <motion.div
              key={f.label}
              className="text-center p-8 rounded-3xl bg-secondary/50 hover:bg-secondary transition-colors duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <f.icon className="w-8 h-8 text-primary mx-auto mb-4" strokeWidth={1.5} />
              <h3 className="font-display font-semibold text-foreground mb-2">{f.label}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
            >
              <p className="text-4xl md:text-5xl font-display font-bold text-primary">
                <AnimatedCounter target={s.target} suffix={s.suffix} decimals={s.decimals} inView={inView} />
              </p>
              <p className="text-sm text-muted-foreground mt-2">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
