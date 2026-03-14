import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Coffee } from "lucide-react";

const FloatingOrderButton = () => {
  const [expanded, setExpanded] = useState(true);
  const [lastY, setLastY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setExpanded(y < lastY || y < 200);
      setLastY(y);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [lastY]);

  return (
    <motion.a
      href="#menu"
      className="fixed bottom-6 right-6 z-40 shimmer-btn bg-primary text-primary-foreground rounded-full flex items-center gap-2 shadow-lg shadow-primary/20 hover:scale-105 transition-transform duration-200"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.5, type: "spring" }}
    >
      <motion.div
        className="flex items-center gap-2 px-4 py-3"
        layout
      >
        <Coffee size={18} />
        <AnimatePresence>
          {expanded && (
            <motion.span
              className="text-sm font-medium whitespace-nowrap"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "auto", opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              Order Coffee
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.a>
  );
};

export default FloatingOrderButton;
