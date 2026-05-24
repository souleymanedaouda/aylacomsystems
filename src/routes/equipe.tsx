import { createFileRoute, Link } from "@tanstack/react-router";
import { Linkedin, Twitter, Mail, Cpu, Factory } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeader } from "@/components/site/SectionHeader";

export const Route = createFileRoute("/equipe")({
  head: () => ({
    meta: [
      { title: "Notre équipe — Ayla Coms & Systems" },
      { name: "description", content: "Rencontrez les femmes et hommes qui font la différence chez Ayla Coms & Systems." },
      { property: "og:title", content: "Notre équipe — Ayla Coms & Systems" },
      { property: "og:description", content: "Direction, techniciens, experts sécurité, marketing et formateurs." },
    ],
  }),
  component: Team,
});

const DIRECTION = [
  { name: "Abdoul A.", role: "Directeur général", initials: "AA" },
  { name: "Fatima S.", role: "Directrice opérations", initials: "FS" },
];

type Member = { name: string; role: string; initials: string };
type Pole = { name: string; color: string; members: Member[] };
type Department = { key: string; name: string; icon: typeof Cpu; tagline: string; color: string; poles: Pole[] };

const DEPARTMENTS: Department[] = [
  {
    key: "tech",
    name: "Département Technique",
    icon: Cpu,
    tagline: "Réseaux, sécurité, vidéosurveillance, branding, formation et solutions digitales.",
    color: "from-brand-blue to-brand-sky",
    poles: [
      { name: "Réseaux & télécoms", color: "from-brand-blue to-brand-sky", members: [
        { name: "Ibrahim K.", role: "Lead ingénieur réseau", initials: "IK" },
        { name: "Moussa T.", role: "Technicien senior", initials: "MT" },
      ]},
      { name: "Sécurité & vidéosurveillance", color: "from-brand-sky to-cyan-500", members: [
        { name: "Aïcha B.", role: "Expert cybersécurité", initials: "AB" },
        { name: "Hassane O.", role: "Spécialiste vidéosurveillance", initials: "HO" },
      ]},
      { name: "Marketing, branding & impression", color: "from-indigo-500 to-brand-blue", members: [
        { name: "Maryam D.", role: "Directrice artistique", initials: "MD" },
        { name: "Salim G.", role: "Imprimerie & DTF", initials: "SG" },
      ]},
      { name: "Sonorisation & événementiel", color: "from-brand-blue to-indigo-500", members: [
        { name: "Boubacar L.", role: "Responsable sonorisation", initials: "BL" },
      ]},
      { name: "Formation professionnelle", color: "from-emerald-500 to-brand-green", members: [
        { name: "Yacouba I.", role: "Formateur MikroTik certifié", initials: "YI" },
        { name: "Rachida N.", role: "Formatrice cybersécurité", initials: "RN" },
      ]},
    ],
  },
  {
    key: "industrie",
    name: "Département Production Industrielle",
    icon: Factory,
    tagline: "Fabrication locale : OMO Ayla, savons, détergents, vinaigre et cosmétiques.",
    color: "from-brand-green to-emerald-500",
    poles: [
      { name: "Production OMO Ayla & savons", color: "from-brand-green to-emerald-500", members: [
        { name: "Idrissa M.", role: "Chef de production", initials: "IM" },
        { name: "Hadiza S.", role: "Responsable formulation", initials: "HS" },
      ]},
      { name: "Détergents & produits d'entretien", color: "from-emerald-500 to-teal-500", members: [
        { name: "Souley A.", role: "Responsable ligne détergents", initials: "SA" },
      ]},
      { name: "Vinaigre & cosmétiques", color: "from-teal-500 to-brand-sky", members: [
        { name: "Zeinabou H.", role: "Responsable cosmétiques", initials: "ZH" },
      ]},
      { name: "Contrôle qualité & conditionnement", color: "from-brand-green to-lime-500", members: [
        { name: "Oumarou D.", role: "Responsable qualité", initials: "OD" },
      ]},
    ],
  },
];

function MemberCard({ m, gradient }: { m: Member; gradient: string }) {
  return (
    <article className="group rounded-3xl bg-card border border-border/60 overflow-hidden hover-lift">
      <div className={`relative h-44 bg-gradient-to-br ${gradient} grid place-items-center text-white`}>
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="relative h-20 w-20 rounded-full bg-white/95 text-brand-deep grid place-items-center text-2xl font-bold shadow-elev transition-transform group-hover:scale-110">
          {m.initials}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-sm">{m.name}</h3>
        <p className="text-xs text-muted-foreground">{m.role}</p>
        <div className="mt-2 flex gap-1.5">
          {[Linkedin, Twitter, Mail].map((Icon, idx) => (
            <a key={idx} href="#" className="h-7 w-7 grid place-items-center rounded-full bg-secondary text-foreground/70 hover:bg-gradient-brand hover:text-white transition-colors"><Icon className="h-3.5 w-3.5" /></a>
          ))}
        </div>
      </div>
    </article>
  );
}

function Team() {
  return (
    <section className="relative isolate overflow-hidden min-h-screen">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-brand-sky/30 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-brand-green/30 blur-3xl" />
      
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 py-28 text-center text-white flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-5xl md:text-6xl font-bold">Notre équipe</h1>
        <p className="mt-6 text-xl text-white/80 max-w-2xl mx-auto">
          Nous constituons actuellement notre équipe complète. Cette page sera disponible très bientôt avec tous les détails sur nos experts.
        </p>
        <Link to="/" className="mt-10 inline-flex items-center gap-2 rounded-full bg-white text-brand-deep px-6 py-3 font-semibold shadow-elev hover:shadow-glow transition-all">
          Retour à l'accueil
        </Link>
      </div>
    </section>
  );
}
