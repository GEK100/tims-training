"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";

const HERO_IMAGES = [
  "/images/hero/sunrise-fields.png",
  "/images/hero/golden-hour-fields.png",
  "/images/hero/misty-path.png",
  "/images/hero/dusk-frosty-fields.png",
  "/images/hero/country-lane-morning.png",
];

const easeOut = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      <AnimatePresence mode="sync">
        <motion.div
          key={currentIndex}
          initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 2,
            ease: [...easeOut],
          }}
          className="absolute inset-0"
        >
          <Image
            src={HERO_IMAGES[currentIndex]}
            alt=""
            fill
            priority={currentIndex === 0}
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/60" />

      {/* Content overlay */}
      <div className="relative z-10 h-full flex flex-col justify-between p-6 md:p-12">
        {/* Top spacer */}
        <div />

        {/* Centred headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.5, ease: [...easeOut] }}
          className="text-cream text-6xl md:text-8xl lg:text-9xl font-serif font-light tracking-tight text-center mt-auto mb-auto"
        >
          A place to train.
        </motion.h1>

        {/* Bottom-left location */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [...easeOut] }}
          className="text-cream"
        >
          <div className="text-xs md:text-sm font-sans font-medium uppercase tracking-[0.2em]">
            Holwell, Hertfordshire
          </div>
          <div className="text-xs font-mono mt-1 opacity-80">
            51.95&deg;N 0.27&deg;W
          </div>
        </motion.div>
      </div>
    </section>
  );
}
