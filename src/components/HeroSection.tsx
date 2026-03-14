import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import heroCoffee from "@/assets/hero-coffee.jpg";

const SteamParticle = ({ delay, x }: { delay: number; x: number }) => (
  <motion.div
    className="absolute rounded-full"
    style={{
      width: Math.random() * 8 + 4,
      height: Math.random() * 8 + 4,
      left: `${x}%`,
      bottom: "30%",
      background: "radial-gradient(circle, rgba(255,255,255,0.25), transparent)",
      filter: "blur(6px)",
    }}
    animate={{
      y: [0, -150, -250],
      x: [0, Math.random() * 40 - 20, Math.random() * 60 - 30],
      opacity: [0, 0.4, 0],
      scale: [0.5, 1, 1.8],
    }}
    transition={{
      duration: 3 + Math.random() * 2,
      delay,
      repeat: Infinity,
      ease: "easeOut",
    }}
  />
);

const HeroSection = () => {
  const steamParticles = Array.from({ length: 18 }, (_, i) => ({
    delay: i * 0.3,
    x: 35 + Math.random() * 30,
  }));

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroCoffee}
          alt="Premium coffee being poured"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-background/30 to-background/80" />
      </div>

      {/* Steam Particles */}
      {steamParticles.map((p, i) => (
        <SteamParticle key={i} delay={p.delay} x={p.x} />
      ))}

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.p
          className="section-label mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          Specialty Coffee · Pune, India
        </motion.p>

        <motion.h1
          className="font-display text-5xl sm:text-6xl md:text-8xl font-bold tracking-tighter leading-[0.95] text-foreground max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ textWrap: "balance" }}
        >
          Balance Your Day With The Perfect Brew
        </motion.h1>

        <motion.p
          className="body-text mt-6 max-w-xl mx-auto text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Specialty coffee meets mindful workspace in the heart of Pune.
          Crafted for the creators, the thinkers, and the early risers.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            href="#menu"
            className="shimmer-btn bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium text-base hover:scale-105 transition-transform duration-200 animate-pulse-glow"
          >
            View Menu
          </a>
          <a
            href="#contact"
            className="border border-foreground/20 text-foreground px-8 py-4 rounded-full font-medium text-base hover:bg-foreground/5 transition-all duration-300"
          >
            Visit Us
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown className="w-5 h-5 text-muted-foreground" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
