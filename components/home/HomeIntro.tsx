"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
 
  { value: "7j", label: "cycle minimal" },
  { value: "4", label: "étapes claires" },
];

export default function HomeIntro() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;

      gsap.from(".intro-line", {
        y: 80,
        opacity: 0,
        filter: "blur(12px)",
        stagger: 0.12,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root.current,
          start: "top 75%",
        },
      });

      gsap.from(".intro-stat", {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".intro-stats",
          start: "top 80%",
        },
      });
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <section ref={root} className="mx-auto max-w-[1600px] px-4 py-24 sm:px-8 md:py-36">
      <p className="intro-line text-xs uppercase tracking-[0.28em] text-ink/40">
        Le studio
      </p>
      <h2 className="intro-line mt-6 max-w-5xl font-display text-4xl leading-[1.05] tracking-tight md:text-7xl">
        Une pause. Puis le produit.
        <span className="text-blue"> Pas un template.</span>
      </h2>
      <p className="intro-line mt-8 max-w-2xl text-lg text-ink/65">
        Semicolon conçoit des expériences web premium : typographie
        monumentale, motion au scroll, et un livrable prêt à convertir.
      </p>

      <div className="intro-stats mt-16 grid gap-6 border-t border-ink/10 pt-10 md:grid-cols-2">
        {STATS.map((stat) => (
          <div key={stat.label} className="intro-stat">
            <p className="font-display text-5xl md:text-6xl">{stat.value}</p>
            <p className="mt-2 text-sm uppercase tracking-[0.18em] text-ink/45">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
