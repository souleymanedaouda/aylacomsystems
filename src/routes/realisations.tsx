import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { X } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeader } from "@/components/site/SectionHeader";
import office from "@/assets/office.jpg";
import training from "@/assets/training.jpg";
import install from "@/assets/install.jpg";
import protectImg from "@/assets/protect.jpg";
import grow from "@/assets/grow.jpg";
import merch from "@/assets/merch.jpg";
import monitoring from "@/assets/monitoring.jpg";
import cyber from "@/assets/cyber.jpg";
import connect from "@/assets/connect.jpg";

export const Route = createFileRoute("/realisations")({
  head: () => ({
    meta: [
      { title: "Réalisations & Galerie — Ayla Coms & Systems" },
      { name: "description", content: "Découvrez nos installations, notre local, nos formations et nos réalisations clients." },
      { property: "og:title", content: "Nos réalisations — Ayla Coms & Systems" },
      { property: "og:description", content: "Local, installations, formations et créations." },
    ],
  }),
  component: Gallery,
});

const ITEMS = [
  { src: office, cat: "Local", h: "tall", title: "Open space" },
  { src: install, cat: "Installations", h: "med", title: "Installation antenne" },
  { src: training, cat: "Formation", h: "tall", title: "Salle de formation" },
  { src: protectImg, cat: "Sécurité", h: "med", title: "CCTV professionnel" },
  { src: monitoring, cat: "Sécurité", h: "tall", title: "Centre de monitoring" },
  { src: grow, cat: "Branding", h: "med", title: "Impression grand format" },
  { src: merch, cat: "Branding", h: "med", title: "Objets personnalisés" },
  { src: cyber, cat: "Sécurité", h: "med", title: "Cybersécurité" },
  { src: connect, cat: "Installations", h: "tall", title: "Antenne télécom" },
];

const CATS = ["Tout", "Local", "Installations", "Sécurité", "Formation", "Branding"] as const;

function Gallery() {
  const [filter, setFilter] = useState<(typeof CATS)[number]>("Tout");
  const [open, setOpen] = useState<number | null>(null);
  const filtered = ITEMS.filter((i) => filter === "Tout" || i.cat === filter);

  return (
    <>
      <section className="relative bg-gradient-hero text-white py-20 overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full glass-dark border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">Galerie</span>
          <h1 className="mt-4 text-4xl md:text-6xl font-bold">Nos <span className="text-brand-green-soft">réalisations</span></h1>
          <p className="mt-4 text-white/80 max-w-2xl mx-auto">Plongez dans l'univers Ayla — local, terrain, formations et créations.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {CATS.map((c) => (
              <button key={c} onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  filter === c ? "bg-gradient-brand text-primary-foreground shadow-soft" : "bg-secondary text-foreground/70 hover:bg-secondary/80"
                }`}>{c}</button>
            ))}
          </div>
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [&>*]:mb-4">
            {filtered.map((it, i) => (
              <Reveal key={it.title + i} delay={i * 40}>
                <button onClick={() => setOpen(i)} className="group relative block w-full overflow-hidden rounded-2xl break-inside-avoid">
                  <img src={it.src} alt={it.title} loading="lazy"
                    className={`w-full ${it.h === "tall" ? "aspect-[3/4]" : "aspect-square"} object-cover transition-transform duration-700 group-hover:scale-110`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-3 left-3 right-3 text-left text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="text-xs uppercase tracking-wider text-brand-green-soft">{it.cat}</div>
                    <div className="font-semibold">{it.title}</div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {open !== null && (
        <div onClick={() => setOpen(null)} className="fixed inset-0 z-[60] bg-black/90 backdrop-blur grid place-items-center p-4 animate-fade-in">
          <button aria-label="Fermer" className="absolute top-4 right-4 h-10 w-10 grid place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"><X /></button>
          <img src={filtered[open].src} alt={filtered[open].title} className="max-h-[85vh] max-w-[90vw] rounded-2xl shadow-elev" />
        </div>
      )}
    </>
  );
}
