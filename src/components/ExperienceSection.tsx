import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import cafeInterior1 from "@/assets/cafe-interior-1.jpg";
import cafeInterior2 from "@/assets/cafe-interior-2.jpg";
import cafeInterior3 from "@/assets/cafe-interior-3.jpg";
import cafeInterior4 from "@/assets/cafe-interior-4.jpg";
import heroCoffee from "@/assets/hero-coffee.jpg";

const images = [
  { src: cafeInterior1, alt: "Warm cafe interior", span: "row-span-2" },
  { src: cafeInterior2, alt: "Latte art", span: "" },
  { src: cafeInterior3, alt: "Workspace corner", span: "" },
  { src: heroCoffee, alt: "Espresso pour", span: "" },
  { src: cafeInterior4, alt: "Saffron croissant", span: "row-span-2" },
  { src: cafeInterior1, alt: "Evening ambience", span: "" },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section id="experience" className="py-24 md:py-32" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label mb-4">The Pune Vibe</p>
          <h2 className="section-heading text-foreground">Experience Balance</h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[250px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              className={`rounded-2xl overflow-hidden cursor-pointer outline outline-1 outline-foreground/10 -outline-offset-1 ${img.span}`}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setLightbox(img.src)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-50 bg-background/90 backdrop-blur-xl flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.img
              src={lightbox}
              alt="Full view"
              className="max-w-full max-h-[85vh] rounded-2xl object-contain"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
            <button
              className="absolute top-6 right-6 text-foreground hover:text-primary transition-colors"
              onClick={() => setLightbox(null)}
            >
              <X size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ExperienceSection;
