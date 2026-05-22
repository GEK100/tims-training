import { Suspense } from "react";
import Image from "next/image";
import WeatherWidget from "@/components/WeatherWidget";

export default function Footer() {
  return (
    <footer
      id="contact"
      aria-label="Contact and footer"
      className="relative w-full"
    >
      {/* Background image with dark overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero/dusk-frosty-fields.png"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 py-24 md:py-32 lg:py-40">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            {/* Column 1 — Place */}
            <div>
              <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-[0.2em] text-cream/60 mb-4">
                Tim&apos;s Training
              </p>
              <p className="text-cream font-sans text-base leading-relaxed">
                Holwell, Hertfordshire
                <br />
                SG5 3SH
              </p>
              <Suspense fallback={null}>
                <WeatherWidget />
              </Suspense>
            </div>

            {/* Column 2 — Contact */}
            <div>
              <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-[0.2em] text-cream/60 mb-4">
                Get in touch
              </p>
              <div className="space-y-2 text-cream font-sans text-base">
                <p>
                  <a
                    href="mailto:hello@timstraining.co.uk"
                    className="hover:text-cream/80 transition-colors duration-300"
                  >
                    hello@timstraining.co.uk
                  </a>
                </p>
                <p>
                  <a
                    href="tel:07855527831"
                    className="hover:text-cream/80 transition-colors duration-300"
                  >
                    07855 527831
                  </a>
                </p>
                <p className="mt-4 text-sm text-cream/70">
                  Instagram:{" "}
                  <a
                    href="https://instagram.com/timsptholwell"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-cream transition-colors duration-300"
                  >
                    @timsptholwell
                  </a>
                </p>
                <p className="text-sm text-cream/70">
                  Facebook:{" "}
                  <a
                    href="https://facebook.com/timsptholwell"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-cream transition-colors duration-300"
                  >
                    timsptholwell
                  </a>
                </p>
              </div>
            </div>

            {/* Column 3 — When */}
            <div>
              <p className="text-xs md:text-sm font-sans font-medium uppercase tracking-[0.2em] text-cream/60 mb-4">
                Session times
              </p>
              <div className="space-y-2 text-cream font-sans text-base">
                <p>Weekdays: 6am &ndash; 9pm</p>
                <p>Saturdays: 8am &ndash; 2pm</p>
                <p>Sundays: by arrangement</p>
              </div>
              <p className="mt-3 text-xs text-cream/50 font-sans">
                [PLACEHOLDER: confirm with Tim]
              </p>
            </div>
          </div>

          {/* Bottom rule and copyright */}
          <div className="mt-16 pt-6 border-t border-cream/20">
            <p className="text-xs font-mono tracking-wide text-cream/50">
              &copy; 2026 Tim&apos;s Training. Holwell, Hertfordshire.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
