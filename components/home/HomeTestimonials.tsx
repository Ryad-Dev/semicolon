"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { TESTIMONIALS } from "../../lib/content";
import { useReducedMotion } from "../../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export default function HomeTestimonials() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".t-card");
        gsap.set(cards, { y: (i) => i * 28, rotate: (i) => (i - 1.5) * 1.6 });

        gsap.to(cards, {
          y: 0,
          rotate: 0,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top 18%",
            end: "+=140%",
            pin: true,
            scrub: 0.8,
          },
        });
      });

      mm.add("(max-width: 767px)", () => {
        gsap.from(".t-card", {
          y: 48,
          opacity: 0,
          stagger: 0.12,
          duration: 0.7,
          scrollTrigger: {
            trigger: root.current,
            start: "top 80%",
          },
        });
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <section ref={root} className="relative bg-paper py-20 md:min-h-[120vh] md:py-28">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-ink/40">
              Avis clients
            </p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl">
              Ils ont lancé.
              <br />
              On a tenu le rythme.
            </h2>
          </div>
          <p className="max-w-sm text-ink/60">
            Quatre collaborations. Quatre produits en production. La preuve
            reste sur l&apos;accueil.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {TESTIMONIALS.map((item, i) => (
            <article
              key={item.name}
              className="t-card rounded-[28px] border border-ink/10 bg-cream p-7 shadow-[0_20px_50px_-32px_rgba(17,17,16,0.5)] md:p-10"
            >
              <p className="font-display text-2xl leading-snug text-ink md:text-3xl">
                “{item.content}”
              </p>
              <div className="mt-8 flex items-center justify-between border-t border-ink/10 pt-6 text-sm">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-ink/50">
                    {item.role}, {item.company}
                  </p>
                </div>
                <span className="font-display text-blue">0{i + 1}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
