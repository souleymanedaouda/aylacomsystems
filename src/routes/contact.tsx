import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Ayla Coms & Systems" },
      { name: "description", content: "Contactez Ayla Coms & Systems à Niamey, Niger. +227 80 84 66 66 — contact@aylacomssystems.com" },
      { property: "og:title", content: "Contact — Ayla Coms & Systems" },
      { property: "og:description", content: "Discutons de votre projet — devis sous 24h." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <section className="relative bg-gradient-hero text-white py-20 overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full glass-dark border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">Contact</span>
          <h1 className="mt-4 text-4xl md:text-6xl font-bold">Parlons de <span className="text-brand-green-soft">votre projet</span></h1>
          <p className="mt-4 text-white/80 max-w-2xl mx-auto">Une question, un projet, un devis ? Notre équipe vous répond sous 24h.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid lg:grid-cols-3 gap-6 mb-12">
          {[
            { i: Phone, t: "Téléphone", v: "+227 80 84 66 66", href: "tel:+22780846666" },
            { i: Mail, t: "Email", v: "contact@aylacomssystems.com", href: "mailto:contact@aylacomssystems.com" },
            { i: MapPin, t: "Adresse", v: "Niamey – Niger", href: "#map" },
          ].map((c, i) => (
            <Reveal key={c.t} delay={i * 80}>
              <a href={c.href} className="block rounded-3xl bg-card border border-border/60 p-7 hover-lift h-full">
                <div className="h-12 w-12 rounded-xl bg-gradient-brand text-white grid place-items-center"><c.i className="h-6 w-6" /></div>
                <div className="mt-4 text-sm uppercase tracking-wider text-muted-foreground">{c.t}</div>
                <div className="mt-1 font-bold text-lg">{c.v}</div>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid lg:grid-cols-5 gap-8">
          <Reveal className="lg:col-span-3">
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="rounded-3xl bg-card border border-border/60 p-8 shadow-soft space-y-5"
            >
              <h2 className="text-2xl font-bold">Envoyez-nous un message</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Nom complet" name="name" required />
                <Field label="Email" name="email" type="email" required />
                <Field label="Téléphone" name="phone" />
                <Field label="Société" name="company" />
              </div>
              <Field label="Sujet" name="subject" required />
              <div>
                <label className="text-sm font-semibold">Message</label>
                <textarea required rows={5} className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
              <button type="submit" disabled={sent}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 font-semibold text-primary-foreground shadow-soft hover:shadow-glow transition disabled:opacity-70">
                {sent ? (<><CheckCircle2 className="h-4 w-4" /> Message envoyé !</>) : (<><Send className="h-4 w-4" /> Envoyer le message</>)}
              </button>
            </form>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-2">
            <div className="rounded-3xl overflow-hidden shadow-soft border border-border/60 h-full flex flex-col">
              <iframe
                id="map"
                title="Carte Niamey"
                src="https://www.openstreetmap.org/export/embed.html?bbox=2.07%2C13.48%2C2.18%2C13.55&amp;layer=mapnik&amp;marker=13.512%2C2.112"
                className="w-full h-72"
                loading="lazy"
              />
              <div className="p-6 bg-gradient-hero text-white flex-1">
                <h3 className="font-bold text-lg">Contact rapide</h3>
                <a href="https://wa.me/22780846666" target="_blank" rel="noreferrer" className="mt-4 flex items-center gap-3 rounded-2xl bg-[#25D366] text-white p-4 hover:scale-[1.02] transition">
                  <MessageCircle className="h-6 w-6" />
                  <div>
                    <div className="text-xs uppercase tracking-wider opacity-80">WhatsApp</div>
                    <div className="font-semibold">+227 80 84 66 66</div>
                  </div>
                </a>
                <div className="mt-6">
                  <div className="text-xs uppercase tracking-wider text-brand-green-soft">Scannez-moi</div>
                  <div className="mt-2 inline-block rounded-xl bg-white p-3">
                    <img alt="QR contact" width={120} height={120}
                      src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=tel:+22780846666" />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="text-sm font-semibold" htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} required={required}
        className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
    </div>
  );
}
