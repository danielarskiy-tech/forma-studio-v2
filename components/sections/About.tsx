"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function Counter({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target]);

  return <span ref={ref}>{count}</span>;
}

const stats = [
  { value: 84, label: "Projects delivered" },
  { value: 47, label: "Clients worldwide" },
  { value: 12, label: "Industry awards" },
  { value: 6,  label: "People on the team" },
];

export function About() {
  return (
    <section id="about" className="bg-white py-36">
      <div className="max-w-6xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[0.68rem] font-medium tracking-[0.2em] uppercase text-neutral-400 mb-4">
              About FORMA
            </p>
            <h2 className="font-[family-name:var(--font-fraunces)] text-5xl font-light leading-[1.05] tracking-tight mb-6">
              Small studio.<br />
              <em className="italic">Outsized work.</em>
            </h2>
            <p className="text-neutral-500 font-light leading-relaxed mb-4">
              We are a boutique digital studio built around a single principle: precision over volume. We take fewer projects, go deeper, and deliver work our clients have never had to explain to anyone.
            </p>
            <p className="text-neutral-500 font-light leading-relaxed mb-8">
              Founded in 2019 by a team of designers who left large agencies to do better work, we've stayed deliberately small — six people, no growth targets, no junior work handed off without oversight.
            </p>
            <a
              href="#contact"
              className="text-[0.82rem] font-medium text-neutral-900 border-b border-neutral-900 pb-px inline-block hover:tracking-wider transition-all"
            >
              Work with us →
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="grid grid-cols-2 gap-px bg-black/8 border border-black/8"
          >
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`p-10 flex flex-col gap-1.5 ${i % 2 === 1 ? "bg-neutral-50" : "bg-white"}`}
              >
                <span className="font-[family-name:var(--font-fraunces)] text-5xl font-extralight text-neutral-900 leading-none tracking-tight">
                  <Counter target={s.value} />
                </span>
                <span className="text-[0.72rem] text-neutral-500 tracking-wide">
                  {s.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
