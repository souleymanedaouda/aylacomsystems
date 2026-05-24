import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Facebook, Linkedin, Instagram } from "lucide-react";
import logo from "@/assets/ayla-logo-clean.png";

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-gradient-hero text-white">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 pt-16 pb-8 grid gap-10 lg:grid-cols-4">
        <div>
          <div className="bg-white/95 inline-flex p-3 rounded-xl">
            <img src={logo} alt="Ayla Coms & Systems" className="h-12 w-auto" width={160} height={48} />
          </div>
          <p className="mt-5 text-sm text-white/80 max-w-xs">
            Connecter. Protéger. Faire grandir. Des solutions complètes pour répondre à tous vos besoins.
          </p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Linkedin, Instagram].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-green-soft">Navigation</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li><Link to="/" className="hover:text-white">Accueil</Link></li>
            <li><Link to="/solutions" className="hover:text-white">Nos solutions</Link></li>
            <li><Link to="/realisations" className="hover:text-white">Réalisations</Link></li>
            <li><Link to="/equipe" className="hover:text-white">Équipe</Link></li>
            <li><Link to="/a-propos" className="hover:text-white">À propos</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-green-soft">Services</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li><Link to="/services/reseaux" className="hover:text-white">Réseaux & télécoms</Link></li>
            <li><Link to="/services/securite" className="hover:text-white">Vidéosurveillance</Link></li>
            <li><Link to="/services/branding" className="hover:text-white">Branding, impression & DTF</Link></li>
            <li><Link to="/services/industrie" className="hover:text-white">Production industrielle</Link></li>
            <li><Link to="/services/sonorisation" className="hover:text-white">Sonorisation</Link></li>
            <li><Link to="/services/panneaux" className="hover:text-white">Panneaux publicitaires</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-green-soft">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5 text-brand-green-soft" /><a href="tel:+22780846666">+227 80 84 66 66</a></li>
            <li className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5 text-brand-green-soft" /><a href="mailto:contact@aylacomssystems.com">contact@aylacomssystems.com</a></li>
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-brand-green-soft" />Niamey – Niger</li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between gap-2 text-xs text-white/60">
          <p>© {new Date().getFullYear()} Ayla Coms & Systems. Tous droits réservés.</p>
          <p>Niamey – Niger · Connecter. Protéger. Faire grandir.</p>
        </div>
      </div>
    </footer>
  );
}
