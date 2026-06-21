"use client";

import { motion } from "framer-motion";
import { Globe, Monitor, PenLine, TrendingUp } from "lucide-react";
import { FloatingPathsBg } from "@/components/ui/floating-paths-bg";

const services = [
  {
    icon: Globe,
    title: "Brand Identity",
    desc: "Visual systems that hold together across every surface — logo, type, colour, motion. Built to last and impossible to ignore.",
    cta: "Get in touch →",
  },
  {
    icon: Monitor,
    title: "Web Design",
    desc: "Websites that convert because they communicate clearly. We design for the person arriving, not the client approving.",
    cta: "Get in touch →",
  },
  {
    icon: PenLine,
    title: "Creative Direction",
    desc: "Strategic guidance for campaigns, product launches, and visual pivots. We help you see clearly and move decisively.",
    cta: "Get in touch →",
  },
  {
    icon: TrendingUp,
    title: "Digital Strategy",
    desc: "Positioning, architecture, audience mapping. Before we design a pixel, we understand where you need to be.",
    cta: "Get in touch →",
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-36 bg-white overflow-hidden">
      {/* Ghost paths in background */}
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none">
        <FloatingPathsBg position={1} count={20} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-[0.68rem] font-medium tracking-[0.2em] uppercase text-neutral-400 mb-3">
            What we do
          </p>
          <h2 className="font-[family-name:var(--font-fraunces)] text-5xl md:text-6xl font-light leading-[1.05] tracking-tight">
            Four disciplines.<br />
            <em className="italic">One vision.</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-black/8 border border-black/8">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group bg-white hover:bg-neutral-50 transition-colors p-12 flex flex-col gap-4"
            >
              <s.icon
                size={22}
                className="text-neutral-400 group-hover:text-neutral-700 transition-colors mb-2"
                strokeWidth={1.2}
              />
              <h3 className="font-[family-name:var(--font-fraunces)] text-xl font-light text-neutral-900">
                {s.title}
              </h3>
              <p className="text-[0.9rem] text-neutral-500 font-light leading-relaxed flex-1">
                {s.desc}
              </p>
              <a
                href="#contact"
                className="text-[0.78rem] font-medium text-neutral-900 mt-2 inline-block tracking-wide group-hover:tracking-wider transition-all"
              >
                {s.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
