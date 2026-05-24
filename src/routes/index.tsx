import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Wifi, ShieldCheck, TrendingUp, GraduationCap, Award, Zap, Lock, Headphones, CheckCircle2, Factory, Volume2, Megaphone, Printer, Sparkles, Clock, BadgeCheck } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeader } from "@/components/site/SectionHeader";
import logo from "@/assets/ayla-logo-clean.png";
import heroBg from "@/assets/hero-network.jpg";
import connectImg from "@/assets/connect.jpg";
import protectImg from "@/assets/protect.jpg";
import growImg from "@/assets/grow.jpg";
import trainingImg from "@/assets/training.jpg";
import office from "@/assets/office.jpg";
import installImg from "@/assets/install.jpg";
import merchImg from "@/assets/merch.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ayla Coms & Systems — Connecter. Protéger. Faire grandir." },
      { name: "description", content: "Réseaux & télécoms, vidéosurveillance, cybersécurité, branding et formation à Niamey, Niger." },
      { property: "og:title", content: "Ayla Coms & Systems — Connecter. Protéger. Faire grandir." },
      { property: "og:description", content: "Solutions technologiques sur mesure à Niamey, Niger." },
    ],
  }),
  component: Home,
});

const SOLUTIONS = [
  { slug: "reseaux", color: "from-brand-blue to-brand-sky", icon: Wifi, eyebrow: "Connecter", partner: "Ubiquiti", title: "Réseaux & télécoms",
    points: ["Installation réseaux & télécoms", "Solutions Internet & WiFi", "Interconnexion de sites", "Ingénierie & architecture", "Audit & optimisation"], image: connectImg },
  { slug: "securite", color: "from-emerald-600 to-brand-green", icon: ShieldCheck, eyebrow: "Protéger", partner: "Hikvision", title: "Vidéosurveillance",
    points: ["CCTV & caméras IP", "Contrôle d'accès biométrique", "Interphones vidéo", "Alarmes intrusion", "Stockage & sauvegarde"], image: protectImg },
  { slug: "branding", color: "from-brand-blue to-indigo-500", icon: TrendingUp, eyebrow: "Faire grandir", partner: "", title: "Branding & impression",
    points: ["Marketing & communication", "Infographie & design", "Impression grand format", "Développement de marque", "Solutions digitales"], image: growImg },
  { slug: "formation", color: "from-brand-green to-teal-500", icon: GraduationCap, eyebrow: "Former", partner: "MikroTik", title: "Formation pro",
    points: ["Réseaux & télécoms", "Cybersécurité", "Vidéosurveillance", "MikroTik & systèmes", "Coaching & certification"], image: trainingImg },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <img src={heroBg} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-50 mix-blend-screen" width={1920} height={1080} />
        <div className="absolute inset-0 grid-pattern opacity-25" />
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-brand-sky/30 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-brand-green/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8 pt-20 md:pt-28 pb-24 md:pb-36 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 text-white animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full glass-dark border border-white/15 px-3 py-1 text-xs font-semibold tracking-wider uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-green animate-pulse" /> Niamey · Niger
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.05]">
              Connecter. <br />
              <span className="text-brand-green-soft">Protéger.</span> <br />
              Faire grandir.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/80 max-w-xl">
              Des solutions complètes en réseaux, sécurité, communication et formation pour répondre à tous vos besoins.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/solutions" className="group inline-flex items-center gap-2 rounded-full bg-white text-brand-deep px-6 py-3.5 font-semibold shadow-elev hover:shadow-glow transition-all">
                Découvrir nos solutions
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/30 glass-dark text-white px-6 py-3.5 font-semibold hover:bg-white/10 transition-colors">
                Nous contacter
              </Link>
            </div>
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl">
              {[{n:"+250", l:"Sites installés"},{n:"+500", l:"Clients satisfaits"},{n:"+1000", l:"Caméras déployées"},{n:"+150", l:"Formés certifiés"}].map((s) => (
                <div key={s.l}>
                  <div className="text-2xl md:text-3xl font-bold text-brand-green-soft">{s.n}</div>
                  <div className="text-xs text-white/70 mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 relative animate-scale-in">
            <div className="relative mx-auto max-w-md">
              <div className="absolute inset-0 -z-10 bg-gradient-mix rounded-[2rem] blur-2xl opacity-40" />
              <div className="rounded-[2rem] bg-white/95 p-8 shadow-elev backdrop-blur">
                <img src={logo} alt="Ayla Coms & Systems" className="w-full h-auto" width={400} height={260} />
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[{i:Award,l:"Expertise"},{i:ShieldCheck,l:"Fiabilité"},{i:Lock,l:"Sécurité"},{i:Headphones,l:"Support"}].map(({i:Icon, l}) => (
                    <div key={l} className="rounded-xl bg-secondary/60 p-3 flex items-center gap-2">
                      <div className="h-8 w-8 rounded-lg bg-gradient-brand text-white grid place-items-center"><Icon className="h-4 w-4" /></div>
                      <span className="text-xs font-semibold text-foreground/80">{l}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* curve */}
        <svg className="absolute bottom-0 inset-x-0 text-background" viewBox="0 0 1440 80" fill="currentColor" preserveAspectRatio="none">
          <path d="M0,80 C480,0 960,0 1440,80 L1440,80 L0,80 Z" />
        </svg>
      </section>

      {/* ENGAGEMENTS */}
      <section className="relative -mt-10 md:-mt-14 z-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="relative rounded-3xl bg-card/95 backdrop-blur border border-border/60 shadow-elev overflow-hidden">
            <div className="absolute inset-0 bg-gradient-mix opacity-[0.06]" />
            <div className="relative grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border/60">
              {[
                { i: Clock, t: "Intervention 24h", d: "Réactivité garantie" },
                { i: BadgeCheck, t: "Matériel certifié", d: "Marques premium" },
                { i: Sparkles, t: "Made in Niger", d: "Équipe locale experte" },
                { i: Headphones, t: "Support continu", d: "À vos côtés 7j/7" },
              ].map((e) => (
                <div key={e.t} className="flex items-center gap-4 p-5 md:p-6 group">
                  <div className="h-12 w-12 rounded-2xl bg-gradient-brand grid place-items-center text-white shadow-soft transition-transform group-hover:scale-110">
                    <e.i className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-bold text-foreground leading-tight">{e.t}</div>
                    <div className="text-xs text-muted-foreground">{e.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader eyebrow="Nos solutions" title={<>Une offre <span className="text-gradient-brand">complète et sur mesure</span></>}
            description="Des pôles d'excellence pour bâtir, sécuriser et faire rayonner votre activité." />
          <div className="mt-14 grid md:grid-cols-2 gap-6 lg:gap-8">
            {SOLUTIONS.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <article className="group relative overflow-hidden rounded-3xl bg-card border border-border/60 hover-lift">
                  <div className="relative h-56 overflow-hidden">
                    <img src={s.image} alt={s.title} loading="lazy" width={1024} height={768}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className={`absolute inset-0 bg-gradient-to-t ${s.color} opacity-70 mix-blend-multiply`} />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-deep">
                        <s.icon className="h-3.5 w-3.5" /> {s.eyebrow}
                      </span>
                      {s.partner && <span className="rounded-full bg-black/40 text-white px-3 py-1 text-xs font-semibold">{s.partner}</span>}
                    </div>
                    <h3 className="absolute bottom-4 left-4 text-2xl font-bold text-white drop-shadow">{s.title}</h3>
                  </div>
                  <div className="p-6">
                    <ul className="space-y-2">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-start gap-2 text-sm text-foreground/80">
                          <CheckCircle2 className="h-4 w-4 mt-0.5 text-brand-green flex-shrink-0" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/services/$slug" params={{ slug: s.slug }} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2 transition-all">
                      En savoir plus <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          {/* Additional services */}
          <div className="mt-16">
            <h3 className="text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground">Aussi chez Ayla</h3>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {[
                { i: Factory, l: "Production industrielle", slug: "industrie" },
                { i: Volume2, l: "Sonorisation", slug: "sonorisation" },
                { i: Megaphone, l: "Panneaux publicitaires", slug: "panneaux" },
                { i: Printer, l: "Impression DTF", slug: "branding" },
                { i: Lock, l: "Contrôle d'accès", slug: "securite" },
                { i: GraduationCap, l: "Formation pro", slug: "formation" },
              ].map((e) => (
                <Link key={e.l} to="/services/$slug" params={{ slug: e.slug }} className="group rounded-2xl bg-card border border-border/60 p-4 flex flex-col items-center text-center gap-2 hover-lift hover:border-primary/40 w-full sm:w-auto min-w-[140px]">
                  <div className="h-11 w-11 rounded-xl bg-gradient-brand grid place-items-center text-white"><e.i className="h-5 w-5" /></div>
                  <span className="text-xs font-semibold text-foreground/80 group-hover:text-primary">{e.l}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-20 md:py-28 bg-secondary/40 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-mix rounded-3xl blur-2xl opacity-30" />
              <img src={office} alt="Bureau Ayla Coms & Systems" loading="lazy" width={1280} height={800}
                className="relative rounded-3xl shadow-elev w-full" />
              <div className="absolute -bottom-8 -left-8 hidden md:block bg-white rounded-2xl p-5 shadow-elev w-56">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-gradient-brand grid place-items-center text-white"><Zap className="h-6 w-6" /></div>
                  <div>
                    <div className="text-xs text-muted-foreground">Intervention</div>
                    <div className="font-bold text-brand-deep">en 24h</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">Pourquoi nous choisir</span>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold">Performance, fiabilité et <span className="text-gradient-brand">accompagnement</span> personnalisé.</h2>
            <p className="mt-4 text-muted-foreground">Une équipe d'experts certifiés à Niamey, des partenariats stratégiques avec les plus grandes marques, et une approche centrée sur vos résultats.</p>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {[
                {i:Award, t:"Expertise", d:"Des équipes qualifiées"},
                {i:ShieldCheck, t:"Fiabilité", d:"Solutions performantes"},
                {i:Lock, t:"Sécurité", d:"Données et systèmes protégés"},
                {i:Headphones, t:"Accompagnement", d:"Support réactif et personnalisé"},
              ].map((b) => (
                <div key={b.t} className="rounded-2xl bg-card p-5 border border-border/60 hover-lift">
                  <div className="h-11 w-11 rounded-xl bg-gradient-brand grid place-items-center text-white"><b.i className="h-5 w-5" /></div>
                  <div className="mt-3 font-bold">{b.t}</div>
                  <div className="text-sm text-muted-foreground">{b.d}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader eyebrow="Notre univers" title={<>Un aperçu de <span className="text-gradient-brand">notre savoir-faire</span></>}
            description="Local moderne, terrain et réalisations concrètes." />
          <div className="mt-12 flex justify-center gap-4 max-w-6xl mx-auto">
            {[
              {img: installImg, label: "Installations terrain"},
              {img: trainingImg, label: "Salle de formation"},
              {img: merchImg, label: "Branding & objets"},
            ].map((g, i) => (
              <Reveal key={g.label} delay={i * 80}>
                <Link to="/realisations" className="relative block aspect-square rounded-2xl overflow-hidden group flex-1 max-w-xs">
                  <img src={g.img} alt={g.label} loading="lazy" width={600} height={600}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/90 via-brand-deep/30 to-transparent opacity-90" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="text-sm font-semibold">{g.label}</div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/realisations" className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft hover:shadow-glow transition-shadow">
              Voir toutes nos réalisations <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-hero p-10 md:p-16 text-white">
            <div className="absolute inset-0 grid-pattern opacity-30" />
            <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-brand-green/40 blur-3xl" />
            <div className="relative grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl md:text-4xl font-bold">Prêt à passer à la vitesse supérieure ?</h3>
                <p className="mt-3 text-white/80">Parlons de votre projet — devis gratuit en 24h.</p>
              </div>
              <div className="flex flex-wrap md:justify-end gap-3">
                <a href="tel:+22780846666" className="inline-flex items-center gap-2 rounded-full bg-white text-brand-deep px-6 py-3 font-semibold shadow-elev">+227 80 84 66 66</a>
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-semibold hover:bg-white/10 transition">Nous écrire</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
