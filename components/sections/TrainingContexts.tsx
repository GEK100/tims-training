"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const easeOut = [0.16, 1, 0.3, 1] as const;

const chapters = [
  {
    label: "Chapter One",
    headline: "In the gym.",
    body: "The indoor space is small by design. A power rack, a barbell, kettlebells, a plyometric box, and the things needed for a serious session — nothing more. No queues, no televisions, no music you did not choose. Just the work and the time set aside for it. Most one-to-one sessions happen here through autumn and winter, when the weather makes the outdoor space less inviting.",
    image: "/images/facility/barn-gym-wide.png",
    imageAlt: "Interior of the converted barn gym with power rack and wooden beams",
    dark: true,
  },
  {
    label: "Chapter Two",
    headline: "On the field.",
    body: "When the weather is right, training moves outside. The wooden deck opens onto open grass, and the work goes with it. Battle ropes on the deck, sled drags across the field, sprint sets on the lane behind the building. The space changes what training feels like — there is no mirror, no fluorescent strip light, and no other person watching you between sets. The countryside does the watching.",
    image: "/images/equipment/battle-ropes-field.png",
    imageAlt: "Battle rope training in an open field at golden hour",
    dark: false,
  },
  {
    label: "Chapter Three",
    headline: "Around the lanes.",
    body: "The lanes around Holwell are quiet enough to run on. Some sessions move beyond the gym entirely — conditioning work, hill repeats, distance runs with someone alongside. The countryside here is honest. There is no flat option, no easy route, and the wind off the fields will tell you what kind of day it is going to be. Some of the best work happens when the building is just where the warm-up starts and finishes.",
    image: "/images/hero/country-lane-morning.png",
    imageAlt: "A quiet country lane through the Hertfordshire countryside on a misty morning",
    dark: true,
  },
];

export default function TrainingContexts() {
  return (
    <>
      {chapters.map((chapter, i) => (
        <section
          key={chapter.label}
          aria-labelledby={`chapter-heading-${i}`}
          className={`w-full py-24 md:py-32 lg:py-40 ${
            chapter.dark ? "bg-ink" : "bg-cream"
          }`}
        >
          <div className="max-w-3xl mx-auto text-center px-6 md:px-12">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [...easeOut] }}
              className={`text-xs md:text-sm font-sans font-medium uppercase tracking-[0.2em] mb-6 ${
                chapter.dark ? "text-text-inverse/60" : "text-text-muted"
              }`}
            >
              {chapter.label}
            </motion.p>

            <motion.h2
              id={`chapter-heading-${i}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [...easeOut] }}
              className={`text-4xl md:text-6xl font-serif font-light tracking-tight mb-8 ${
                chapter.dark ? "text-text-inverse" : "text-text"
              }`}
            >
              {chapter.headline}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [...easeOut] }}
              className={`text-base md:text-lg font-sans font-normal leading-relaxed ${
                chapter.dark ? "text-text-inverse/80" : "text-text-muted"
              }`}
            >
              {chapter.body}
            </motion.p>
          </div>

          {/* Full-width image */}
          <motion.div
            initial={{ scale: 1.05 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.2, ease: [...easeOut] }}
            className="mt-16 md:mt-24 w-full overflow-hidden"
          >
            <div className="relative aspect-[21/9] w-full">
              <Image
                src={chapter.image}
                alt={chapter.imageAlt}
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>
          </motion.div>
        </section>
      ))}
    </>
  );
}
