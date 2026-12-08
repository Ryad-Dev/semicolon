"use client";

import Link from "next/link";
import { NAV_LINKS } from "../lib/content";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-ink/10 bg-ink text-cream">
      <div className="pointer-events-none absolute -right-24 -top-24 font-display text-[28vw] leading-none text-cream/[0.04]">
        ;
      </div>
      <div className="mx-auto grid max-w-[1600px] gap-12 px-4 py-16 sm:px-8 md:grid-cols-12 md:py-24">
        <div className="md:col-span-6">
          <p className="font-display text-4xl md:text-6xl">
            Semicolon<span className="text-blue">.</span>
          </p>
          <p className="mt-6 max-w-md text-cream/70">
            Studio digital pour startups ambitieuses. On transforme une pause
            stratégique en produit en ligne.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-cream/40">
            Navigation
          </p>
          <ul className="space-y-2">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-cream/80 transition-colors hover:text-blue"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-cream/40">
            Légal
          </p>
          <ul className="space-y-2 text-cream/80">
            <li>Sécurité & confidentialité</li>
            <li>Conditions d&apos;utilisation</li>
            <li>Mentions légales</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1600px] items-center justify-between border-t border-cream/10 px-4 py-6 text-sm text-cream/40 sm:px-8">
        <span>© 2026 Semicolon.</span>
        <span>Paris — Remote</span>
      </div>
    </footer>
  );
}
