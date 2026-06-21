"use client";

import { motion } from "framer-motion";

export function Testimonial() {
  return (
    <section className="bg-neutral-50 border-y border-black/8 py-36">
      <div className="max-w-6xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="font-[family-name:var(--font-fraunces)] text-8xl font-extralight text-neutral-300 leading-none mb-6">
            "
          </div>
          <blockquote className="font-[family-name:var(--font-fraunces)] text-2xl md:text-3xl font-light italic text-neutral-800 leading-relaxed mb-8">
            FORMA didn't just design our website — they rebuilt how we
            communicate who we are. Every person who lands on it now understands
            us in 10 seconds.
          </blockquote>
          <cite className="not-italic flex flex-col items-center gap-1">
            <strong className="text-[0.9rem] font-medium text-neutral-900">
              Sophie Laurent
            </strong>
            <span className="text-[0.75rem] text-neutral-400">
              Co-founder, Celeste
            </span>
          </cite>
        </motion.div>
      </div>
    </section>
  );
}
