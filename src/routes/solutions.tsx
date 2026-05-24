import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Wifi, ShieldCheck, TrendingUp, GraduationCap, CheckCircle2, Factory, Volume2, Megaphone } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeader } from "@/components/site/SectionHeader";
import connectImg from "@/assets/connect.jpg";
import protectImg from "@/assets/protect.jpg";
import growImg from "@/assets/grow.jpg";
import panneauxImg from "@/assets/Panneaux.png";
import trainingImg from "@/assets/training.jpg";
import merchImg from "@/assets/merch.jpg";
import industrieImg from "@/assets/Industrie.png";
import sonorisationImg from "@/assets/Sono.png";

export const Route = createFileRoute("/solutions")({
  head: () => ({
    meta: [
      { title: "Nos solutions — Ayla Coms & Systems" },
      { name: "description", content: "Réseaux & télécoms, vidéosurveillance, branding et formation : nos quatre pôles d'expertise." },
      { property: "og:title", content: "Nos solutions — Ayla Coms & Systems" },
      { property: "og:description", content: "Quatre pôles d'expertise pour bâtir, sécuriser et faire rayonner votre activité." },
    ],
  }),
  component: Solutions,
});

const SOLUTIONS = [
  { slug: "reseaux", icon: Wifi, eyebrow: "Connecter", partner: "Ubiquiti", title: "Réseaux & télécoms",
    desc: "Conception, déploiement et exploitation d'infrastructures réseau performantes et évolutives.",
    points: ["Installation réseaux & télécoms", "Solutions Internet & WiFi haute densité", "Interconnexion de sites", "Ingénierie & architecture", "Audit & optimisation"], image: connectImg },
  { slug: "securite", icon: ShieldCheck, eyebrow: "Protéger", partner: "Hikvision", title: "Vidéosurveillance & sécurité",
    desc: "Protégez vos biens, vos équipes et vos données avec des systèmes de pointe.",
    points: ["CCTV / caméras IP", "Contrôle d'accès biométrique", "Interphones vidéo", "Alarmes intrusion", "Stockage & sauvegarde sécurisés"], image: protectImg },
  { slug: "branding", icon: TrendingUp, eyebrow: "Faire grandir", partner: "", title: "Branding & impression",
    desc: "Donnez à votre marque l'identité forte qu'elle mérite, en ligne et hors ligne.",
    points: ["Marketing & communication", "Infographie & design", "Impression grand format", "Impression DTF textile", "Personnalisation objets & signalétique"], image: growImg },
  { slug: "formation", icon: GraduationCap, eyebrow: "Former", partner: "MikroTik", title: "Formation professionnelle",
    desc: "Montez en compétences avec des programmes pratiques et certifiants.",
    points: ["Réseaux & télécoms", "Cybersécurité", "Vidéosurveillance", "MikroTik & systèmes réseau", "Coaching & certification"], image: trainingImg },
  { slug: "industrie", icon: Factory, eyebrow: "Produire", partner: "Ayla Industries", title: "Production industrielle",
    desc: "Unité de production locale : savons OMO Ayla, détergents, vinaigre et cosmétiques — qualité contrôlée.",
    points: ["Savons solide & liquide", "Détergents & lessives OMO Ayla", "Vinaigre alimentaire & ménager", "Cosmétiques & soins", "Production sous marque blanche"], image: industrieImg },
  { slug: "sonorisation", icon: Volume2, eyebrow: "Animer", partner: "", title: "Sonorisation & événementiel",
    desc: "Sonorisation professionnelle pour vos événements, conférences, mariages et lieux de culte.",
    points: ["Matériel pro haute fidélité", "Techniciens son qualifiés", "Régie & accompagnement", "Petits et grands événements", "Location & installation"], image: sonorisationImg },
  { slug: "panneaux", icon: Megaphone, eyebrow: "Diffuser", partner: "", title: "Location de panneaux publicitaires",
    desc: "Panneaux en emplacements stratégiques à Niamey, impression et pose incluses.",
    points: ["Emplacements stratégiques", "Impression grand format bâche & vinyle", "Création visuelle incluse", "Pose & maintenance", "Campagnes courte ou longue durée"], image: panneauxImg },
];

function Solutions() {
  return (
    <>
      <section className="relative bg-gradient-hero text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full glass-dark border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">Nos solutions</span>
          <h1 className="mt-4 text-4xl md:text-6xl font-bold">Une expertise <span className="text-brand-green-soft">360°</span></h1>
          <p className="mt-4 text-white/80 max-w-2xl mx-auto">Quatre pôles d'expertise pour bâtir, sécuriser et faire rayonner votre activité.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-20">
          {SOLUTIONS.map((s, i) => (
            <Reveal key={s.slug}>
              <div className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""}`}>
                <div className="relative">
                  <div className="absolute -inset-3 bg-gradient-mix rounded-3xl blur-2xl opacity-25" />
                  <img src={s.image} alt={s.title} loading="lazy" width={1024} height={768} className="relative rounded-3xl shadow-elev w-full" />
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                      <s.icon className="h-3.5 w-3.5" /> {s.eyebrow}
                    </span>
                    {s.partner && <span className="text-xs font-semibold text-muted-foreground">Partenaire · {s.partner}</span>}
                  </div>
                  <h2 className="mt-4 text-3xl md:text-4xl font-bold">{s.title}</h2>
                  <p className="mt-3 text-muted-foreground">{s.desc}</p>
                  <ul className="mt-5 grid sm:grid-cols-2 gap-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 mt-0.5 text-brand-green flex-shrink-0" />{p}
                      </li>
                    ))}
                  </ul>
                  <Link to="/services/$slug" params={{ slug: s.slug }} className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft hover:shadow-glow transition">
                    Voir le service détaillé <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
