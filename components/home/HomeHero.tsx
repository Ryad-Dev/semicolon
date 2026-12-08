"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const LINE_A = ["On", "construit", "votre", "image"];
const LINE_B = ["sur ", "internet" ];

export default function HomeHero() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;

      /* ---------- Entrée du texte ---------- */

      gsap.from(".hero-word", {
        yPercent: 110,
        rotate: 4,
        duration: 1.15,
        ease: "power4.out",
        stagger: 0.08,
      });

      gsap.from(".hero-meta", {
        opacity: 0,
        y: 24,
        duration: 0.9,
        delay: 0.55,
        ease: "power3.out",
      });

      /* ---------- Orbes d'arrière-plan ---------- */

      gsap.to(".hero-orb", {
        yPercent: 40,
        rotate: 20,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      /* ---------- Fondu du texte au scroll ---------- */

      gsap.to(".hero-copy", {
        yPercent: -12,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <section
      ref={root}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 py-24 sm:px-10"
    >
      {/* Orbes d'arrière-plan (allégées sur mobile) */}
      <div className="hero-orb pointer-events-none absolute -right-24 top-24 size-[60vw] max-w-[540px] rounded-full bg-blue/25 blur-2xl sm:size-[42vw] sm:blur-3xl" />
      <div className="hero-orb pointer-events-none absolute -left-16 bottom-10 hidden size-[30vw] rounded-full bg-ink/10 blur-3xl sm:block" />

      {/* Contenu texte centré */}
      <div className="hero-copy relative mx-auto flex w-full max-w-[1600px] flex-col items-center text-center">
        <p className="hero-meta mb-6 text-[11px] uppercase tracking-[0.28em] text-ink/50 sm:mb-8 sm:text-xs">
          Studio digital — 2026
        </p>

        <h1 className="font-display text-[13vw] leading-[0.92] tracking-[-0.04em] sm:text-[8vw] lg:text-[5.5vw]">
          <span className="block overflow-hidden">
            {LINE_A.map((word) => (
              <span key={word} className="hero-word mr-[0.18em] inline-block">
                {word}
              </span>
            ))}
          </span>
          
          <span className="block overflow-hidden text-blue">
            {LINE_B.map((word) => (
              <span key={word} className="hero-word mr-[0.18em] inline-block">
                {word}
              </span>
            ))}
          </span>
        </h1>

        <p className="hero-meta mx-auto mt-8 max-w-xl text-base leading-relaxed text-ink/70 sm:mt-10 sm:text-lg">
          Sites, produits et plateformes pour startups. Direction artistique
          forte, code strict, rythme de studio.
        </p>
      </div>

      {/* Ancre pour le lien #brief */}
      <div id="brief" className="absolute bottom-0 left-0 h-px w-full" />
    </section>
  );
}