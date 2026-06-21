export function Footer() {
  const cols = [
    {
      heading: "Studio",
      links: ["Services", "Work", "About", "Contact"],
      hrefs: ["#services", "#work", "#about", "#contact"],
    },
    {
      heading: "Services",
      links: ["Brand Identity", "Web Design", "Creative Direction", "Digital Strategy"],
      hrefs: ["#services", "#services", "#services", "#services"],
    },
    {
      heading: "Elsewhere",
      links: ["Instagram", "LinkedIn", "Dribbble", "Twitter / X"],
      hrefs: ["#", "#", "#", "#"],
    },
  ];

  return (
    <footer className="bg-neutral-950 border-t border-white/6 pt-20 pb-10">
      <div className="max-w-6xl mx-auto px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div>
            <p className="font-[family-name:var(--font-fraunces)] text-lg font-light tracking-[0.2em] text-white mb-4">
              FORMA
            </p>
            <p className="text-[0.85rem] text-white/30 font-light leading-relaxed">
              A digital studio for brands
              <br />
              that intend to lead.
            </p>
          </div>
          {cols.map((col) => (
            <div key={col.heading} className="flex flex-col gap-3">
              <strong className="text-[0.65rem] tracking-[0.2em] uppercase text-white/35 font-normal mb-1">
                {col.heading}
              </strong>
              {col.links.map((link, i) => (
                <a
                  key={link}
                  href={col.hrefs[i]}
                  className="text-[0.85rem] text-white/50 font-light hover:text-white/90 transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/6 gap-3">
          <span className="text-[0.72rem] text-white/20">
            © 2024 FORMA Studio. All rights reserved.
          </span>
          <span className="text-[0.72rem] text-white/20">Built with precision.</span>
        </div>
      </div>
    </footer>
  );
}
