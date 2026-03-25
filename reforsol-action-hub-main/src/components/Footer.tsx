import { MapPin, Phone } from "lucide-react";

const Footer = () => (
  <footer className="bg-dark border-t border-dark-foreground/10 py-8">
    <div className="container text-center space-y-3">
      <p className="text-lg font-bold text-dark-foreground">Reforsol</p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-dark-foreground/60">
        <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />Camino Carbonell, s/n, 14010 Córdoba</span>
        <a href="tel:+34639226443" className="flex items-center gap-1.5 hover:text-orange transition-colors"><Phone className="w-4 h-4" />+34 639 226 443</a>
      </div>
      <p className="text-xs text-dark-foreground/40">© 2026 Reforsol. Todos los derechos reservados.</p>
    </div>
  </footer>
);

export default Footer;
