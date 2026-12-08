import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

type Payload = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // honeypot anti-spam
};

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export async function POST(req: Request) {
  const data = (await req.json().catch(() => null)) as Payload | null;

  if (!data) {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  // Si le champ caché est rempli, c'est un robot : on répond OK sans rien envoyer
  if (data.website) {
    return NextResponse.json({ ok: true });
  }

  const name = (data.name ?? "").trim();
  const email = (data.email ?? "").trim();
  const subject = (data.subject ?? "").trim();
  const message = (data.message ?? "").trim();

  if (!name || !isEmail(email) || message.length < 5) {
    return NextResponse.json(
      { error: "Vérifiez les champs du formulaire." },
      { status: 400 },
    );
  }

  const to = process.env.CONTACT_TO_EMAIL;
  if (!process.env.RESEND_API_KEY || !to) {
    console.error("RESEND_API_KEY ou CONTACT_TO_EMAIL manquant");
    return NextResponse.json(
      { error: "Service d'envoi non configuré." },
      { status: 500 },
    );
  }

  const { error } = await resend.emails.send({
    from: "Semicolon <onboarding@resend.dev>",
    to,
    replyTo: email,
    subject: subject || "Demande de projet Semicolon",
    text: `Nom : ${name}\nE-mail : ${email}\n\n${message}`,
  });

  if (error) {
    console.error(error);
    return NextResponse.json(
      { error: "L'envoi a échoué. Réessayez dans un instant." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}