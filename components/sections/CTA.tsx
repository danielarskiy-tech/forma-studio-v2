"use client";

import { motion } from "framer-motion";
import { FloatingPathsBg } from "@/components/ui/floating-paths-bg";
import { Button } from "@/components/ui/button";

export function CTA() {
  const words = "Start Here".split(" ");

  return (
    <section
      id="contact"
      className="relative min-h-screen bg-neutral-950 flex items-center justify-center overflow-hidden"
    >
      {/* White paths on dark background — same animation, inverted context */}
      <div className="absolute inset-0 text-white">
        <FloatingPathsBg position={1} count={36} />
      </div>
      <div className="absolute inset-0 text-white">
        <FloatingPathsBg position={-1} count={36} />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[0.68rem] font-medium tracking-[0.2em] uppercase text-white/40 mb-6"
        >
          Let's build together
        </motion.p>

        <h2 className="font-[family-name:var(--font-fraunces)] text-[clamp(4rem,10vw,9rem)] font-extralight leading-[0.95] tracking-tight mb-8">
          {words.map((word, wi) => (
            <span key={wi} className="inline-block mr-6 last:mr-0">
              {word.split("").map((letter, li) => (
                <motion.span
                  key={`${wi}-${li}`}
                  initial={{ y: 80, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: wi * 0.1 + li * 0.035,
                    type: "spring",
                    stiffness: 150,
                    damping: 25,
                  }}
                  className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60"
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          ))}
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-white/45 text-base font-light mb-10"
        >
          We take 4–6 new projects per year. Tell us what you're building.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="inline-block group relative bg-gradient-to-b from-white/10 to-black/10 p-px rounded-2xl backdrop-blur-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
        >
          <Button
            variant="ghost"
            className="rounded-[1.15rem] px-8 py-6 text-base font-medium backdrop-blur-md bg-white/8 hover:bg-white/15 text-white transition-all duration-300 group-hover:-translate-y-0.5 border border-white/10"
            onClick={() => (window.location.href = "mailto:hello@formastudio.co")}
          >
            <span className="opacity-90 group-hover:opacity-100 transition-opacity">
              hello@formastudio.co
            </span>
            <span className="ml-3 opacity-60 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all duration-300">
              →
            </span>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
