import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import cafeInterior from "@/assets/cafe-interior-1.jpg";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="rounded-3xl overflow-hidden">
              <img
                src={cafeInterior}
                alt="Balance Brew Cafe interior"
                className="w-full h-[400px] md:h-[550px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="section-label mb-4">Our Story</p>
            <h2 className="section-heading text-foreground mb-6">
              Where Coffee Meets Clarity
            </h2>
            <div className="space-y-4">
              <p className="body-text">
                Balance Brew was born from a simple belief: that the right cup of coffee
                in the right space can transform your entire day. Nestled in the vibrant
                heart of Pune, we've created a sanctuary for those who seek both
                exceptional coffee and a mindful workspace.
              </p>
              <p className="body-text">
                Every bean is sourced from India's finest estates — from the monsoon-kissed
                slopes of Malabar to the misty plantations of Coorg. We roast in small
                batches, brew with precision, and serve with intention.
              </p>
              <p className="body-text">
                Whether you're debugging code, drafting a business plan, or simply
                savoring a quiet moment — Balance Brew is your space to create, think,
                and recharge.
              </p>
            </div>

            <div className="flex gap-12 mt-10">
              {[
                { number: "2019", label: "Founded" },
                { number: "15+", label: "Origins" },
                { number: "100%", label: "Specialty" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl md:text-3xl font-display font-bold text-primary">
                    {stat.number}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
