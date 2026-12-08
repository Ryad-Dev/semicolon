"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../../lib/content";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import ImageWithFallback from "../ui/ImageWithFallback";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsExperience() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;

      gsap.from(".proj-head", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      const rows = gsap.utils.toArray<HTMLElement>(".proj-row");
      rows.forEach((row) => {
        const media = row.querySelector(".proj-media");
        const copy = row.querySelector(".proj-copy");

        gsap.from(media, {
          clipPath: "inset(18% 18% 18% 18%)",
          scale: 1.12,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: row,
            start: "top 75%",
          },
        });

        gsap.from(copy, {
          x: 40,
          opacity: 0,
          filter: "blur(10px)",
          duration: 0.9,
          scrollTrigger: {
            trigger: row,
            start: "top 70%",
          },
        });

        if (media) {
          gsap.to(media, {
            yPercent: -8,
            ease: "none",
            scrollTrigger: {
              trigger: row,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      });
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <section ref={root} className="pt-32">
      <div className="proj-head mx-auto max-w-[1600px] px-4 sm:px-8">
        <p className="text-xs uppercase tracking-[0.28em] text-ink/40">Projets</p>
        <h1 className="mt-4 max-w-5xl font-display text-5xl leading-[0.95] md:text-8xl">
          Des produits
          <span className="text-blue"> en ligne.</span>
        </h1>
      </div>

      <div className="mx-auto mt-20 max-w-[1600px] px-4 sm:px-8">
        {PROJECTS.map((project, i) => (
          <article
            key={project.title}
            className="proj-row group grid items-center gap-8 border-t border-ink/10 py-16 md:grid-cols-12 md:gap-12"
          >
            <div className="overflow-hidden rounded-[28px] md:col-span-7">
              <ImageWithFallback
                src={project.image}
                alt={`Aperçu du projet ${project.title}`}
                className={`proj-media h-[42vw] min-h-[240px] w-full transition-transform duration-700 group-hover:scale-[1.03] md:h-[420px] ${
                  project.image === "/screenshot1.png"
                    ? "bg-ink object-contain"
                    : "object-cover"
                }`}
              />
            </div>
            <div className="proj-copy md:col-span-5">
              <p className="font-display text-blue">0{i + 1} — {project.year}</p>
              <h2 className="mt-4 font-display text-4xl md:text-6xl">
                {project.title}
              </h2>
              <p className="mt-4 text-lg text-ink/65">{project.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-ink/15 px-3 py-1 text-xs uppercase tracking-widest text-ink/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 text-sm"
                >
                  Visiter <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
