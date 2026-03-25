import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const WA_URL = `https://wa.me/34639226443?text=${encodeURIComponent("Hola, me gustaría solicitar un presupuesto de reforma.")}`;

const UrgencyCTA = () => (
  <section className="bg-orange py-12 md:py-16" style={{ animation: "pulse-orange 3s infinite" }}>
    <div className="container text-center space-y-6">
      <h2 className="text-3xl md:text-4xl font-black text-orange-foreground">
        ⚡ Plazas limitadas este mes en Córdoba
      </h2>
      <p className="text-orange-foreground/80 text-lg max-w-xl mx-auto">
        No dejes pasar la oportunidad. Contacta ahora y asegura tu plaza.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button variant="whatsapp" size="lg" className="text-lg px-8 py-6 rounded-xl" asChild>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="w-5 h-5" />
            WhatsApp
          </a>
        </Button>
        <Button size="lg" className="text-lg px-8 py-6 rounded-xl bg-dark text-dark-foreground hover:bg-dark/90" asChild>
          <a href="tel:+34639226443">
            <Phone className="w-5 h-5" />
            Llamar ahora
          </a>
        </Button>
      </div>
    </div>
  </section>
);

export default UrgencyCTA;
