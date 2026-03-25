import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-reforsol.png";

const PHONE = "+34639226443";
const WA_URL = `https://wa.me/34639226443?text=${encodeURIComponent("Hola, me gustaría solicitar un presupuesto de reforma.")}`;

const StickyHeader = () => (
  <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
    <div className="container flex items-center justify-between h-14 md:h-16">
      <img src={logo} alt="Reforsol" className="h-10 md:h-12 w-auto" />
      <div className="flex items-center gap-2 md:gap-4">
        <span className="hidden md:inline text-sm font-semibold text-orange">⚡ Respuesta rápida</span>
        <a href={`tel:${PHONE}`} className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-primary transition-colors">
          <Phone className="w-4 h-4" />
          <span>639 226 443</span>
        </a>
        <Button variant="whatsapp" size="sm" asChild>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="w-4 h-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </Button>
      </div>
    </div>
  </header>
);

export default StickyHeader;
