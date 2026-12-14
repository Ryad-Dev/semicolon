"use client";

const ITEMS = [
  "SaaS",
  "Startups",
  "Landing pages",
  "E-commerce",
  "Applications mobiles",
  "Sites vitrines",
  "Web apps",
  "Design systems",
  "Performance",
  "Lancement",
];

export default function HomeMarquee() {
  return (
    <section className="border-y border-ink/10 bg-ink py-5 text-cream">
      <div className="marquee-track flex w-max gap-12">
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-12 font-display text-3xl uppercase tracking-tight md:text-5xl"
          >
            {item}
            <span className="text-blue">;</span>
          </span>
        ))}
      </div>
    </section>
  );
}
