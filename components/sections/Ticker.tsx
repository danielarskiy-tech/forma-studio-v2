export function Ticker() {
  const items = [
    "Brand Identity",
    "Web Design",
    "Digital Strategy",
    "Motion & Interaction",
    "Creative Direction",
  ];

  const repeated = [...items, ...items];

  return (
    <div className="bg-neutral-900 py-3.5 overflow-hidden whitespace-nowrap">
      <div className="flex gap-10 animate-[ticker_28s_linear_infinite]">
        {repeated.map((item, i) => (
          <span key={i} className="flex items-center gap-10 shrink-0">
            <span className="text-[0.65rem] font-medium tracking-[0.18em] uppercase text-white/70">
              {item}
            </span>
            <span className="text-white/25 text-[0.65rem]">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
