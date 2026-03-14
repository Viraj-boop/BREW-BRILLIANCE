import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const reviews = [
  {
    name: "Priya Sharma",
    role: "Product Designer",
    text: "Balance Brew is my second office. The coffee is exceptional, the WiFi never drops, and the ambience is perfect for deep work. The Monsoon Malabar is a game-changer.",
    rating: 5,
  },
  {
    name: "Arjun Deshmukh",
    role: "Startup Founder",
    text: "I've had meetings here that turned into deals. There's something about this place — the aroma, the lighting, the energy. It's thoughtfully designed for people who create.",
    rating: 5,
  },
  {
    name: "Meera Kulkarni",
    role: "Freelance Writer",
    text: "The saffron pistachio croissant alone is worth the trip. But what keeps me coming back is the intentionality behind every detail. This isn't just a cafe, it's an experience.",
    rating: 5,
  },
  {
    name: "Rahul Joshi",
    role: "Software Engineer",
    text: "Best cold brew in Pune, hands down. The nitro cold brew is silky smooth. I come here every weekend and it always exceeds expectations.",
    rating: 5,
  },
];

const ReviewsSection = () => {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const prev = () => setCurrent((c) => (c === 0 ? reviews.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === reviews.length - 1 ? 0 : c + 1));

  return (
    <section id="reviews" className="py-24 md:py-32" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label mb-4">Testimonials</p>
          <h2 className="section-heading text-foreground">What Our Guests Say</h2>
        </motion.div>

        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="surface-card p-8 md:p-12 text-center relative min-h-[280px] flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex justify-center gap-1 mb-6">
                  {Array.from({ length: reviews[current].rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-primary fill-primary" />
                  ))}
                </div>
                <p className="text-lg md:text-xl text-foreground/90 leading-relaxed font-body italic">
                  "{reviews[current].text}"
                </p>
                <div className="mt-8">
                  <p className="font-display font-semibold text-foreground">
                    {reviews[current].name}
                  </p>
                  <p className="text-sm text-muted-foreground">{reviews[current].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all duration-300"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current ? "bg-primary w-6" : "bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all duration-300"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ReviewsSection;
