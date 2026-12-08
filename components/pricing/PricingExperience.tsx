"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Check, ArrowUpRight } from "lucide-react";
import { PLANS } from "../../lib/content";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { cn } from "../../lib/utils";
import ImageWithFallback from "../ui/ImageWithFallback";

export default function PricingExperience() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from(".price-head", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <section ref={root} className="overflow-hidden pt-32">
      <div className="price-head mx-auto grid max-w-[1600px] items-end gap-8 px-4 sm:px-8 lg:grid-cols-[1fr_0.85fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-ink/40">Tarifs</p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[0.95] md:text-8xl">
            Trois cadences.
            <span className="text-blue"> Un seul standard.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink/60">
            Des formules claires, adaptées à chaque étape de votre projet.
          </p>
        </div>
     
      </div>

      <div className="mx-auto mt-16 grid max-w-[1600px] gap-6 px-4 pb-24 sm:px-8 md:grid-cols-2 xl:grid-cols-2">
        {PLANS.map((plan) => (
          <article
            key={plan.name}
            className={cn(
              "flex flex-col rounded-[32px] border p-8 md:min-h-[640px] md:p-10",
              plan.popular
                ? "border-blue bg-ink text-cream"
                : "border-ink/10 bg-paper text-ink",
            )}
          >
            <div className="flex items-start justify-between">
              <span className="font-display text-sm text-blue">{plan.index}</span>
              {plan.popular && (
                <span className="rounded-full bg-blue px-3 py-1 text-xs uppercase tracking-widest text-white">
                  Populaire
                </span>
              )}
            </div>
            <h2 className="mt-8 font-display text-5xl md:text-6xl">{plan.name}</h2>
            <p className="mt-4 text-3xl">
              {plan.price}
              {plan.cadence ? (
                <span className="ml-2 text-base opacity-50">/ {plan.cadence}</span>
              ) : null}
            </p>
            <p className={cn("mt-4", plan.popular ? "text-cream/70" : "text-ink/60")}>
              {plan.description}
            </p>
            <ul className="mt-8 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <Check className="mt-0.5 size-4 shrink-0 text-blue" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className={cn(
                "mt-10 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm transition-transform hover:scale-[1.03]",
                plan.popular ? "bg-blue text-white" : "bg-ink text-cream",
              )}
            >
             Nous contacter
              <ArrowUpRight className="size-4" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
