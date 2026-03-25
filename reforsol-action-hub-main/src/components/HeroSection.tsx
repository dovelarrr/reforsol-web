import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/trabajo-terraza.png";

const WA_URL = `https://wa.me/34639226443?text=${encodeURIComponent("Hola, me gustaría solicitar un presupuesto de reforma.")}`;
const PHONE = "+34639226443";

const HeroSection = () => (
  <section className="relative min-h-[90vh] flex items-center pt-16" id="inicio">
    <div className="absolute inset-0">
      <img src={heroImg} alt="Reforma en proceso por Reforsol" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-dark/90 via-dark/70 to-dark/40" />
    </div>
    <div className="container relative z-10 py-16 md:py-24">
      <div className="max-w-2xl space-y-6">
        <div className="inline-block bg-orange/20 border border-orange/40 rounded-full px-4 py-1.5 animate-fade-up">
          <span className="text-orange font-semibold text-sm">🔥 Plazas limitadas este mes</span>
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-dark-foreground animate-fade-up delay-100">
          ¿Necesitas una reforma en Córdoba?{" "}
          <span className="text-orange">Presupuesto rápido</span> y sin compromiso
        </h1>
        <p className="text-lg md:text-xl text-dark-foreground/80 font-medium animate-fade-up delay-200">
          Te respondemos en menos de 24 horas. Más de 10 años de experiencia.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 animate-fade-up delay-300">
          <Button variant="whatsapp" size="lg" className="text-lg px-8 py-6 rounded-xl" asChild>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-5 h-5" />
              Contactar por WhatsApp ahora
            </a>
          </Button>
          <Button variant="call" size="lg" className="text-lg px-8 py-6 rounded-xl bg-primary-foreground/20 border border-primary-foreground/40 hover:bg-primary-foreground/30 text-dark-foreground" asChild>
            <a href={`tel:${PHONE}`}>
              <Phone className="w-5 h-5" />
              Llamar ahora
            </a>
          </Button>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
