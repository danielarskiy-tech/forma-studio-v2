"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Services", "Work", "About", "Contact"];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-4 bg-white/88 backdrop-blur-xl border-b border-black/6"
          : "py-7"
      }`}
    >
      <div className="max-w-6xl mx-auto px-8 flex items-center">
        <a
          href="#"
          className="font-[family-name:var(--font-fraunces)] text-lg font-light tracking-[0.2em] text-neutral-900"
        >
          FORMA
        </a>

        <ul className="hidden md:flex gap-10 mx-auto list-none">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className="text-[0.78rem] tracking-wide text-neutral-500 hover:text-neutral-900 transition-colors"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:block text-[0.78rem] font-medium px-5 py-2 rounded-full border border-black/10 text-neutral-900 hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-all"
        >
          Start a project
        </a>

        <button
          className="md:hidden ml-auto text-neutral-900"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white/97 backdrop-blur-xl border-t border-black/6 px-8 py-6 flex flex-col gap-5">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-neutral-500 hover:text-neutral-900 transition-colors"
              onClick={() => setOpen(false)}
            >
              {l}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
