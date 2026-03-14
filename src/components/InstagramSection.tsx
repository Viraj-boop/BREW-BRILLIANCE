import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Instagram } from "lucide-react";
import cafeInterior1 from "@/assets/cafe-interior-1.jpg";
import cafeInterior2 from "@/assets/cafe-interior-2.jpg";
import cafeInterior3 from "@/assets/cafe-interior-3.jpg";
import cafeInterior4 from "@/assets/cafe-interior-4.jpg";
import heroCoffee from "@/assets/hero-coffee.jpg";

const images = [heroCoffee, cafeInterior1, cafeInterior2, cafeInterior3, cafeInterior4, heroCoffee];

const InstagramSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 md:py-32" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label mb-4">Follow Along</p>
          <h2 className="section-heading text-foreground mb-4">@balancebrew</h2>
          <p className="body-text">Join our community on Instagram</p>
        </motion.div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
          {images.map((img, i) => (
            <motion.div
              key={i}
              className="aspect-square rounded-xl overflow-hidden group cursor-pointer relative"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ scale: 1.05 }}
            >
              <img
                src={img}
                alt={`Instagram post ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-colors duration-300 flex items-center justify-center">
                <Instagram className="w-6 h-6 text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramSection;
