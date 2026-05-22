"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const easeOut = [0.16, 1, 0.3, 1] as const;

export default function IntroducingTim() {
  return (
    <section
      id="training"
      aria-labelledby="intro-heading"
      className="bg-cream py-24 md:py-32 lg:py-40"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [...easeOut] }}
            className="relative aspect-[4/3] overflow-hidden"
          >
            <Image
              src="/images/tim/coaching-deck.png"
              alt="Tim coaching a client on the outdoor training deck overlooking the Hertfordshire countryside"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>

          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [...easeOut] }}
          >
            <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-[0.2em] text-text-muted mb-6">
              This is where Tim trains people
            </p>

            <h2
              id="intro-heading"
              className="text-4xl md:text-6xl font-serif font-light tracking-tight mb-8 leading-[1.1]"
            >
              Tim Hines runs his training business from the fields of Holwell.
            </h2>

            <div className="space-y-5 text-base md:text-lg font-sans font-normal leading-relaxed text-text-muted">
              <p>
                Tim Hines has been training people in the fields of Holwell for
                [PLACEHOLDER: over X years]. What began as a single outdoor
                training platform has grown into a purpose-built indoor gym and
                outdoor training area set in open countryside two miles from
                Hitchin. The work is one-to-one or in small groups, the
                equipment is what is needed and nothing more, and the
                surroundings are what they have always been: fields, hedgerows,
                and the open Hertfordshire sky.
              </p>
              <p>
                Tim works with clients of every age and ability, from people
                taking their first steps into structured training to athletes
                preparing for competition. Since [PLACEHOLDER: year], he has also
                served as Strength and Conditioning Coach for the Hertfordshire
                Crusaders Rugby League Club.
              </p>
            </div>

            <div className="mt-8 text-sm font-sans text-text-muted leading-relaxed">
              <span>[PLACEHOLDER: Level 3 Personal Training, Level 4 Strength
              &amp; Conditioning, REPs registered, Fully insured]</span>
              <span className="mx-2">&middot;</span>
              <span>
                Strength &amp; Conditioning Coach, Hertfordshire Crusaders Rugby
                League Club
              </span>
              <span className="mx-2">&middot;</span>
              <span>Rated 5.0 on Google</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
