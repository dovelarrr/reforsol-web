import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const WA_URL = `https://wa.me/34639226443?text=${encodeURIComponent("Hola, me gustaría solicitar un presupuesto de reforma.")}`;

const FinalCTA = () => (
  <section className="bg-dark py-16 md:py-24">
    <div className="container text-center space-y-6 max-w-2xl">
      <h2 className="text-3xl md:text-4xl font-black text-dark-foreground">
        Habla ahora con un profesional de Reforsol y recibe tu presupuesto
      </h2>
      <p className="text-dark-foreground/60 text-lg">Sin compromiso, sin esperas. Estamos a un clic.</p>
      <Button variant="whatsapp" size="lg" className="text-xl px-10 py-7 rounded-2xl" asChild>
        <a href={WA_URL} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="w-6 h-6" />
          Contactar por WhatsApp
        </a>
      </Button>
    </div>
  </section>
);

export default FinalCTA;
