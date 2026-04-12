"use client";

const BRANDS = [
  "Google", "Microsoft", "Amazon", "Meta", "Apple",
  "Netflix", "Spotify", "Uber", "Airbnb", "Tesla",
];

export function TrustedBySection() {
  const doubled = [...BRANDS, ...BRANDS];

  return (
    <section className="py-10 relative overflow-hidden" style={{ background: "#040408" }}>
      <div className="relative z-10">
        <p className="text-center text-[10px] font-semibold tracking-[0.25em] uppercase text-slate-500 mb-6">
          Trusted by professionals at
        </p>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(90deg, #040408, transparent)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(270deg, #040408, transparent)" }} />

          <div className="flex gap-14 w-max items-center" style={{ animation: "marquee-scroll 25s linear infinite" }}>
            {doubled.map((brand, i) => (
              <span key={i} className="text-[13px] font-medium tracking-wide whitespace-nowrap text-slate-500 hover:text-slate-300 transition-colors duration-300 select-none">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
