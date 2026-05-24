import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Award, ShieldCheck, Lock, Headphones, Zap, Heart, Target, Eye } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeader } from "@/components/site/SectionHeader";
import office from "@/assets/office.jpg";
import training from "@/assets/training.jpg";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos — Ayla Coms & Systems" },
      { name: "description", content: "Notre histoire, notre vision et nos valeurs : connecter, protéger, faire grandir." },
      { property: "og:title", content: "À propos — Ayla Coms & Systems" },
      { property: "og:description", content: "Histoire, vision, mission et valeurs d'Ayla Coms & Systems." },
    ],
  }),
  component: About,
});

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const dur = 1500, t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - t0) / dur, 1);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function About() {
  return (
    <>
      <section className="relative bg-gradient-hero text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full glass-dark border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">À propos</span>
            <h1 className="mt-4 text-4xl md:text-6xl font-bold">L'expertise <span className="text-brand-green-soft">tech</span> au service du Niger.</h1>
            <p className="mt-5 text-white/80 text-lg">Depuis nos débuts, Ayla Coms & Systems accompagne entreprises, institutions et particuliers dans leur transformation numérique avec des solutions complètes et durables.</p>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-mix rounded-3xl blur-2xl opacity-40" />
            <img src={office} alt="Bureau Ayla" className="relative rounded-3xl shadow-elev w-full" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          {[
            { i: Eye, t: "Vision", d: "Devenir le partenaire technologique de référence en Afrique de l'Ouest." },
            { i: Target, t: "Mission", d: "Apporter à chaque client des solutions performantes, sûres et adaptées à ses ambitions." },
            { i: Heart, t: "Valeurs", d: "Excellence, intégrité, proximité et innovation au cœur de tout ce que nous faisons." },
          ].map((b, i) => (
            <Reveal key={b.t} delay={i * 100}>
              <div className="rounded-3xl bg-card border border-border/60 p-8 hover-lift h-full">
                <div className="h-12 w-12 rounded-xl bg-gradient-brand text-white grid place-items-center"><b.i className="h-6 w-6" /></div>
                <h3 className="mt-4 text-xl font-bold">{b.t}</h3>
                <p className="mt-2 text-muted-foreground">{b.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20 bg-gradient-hero text-white relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[{n:500,s:"+", l:"Clients satisfaits"}, {n:800,s:"+", l:"Projets réalisés"}, {n:250,s:"+", l:"Sites installés"}, {n:150,s:"+", l:"Formations dispensées"}].map((s) => (
              <div key={s.l}>
                <div className="text-4xl md:text-5xl font-bold text-brand-green-soft"><Counter to={s.n} suffix={s.s} /></div>
                <div className="mt-2 text-sm text-white/75">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader eyebrow="Pourquoi nous" title={<>Pourquoi choisir <span className="text-gradient-brand">Ayla</span></>} />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { i: Zap, t: "Solutions sur mesure", d: "Chaque projet est unique." },
              { i: Award, t: "Expertise qualifiée", d: "Équipes certifiées." },
              { i: ShieldCheck, t: "Fiabilité", d: "Solutions performantes." },
              { i: Lock, t: "Sécurité", d: "Vos données protégées." },
              { i: Headphones, t: "Support réactif", d: "Disponibles à vos côtés." },
              { i: Heart, t: "Satisfaction garantie", d: "Engagement résultats." },
              { i: Target, t: "Intervention rapide", d: "En 24h sur Niamey." },
              { i: Eye, t: "Accompagnement", d: "Personnalisé et durable." },
            ].map((b, i) => (
              <Reveal key={b.t} delay={i * 50}>
                <div className="group rounded-2xl bg-card border border-border/60 p-6 hover-lift h-full">
                  <div className="h-11 w-11 rounded-xl bg-gradient-brand text-white grid place-items-center group-hover:scale-110 transition-transform"><b.i className="h-5 w-5" /></div>
                  <div className="mt-3 font-bold">{b.t}</div>
                  <div className="text-sm text-muted-foreground">{b.d}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <img src={training} alt="Salle de formation" className="rounded-3xl shadow-elev w-full" loading="lazy" />
          </Reveal>
          <Reveal delay={120}>
            <SectionHeader eyebrow="Notre histoire" title={<>Construire l'avenir <span className="text-gradient-brand">numérique</span></>} align="left" />
            <p className="mt-4 text-muted-foreground">Née de la conviction que la technologie doit être un levier accessible, Ayla Coms & Systems réunit ingénieurs, créatifs et formateurs autour d'un objectif commun : <strong>connecter</strong>, <strong>protéger</strong> et <strong>faire grandir</strong>.</p>
            <p className="mt-3 text-muted-foreground">Aujourd'hui, nous accompagnons des dizaines d'organisations à travers le Niger avec des solutions intégrées, du déploiement réseau à la formation certifiante.</p>
            <Link to="/contact" className="mt-6 inline-flex rounded-full bg-gradient-brand px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft hover:shadow-glow transition-shadow">Travaillons ensemble</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
