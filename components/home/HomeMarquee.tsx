"use client";

const ITEMS = [
  "Next.js",
  "Direction artistique",
  "SaaS",
  "Motion",
  "Startups",
  "Design systems",
  "Performance",
  "Lancement",
  "Landing pages",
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
