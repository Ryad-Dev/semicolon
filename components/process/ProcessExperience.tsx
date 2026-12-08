import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROCESS_STEPS } from "../../lib/content";
import ImageWithFallback from "../ui/ImageWithFallback";

export default function ProcessExperience() {
  return (
    <section className="pt-32">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-ink/40">
              Comment ça marche
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[0.95] md:text-8xl">
              Quatre temps.
              <span className="text-blue"> Zéro improvisation.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink/65">
              Du premier échange à la mise en ligne, chaque étape a un objectif
              clair et un résultat concret.
            </p>
          </div>
          
        </div>

        <div className="mt-20">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.index}
              className="grid items-center gap-8 border-t border-ink/10 py-10 md:grid-cols-12 md:gap-12 md:py-14"
            >
              <div className="overflow-hidden rounded-[24px] bg-paper md:col-span-5">
                <ImageWithFallback
                  src={step.image}
                  alt={`Illustration de l'étape ${step.title}`}
                  className={`aspect-[16/10] w-full ${
                    step.image === "/screenshot1.png"
                      ? "bg-ink object-contain"
                      : "object-cover"
                  }`}
                />
              </div>
              <div className="md:col-span-7">
                <div className="flex items-center gap-4">
                  <span className="font-display text-sm text-blue">
                    {step.index}
                  </span>
                  <span className="h-px w-8 bg-blue/40" />
                  <p className="text-xs uppercase tracking-[0.24em] text-blue">
                    {step.duration}
                  </p>
                </div>
                <h2 className="mt-4 font-display text-4xl md:text-6xl">
                  {step.title}
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/65">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-col gap-4 pb-24 pt-8 sm:flex-row">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-blue px-6 py-3 text-white"
          >
            Parlons de votre projet <ArrowUpRight className="size-4" />
          </Link>
          <Link
            href="/tarifs"
            className="inline-flex items-center justify-center rounded-full border border-ink/15 px-6 py-3"
          >
            Comparer les tarifs
          </Link>
        </div>
      </div>
    </section>
  );
}
