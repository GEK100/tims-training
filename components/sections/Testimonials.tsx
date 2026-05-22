"use client";

import { motion } from "framer-motion";

const easeOut = [0.16, 1, 0.3, 1] as const;

const testimonials = [
  {
    quote:
      "After years of trying every gym in the area and never quite sticking with it, this is the first place that has actually felt like training rather than turning up. Six months in and I have gone from being out of breath after the school run to running a 10k without stopping. I genuinely look forward to sessions.",
    name: "Sarah M.",
    context:
      "Training since November 2024. Lost 1.5 stone. Completed first 10k April 2026.",
    dark: false,
  },
  {
    quote:
      "I am fifty-three and had not done a press-up in twenty years. Tim does not treat me like that is a problem to solve, he treats it like a place to start. I can now do ten clean press-ups, deadlift my own bodyweight, and walk up the stairs without my knee clicking. The countryside setting was a bonus I did not expect to value as much as I do.",
    name: "James T.",
    context: "Training since March 2025. Strength and mobility focus.",
    dark: true,
  },
  {
    quote:
      "My rugby coach recommended Tim for off-season conditioning. By pre-season I was the fittest I had been in five years. The S&C work was specific to what I needed on the pitch, not generic gym work. I came back stronger, faster, and more confident in contact.",
    name: "Michael H.",
    context: "Sports-specific S&C, two seasons.",
    dark: false,
  },
  {
    quote:
      "I came to Tim after a shoulder injury that had stopped me lifting properly for nearly a year. He built the programme around what I could do safely and gradually rebuilt the range and strength. A year on, I am lifting heavier than before the injury and the shoulder is the strongest it has ever been.",
    name: "Lisa B.",
    context: "Post-injury rehabilitation and strength.",
    dark: true,
  },
  {
    quote:
      "What surprised me most was the calm of it. No music blasting, no posters telling you to push harder, no other people working out next to you. Just clear instruction and the space to focus. I have never enjoyed exercise. I enjoy this.",
    name: "Karen W.",
    context:
      "Training since January 2025. General fitness and confidence.",
    dark: false,
  },
];

export default function Testimonials() {
  return (
    <>
      {/* Section label */}
      <div className="bg-cream py-12 md:py-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [...easeOut] }}
          className="text-xs md:text-sm font-sans font-medium uppercase tracking-[0.2em] text-text-muted text-center"
        >
          What clients say
        </motion.p>
        <p className="text-xs text-text-muted text-center mt-2 font-sans">
          [PLACEHOLDER TESTIMONIALS — Tim to collect real ones]
        </p>
      </div>

      {testimonials.map((testimonial, i) => (
        <section
          key={testimonial.name}
          id={i === 0 ? "testimonials" : undefined}
          aria-label={`Testimonial from ${testimonial.name}`}
          className={`py-24 md:py-32 lg:py-40 ${
            testimonial.dark ? "bg-ink" : "bg-cream"
          }`}
        >
          <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
            <motion.blockquote
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [...easeOut] }}
            >
              <p
                className={`text-2xl md:text-4xl font-serif italic font-light leading-snug ${
                  testimonial.dark ? "text-text-inverse" : "text-text"
                }`}
              >
                &ldquo;{testimonial.quote}&rdquo;
              </p>
            </motion.blockquote>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [...easeOut] }}
              className="mt-8"
            >
              <p
                className={`text-xs md:text-sm font-sans font-medium uppercase tracking-[0.2em] ${
                  testimonial.dark
                    ? "text-text-inverse/80"
                    : "text-text-muted"
                }`}
              >
                &mdash; {testimonial.name}
              </p>
              <p
                className={`mt-3 text-sm font-sans ${
                  testimonial.dark
                    ? "text-text-inverse/60"
                    : "text-text-muted"
                }`}
              >
                {testimonial.context}
              </p>
            </motion.div>
          </div>
        </section>
      ))}
    </>
  );
}
