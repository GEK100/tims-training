"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const easeOut = [0.16, 1, 0.3, 1] as const;

export default function FloatingBooking() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="mailto:hello@timstraining.co.uk?subject=I'd like to book a session"
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 60, opacity: 0 }}
          transition={{ duration: 0.6, ease: [...easeOut] }}
          className="fixed bottom-6 right-6 z-50 bg-moss text-cream px-6 py-3 text-sm font-sans font-medium uppercase tracking-[0.15em] shadow-lg hover:bg-moss-light hover:shadow-xl backdrop-blur-sm transition-colors duration-300"
        >
          Book a session
        </motion.a>
      )}
    </AnimatePresence>
  );
}
