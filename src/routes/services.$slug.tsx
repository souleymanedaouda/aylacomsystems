import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Wifi, ShieldCheck, TrendingUp, GraduationCap, Lock, Factory, Volume2, Megaphone } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeader } from "@/components/site/SectionHeader";
import connectImg from "@/assets/connect.jpg";
import protectImg from "@/assets/protect.jpg";
import growImg from "@/assets/grow.jpg";
import panneauxImg from "@/assets/Panneaux.png";
import trainingImg from "@/assets/training.jpg";
import cyberImg from "@/assets/cyber.jpg";
import installImg from "@/assets/install.jpg";
import monitoringImg from "@/assets/monitoring.jpg";
import merchImg from "@/assets/merch.jpg";
import serverRoom from "@/assets/server-room.jpg";
import office from "@/assets/office.jpg";
import industrieImg from "@/assets/Industrie.png";
import sonorisationImg from "@/assets/Sono.png";

type ServiceData = {
  icon: typeof Wifi;
  eyebrow: string;
  partner: string;
  title: string;
  intro: string;
  cover: string;
  gallery: string[];
  advantages: string[];
  process: string[];
  faqs: { q: string; a: string }[];
};

const DATA: Record<string, ServiceData> = {
  reseaux: {
    icon: Wifi, eyebrow: "Connecter", partner: "Ubiquiti",
    title: "Réseaux & télécoms",
    intro: "Concevez et déployez une infrastructure réseau robuste, scalable et sécurisée — du WiFi haute densité aux liaisons longue distance.",
    cover: connectImg, gallery: [connectImg, serverRoom, installImg],
    advantages: ["Performances mesurées", "Architecture évolutive", "Matériel partenaire premium", "Support 24/7"],
    process: ["Audit & étude", "Conception architecture", "Déploiement", "Tests & recette", "Support & maintenance"],
    faqs: [
      { q: "Travaillez-vous avec d'autres marques qu'Ubiquiti ?", a: "Oui — Cisco, MikroTik, TP-Link, Huawei et autres selon le besoin." },
      { q: "Couvrez-vous l'ensemble du Niger ?", a: "Oui, nous intervenons à Niamey et dans toutes les régions." },
    ],
  },
  securite: {
    icon: ShieldCheck, eyebrow: "Protéger", partner: "Hikvision",
    title: "Vidéosurveillance & sécurité électronique",
    intro: "Solutions de surveillance et de contrôle d'accès intégrées : caméras IP, NVR, biométrie, alarmes et centre de monitoring.",
    cover: protectImg, gallery: [protectImg, monitoringImg, installImg],
    advantages: ["Vision nocturne HD", "Reconnaissance intelligente", "Stockage chiffré", "Supervision à distance"],
    process: ["Étude des besoins", "Plan de couverture", "Installation", "Configuration & formation", "Maintenance"],
    faqs: [
      { q: "Peut-on consulter les caméras à distance ?", a: "Oui, via application mobile sécurisée sur tous vos appareils." },
      { q: "Quelle durée de stockage proposez-vous ?", a: "De 7 jours à plusieurs mois selon le volume et la résolution." },
    ],
  },
  cybersecurite: {
    icon: Lock, eyebrow: "Sécuriser", partner: "",
    title: "Cybersécurité",
    intro: "Audit, durcissement et supervision pour protéger vos données, vos utilisateurs et la continuité de votre activité.",
    cover: cyberImg, gallery: [cyberImg, serverRoom, monitoringImg],
    advantages: ["Pentests & audits", "Pare-feu nouvelle génération", "Sauvegardes chiffrées", "Sensibilisation des équipes"],
    process: ["Diagnostic", "Plan de remédiation", "Mise en œuvre", "Formation utilisateurs", "Surveillance continue"],
    faqs: [
      { q: "Travaillez-vous avec les PME ?", a: "Oui, des formats adaptés à toutes les tailles d'organisation." },
    ],
  },
  branding: {
    icon: TrendingUp, eyebrow: "Faire grandir", partner: "",
    title: "Branding, impression grand format & DTF",
    intro: "De la création d'identité à la production grand format et l'impression DTF textile, en passant par la personnalisation d'objets : nous racontons votre marque.",
    cover: growImg, gallery: [growImg, merchImg, growImg],
    advantages: ["Studio créatif intégré", "Impression grand format & DTF textile", "Délais courts", "Production sur place"],
    process: ["Brief créatif", "Conception", "Maquettes & validation", "Production", "Livraison"],
    faqs: [
      { q: "Que personnalisez-vous ?", a: "Mugs, t-shirts, casquettes, gourdes, badges, stickers, coques, porte-clés et plus." },
      { q: "Qu'est-ce que l'impression DTF ?", a: "L'impression Direct-To-Film permet un transfert textile haute qualité, ultra résistant et adapté à tous types de tissus — idéal pour t-shirts, vêtements pro et merchandising." },
    ],
  },
  formation: {
    icon: GraduationCap, eyebrow: "Former", partner: "MikroTik",
    title: "Formation professionnelle",
    intro: "Programmes pratiques et certifiants encadrés par des experts terrain — réseaux, sécurité, MikroTik, cyber.",
    cover: trainingImg, gallery: [trainingImg, serverRoom, cyberImg],
    advantages: ["Cas pratiques réels", "Petits groupes", "Certificat délivré", "Coaching post-formation"],
    process: ["Évaluation initiale", "Cours théorique", "Travaux pratiques", "Examen", "Certification"],
    faqs: [
      { q: "Quelle est la durée des formations ?", a: "De 3 jours à plusieurs semaines selon le programme." },
    ],
  },
  industrie: {
    icon: Factory, eyebrow: "Produire", partner: "Ayla Industries",
    title: "Production industrielle",
    intro: "Unité de production locale pour savons, détergents, vinaigre et cosmétiques — formulation sur mesure, qualité contrôlée et fabrication à grande échelle au Niger.",
    cover: industrieImg, gallery: [industrieImg, merchImg, office],
    advantages: ["Savons OMO Ayla, solide & liquide", "Détergents & lessives en poudre", "Vinaigre alimentaire & ménager", "Cosmétiques & soins"],
    process: ["Formulation", "Approvisionnement matières", "Production", "Contrôle qualité", "Conditionnement & livraison"],
    faqs: [
      { q: "Faites-vous de la production sous marque blanche ?", a: "Oui, nous produisons sous votre marque avec formulation personnalisée et étiquetage dédié." },
      { q: "Quels volumes pouvez-vous produire ?", a: "Du lot pilote à la production industrielle à grande échelle." },
    ],
  },
  sonorisation: {
    icon: Volume2, eyebrow: "Animer", partner: "",
    title: "Sonorisation & événementiel",
    intro: "Solutions de sonorisation professionnelles pour vos événements, conférences, mariages, séminaires et lieux de culte — son cristallin, installation soignée et régie sur place.",
    cover: sonorisationImg, gallery: [sonorisationImg, office, installImg],
    advantages: ["Matériel professionnel", "Techniciens son qualifiés", "Régie & accompagnement", "Petits et grands événements"],
    process: ["Brief événement", "Étude acoustique", "Installation", "Régie le jour J", "Démontage"],
    faqs: [
      { q: "Couvrez-vous les grands événements ?", a: "Oui — de la conférence intime au concert plein air, nous adaptons le dispositif." },
    ],
  },
  panneaux: {
    icon: Megaphone, eyebrow: "Diffuser", partner: "",
    title: "Location de panneaux publicitaires",
    intro: "Panneaux publicitaires en location dans des emplacements stratégiques à Niamey et au Niger — visibilité maximale pour vos campagnes, avec impression grand format et pose incluses.",
    cover: panneauxImg, gallery: [panneauxImg, merchImg, installImg],
    advantages: ["Emplacements stratégiques", "Impression grand format bâche & vinyle", "Pose & maintenance", "Campagnes courte ou longue durée"],
    process: ["Choix de l'emplacement", "Création visuelle", "Impression", "Pose", "Suivi & maintenance"],
    faqs: [
      { q: "Proposez-vous aussi la création des visuels ?", a: "Oui, notre studio créatif conçoit l'affiche du concept jusqu'à l'impression." },
      { q: "Quels formats d'impression ?", a: "Grand format bâche et vinyle pour panneaux publicitaires." },
    ],
  },
};

