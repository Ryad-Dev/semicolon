"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { NAV_LINKS } from "../lib/content";
import { cn } from "../lib/utils";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 mix-blend-normal">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8">
        <nav className="mt-4 flex items-center justify-between rounded-full border border-white/40 bg-cream/70 px-4 py-2 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.18),0_4px_10px_-4px_rgba(0,0,0,0.10)] ring-1 ring-inset ring-white/30 backdrop-blur-xl backdrop-saturate-150 sm:px-6">
          <Link
            href="/"
            aria-label="Accueil Semicolon"
            className="font-display text-lg tracking-tight text-ink"
            onClick={() => setOpen(false)}
          >
            Semicolon<span className="text-blue">.</span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm tracking-wide transition-colors",
                    active ? "text-ink" : "text-ink/55 hover:text-ink",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-ink/[0.06]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden rounded-full bg-ink px-4 py-2 text-sm text-cream transition-transform hover:scale-[1.03] md:inline-flex"
            >
              Lancer un projet
            </Link>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-full text-ink md:hidden"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-4 mt-2 rounded-3xl border border-white/40 bg-cream/80 p-4 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.22)] backdrop-blur-xl backdrop-saturate-150 md:hidden"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-lg text-ink"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-full bg-ink px-4 py-3 text-center text-cream"
            >
              Lancer un projet
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}