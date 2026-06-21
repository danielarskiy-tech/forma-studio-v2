"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    title: "Vault — Finance Platform",
    tags: "Brand Identity · Web Design · Motion",
    img: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&q=80",
  },
  {
    title: "Celeste — Wellness Brand",
    tags: "Creative Direction · Web Design",
    img: "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?w=800&q=80",
  },
  {
    title: "Lumen — SaaS Startup",
    tags: "Digital Strategy · Brand · Web",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
  },
];

export function Work() {
  return (
    <section id="work" className="bg-neutral-900 py-36">
      <div className="max-w-6xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-[0.68rem] font-medium tracking-[0.2em] uppercase text-white/40 mb-3">
            Selected work
          </p>
          <h2 className="font-[family-name:var(--font-fraunces)] text-5xl md:text-6xl font-light text-white leading-[1.05] tracking-tight">
            Recent<br />
            <em className="italic text-white/60">projects.</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.a
              key={p.title}
              href="#"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group block"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-neutral-800 mb-5">
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  className="object-cover brightness-75 group-hover:brightness-50 group-hover:scale-105 transition-all duration-700"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 flex items-end justify-between p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-[0.65rem] font-medium tracking-widest uppercase text-white/80 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full">
                    View project
                  </span>
                  <span className="text-white text-2xl">↗</span>
                </div>
              </div>
              <h3 className="font-[family-name:var(--font-fraunces)] text-base font-light text-white/90 mb-1">
                {p.title}
              </h3>
              <p className="text-[0.78rem] text-white/35 font-light">{p.tags}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