type Slug = keyof typeof DATA;

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    if (!(params.slug in DATA)) throw notFound();
    return { slug: params.slug as Slug };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const d = DATA[loaderData.slug];
    return {
      meta: [
        { title: `${d.title} — Ayla Coms & Systems` },
        { name: "description", content: d.intro },
        { property: "og:title", content: `${d.title} — Ayla Coms & Systems` },
        { property: "og:description", content: d.intro },
      ],
    };
  },
  component: ServicePage,
});

function ServicePage() {
  const { slug } = Route.useLoaderData();
  const d = DATA[slug];
  return (
    <>
      <section className="relative bg-gradient-hero text-white py-20 md:py-28 overflow-hidden">
        <img src={d.cover} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        <div className="relative mx-auto max-w-5xl px-6 lg:px-8">
          <Link to="/solutions" className="text-xs uppercase tracking-widest text-white/70 hover:text-white">← Toutes les solutions</Link>
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider">
            <d.icon className="h-3.5 w-3.5" /> {d.eyebrow}
          </span>
          <h1 className="mt-4 text-4xl md:text-6xl font-bold">{d.title}</h1>
          <p className="mt-4 text-lg text-white/85 max-w-2xl">{d.intro}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid lg:grid-cols-3 gap-8">
          {[{t:"Avantages", items:d.advantages}, {t:"Notre processus", items:d.process}].map((b) => (
            <Reveal key={b.t} className={b.t === "Notre processus" ? "lg:col-span-2" : ""}>
              <div className="rounded-3xl bg-card border border-border/60 p-8 hover-lift h-full">
                <h2 className="text-2xl font-bold">{b.t}</h2>
                <ol className="mt-5 space-y-3">
                  {b.items.map((it, idx) => (
                    <li key={it} className="flex items-start gap-3">
                      <span className="flex-shrink-0 h-7 w-7 rounded-full bg-gradient-brand text-white text-xs font-bold grid place-items-center">{b.t.includes("Avantages") ? "✓" : idx + 1}</span>
                      <span className="text-foreground/80">{it}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-16 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader eyebrow="Galerie" title="En images" />
          <div className="mt-10 grid md:grid-cols-3 gap-4">
            {d.gallery.map((g, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                  <img src={g} alt="" loading="lazy" className="h-full w-full object-cover hover:scale-110 transition-transform duration-700" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeader eyebrow="FAQ" title="Questions fréquentes" />
          <div className="mt-8 space-y-3">
            {d.faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-card border border-border/60 p-5 open:shadow-soft">
                <summary className="cursor-pointer font-semibold flex justify-between items-center list-none">
                  {f.q}
                  <span className="ml-2 text-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-hero p-10 md:p-14 text-white text-center relative overflow-hidden">
            <div className="absolute inset-0 grid-pattern opacity-30" />
            <h3 className="relative text-3xl md:text-4xl font-bold">Discutons de votre projet</h3>
            <p className="relative mt-3 text-white/80">Devis gratuit, conseil personnalisé et accompagnement complet.</p>
            <Link to="/contact" className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-white text-brand-deep px-6 py-3 font-semibold shadow-elev">Nous contacter <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
