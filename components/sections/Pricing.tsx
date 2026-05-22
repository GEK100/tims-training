"use client";

import { motion } from "framer-motion";

const easeOut = [0.16, 1, 0.3, 1] as const;

const pricingItems = [
  {
    name: "One-to-one personal training",
    price: "\u00a345 / hour",
    description: "A single session, paid as you go.",
  },
  {
    name: "Block of ten sessions",
    price: "\u00a3400",
    description: "Saves \u00a350, valid for six months.",
  },
  {
    name: "Couples training",
    price: "\u00a355 / hour + \u00a310 per person",
    description: "For two or more training together.",
  },
  {
    name: "Group circuits",
    price: "\u00a310 / head, minimum 4",
    description: "Outdoors when the weather allows.",
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="bg-cream py-24 md:py-32 lg:py-40"
    >
      <div className="max-w-2xl mx-auto px-6 md:px-12">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [...easeOut] }}
          className="text-xs md:text-sm font-sans font-medium uppercase tracking-[0.2em] text-text-muted mb-12 text-center"
        >
          What it costs to train here
        </motion.p>

        <h2 id="pricing-heading" className="sr-only">
          Pricing
        </h2>

        <div className="space-y-0">
          {pricingItems.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: i * 0.1,
                ease: [...easeOut],
              }}
              className="border-t border-hairline py-6"
            >
              <div className="flex justify-between items-baseline gap-4">
                <span className="text-base md:text-lg font-sans font-normal text-text">
                  {item.name}
                </span>
                <span className="text-3xl md:text-5xl font-serif font-light text-text whitespace-nowrap">
                  {item.price}
                </span>
              </div>
              <p className="mt-2 text-sm font-sans text-text-muted">
                {item.description}
              </p>
            </motion.div>
          ))}
          <div className="border-t border-hairline" />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [...easeOut] }}
          className="mt-12 text-2xl md:text-4xl font-serif italic font-light leading-snug text-center text-text"
        >
          No contracts. No joining fees. Your first session is free.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [...easeOut] }}
          className="mt-10 text-center"
        >
          <a
            href="mailto:hello@timstraining.co.uk?subject=I'd like to book a session"
            className="inline-block bg-moss text-cream px-12 py-4 text-sm font-sans font-medium uppercase tracking-[0.2em] hover:bg-moss-light transition-colors duration-300"
          >
            Book a session
          </a>
        </motion.div>

        <p className="mt-6 text-xs text-text-muted text-center font-sans">
          [PLACEHOLDER: confirm all pricing with Tim before launch]
        </p>
      </div>
    </section>
  );
}
