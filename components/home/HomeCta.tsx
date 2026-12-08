"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export default function HomeCta() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from(".cta-scale", {
        scale: 0.92,
        opacity: 0.4,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top 80%",
          end: "top 30%",
          scrub: true,
        },
      });
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <section ref={root} className="px-4 py-16 sm:px-8 md:py-28">
      <div className="cta-scale mx-auto max-w-[1600px] overflow-hidden rounded-[36px] bg-ink px-6 py-16 text-cream md:px-16 md:py-24">
        <p className="text-xs uppercase tracking-[0.28em] text-cream/40">
          Prochaine étape
        </p>
        <h2 className="mt-6 max-w-4xl font-display text-4xl leading-[1.05] md:text-7xl">
          Tarifs, projets, méthode.
          <span className="text-blue"> Choisissez le fil.</span>
        </h2>
        <div className="mt-12 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/tarifs"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-6 py-3 text-ink transition-transform hover:scale-[1.03]"
          >
            Voir les tarifs <ArrowUpRight className="size-4" />
          </Link>
          <Link
            href="/projets"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/20 px-6 py-3 text-cream transition-colors hover:border-blue hover:text-blue"
          >
            Voir les projets
          </Link>
        </div>
      </div>
    </section>
  );
}
