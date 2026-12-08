"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Loader2, Mail } from "lucide-react";

const CONTACT_EMAIL = "contactryaddev@gmail.com";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactExperience() {
  const [status, setStatus] = useState<Status>("idle");
  const [notice, setNotice] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("sending");
    setNotice("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          subject: formData.get("subject"),
          message: formData.get("message"),
          website: formData.get("website"),
        }),
      });

      const json = (await res.json().catch(() => ({}))) as { error?: string };

      if (!res.ok) {
        throw new Error(json.error ?? "Une erreur est survenue.");
      }

      form.reset();
      setStatus("success");
      setNotice("Merci ! Votre message a bien été envoyé. Nous revenons vers vous rapidement.");
    } catch (err) {
      setStatus("error");
      setNotice(
        err instanceof Error
          ? err.message
          : "L'envoi a échoué. Vous pouvez aussi nous écrire directement par e-mail.",
      );
    }
  }

  const inputClass =
    "mt-2 w-full rounded-2xl border border-ink/15 bg-cream px-4 py-3 outline-none transition focus:border-blue focus:ring-2 focus:ring-blue/20";

  return (
    <section className="pt-32">
      <div className="mx-auto max-w-[1400px] px-4 pb-24 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[32px] border border-ink/10 bg-paper p-6 sm:p-10 md:p-12">
            <p className="text-xs uppercase tracking-[0.28em] text-ink/45">
              Contact
            </p>
            <h1 className="mt-4 font-display text-5xl leading-[0.98] md:text-7xl">
              Une idée en tête ?
              <span className="text-blue"> Écrivons la suite.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/65">
              Décrivez-nous votre projet, nous vous répondons rapidement.
            </p>

            <form onSubmit={handleSubmit} className="mt-10 space-y-5">
              {/* Honeypot : invisible pour les humains, rempli par les robots */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="contact-website">
                  Ne pas remplir
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </label>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm" htmlFor="contact-name">
                  Nom
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    required
                    className={inputClass}
                  />
                </label>
                <label className="block text-sm" htmlFor="contact-email">
                  E-mail
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className={inputClass}
                  />
                </label>
              </div>

              <label className="block text-sm" htmlFor="contact-subject">
                Sujet
                <input id="contact-subject" name="subject" className={inputClass} />
              </label>

              <label className="block text-sm" htmlFor="contact-message">
                Votre message
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={5}
                  rows={5}
                  className={`${inputClass} resize-y`}
                />
              </label>

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue px-6 py-3 text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === "sending" ? (
                  <>
                    Envoi en cours <Loader2 className="size-4 animate-spin" />
                  </>
                ) : (
                  <>
                    Envoyer le message <ArrowUpRight className="size-4" />
                  </>
                )}
              </button>

              <p
                aria-live="polite"
                className={`min-h-5 text-sm ${
                  status === "success"
                    ? "text-emerald-700"
                    : status === "error"
                      ? "text-red-600"
                      : "text-ink/60"
                }`}
              >
                {notice}
              </p>
            </form>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-4 inline-flex items-center gap-2 text-sm text-ink/65 transition hover:text-blue"
            >
             
            </a>
          </div>

          <div className="relative min-h-[420px] overflow-hidden rounded-[32px] bg-blue lg:min-h-full">
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-cream sm:p-10">
              <p className="text-xs uppercase tracking-[0.25em] text-cream/70">
                Semicolon Studio
              </p>
              <p className="mt-3 max-w-md font-display text-3xl leading-tight md:text-4xl">
                Un échange simple pour lancer un projet solide.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}