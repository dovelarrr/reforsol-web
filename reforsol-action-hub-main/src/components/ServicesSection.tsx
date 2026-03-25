import { Home, ChefHat, Bath, Paintbrush, Wrench, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const WA_URL = (msg: string) => `https://wa.me/34639226443?text=${encodeURIComponent(msg)}`;

const services = [
  { icon: Home, title: "Reformas integrales", desc: "Transformamos tu hogar de principio a fin con acabados de calidad." },
  { icon: ChefHat, title: "Cocinas", desc: "Diseño y reforma completa de cocinas modernas y funcionales." },
  { icon: Bath, title: "Baños", desc: "Renovación total de baños con materiales de primera calidad." },
  { icon: Paintbrush, title: "Pintura y acabados", desc: "Pintura profesional decorativa e industrial con las mejores técnicas." },
  { icon: Wrench, title: "Reparaciones", desc: "Soluciones rápidas para cualquier desperfecto o avería en tu hogar." },
];

const ServicesSection = () => (
  <section className="py-16 md:py-24" id="servicios">
    <div className="container">
      <div className="text-center mb-12">
        <p className="text-orange font-bold text-sm uppercase tracking-wider mb-2">Nuestros servicios</p>
        <h2 className="text-3xl md:text-4xl font-black text-foreground">Todo lo que necesitas para tu reforma</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <div key={i} className="group bg-background border border-border rounded-xl p-8 hover:shadow-xl hover:border-orange/30 transition-all duration-300">
            <div className="w-14 h-14 rounded-xl bg-orange/10 flex items-center justify-center mb-5 group-hover:bg-orange/20 transition-colors">
              <s.icon className="w-7 h-7 text-orange" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">{s.title}</h3>
            <p className="text-muted-foreground text-sm mb-5 leading-relaxed">{s.desc}</p>
            <Button variant="whatsapp" size="sm" className="w-full" asChild>
              <a href={WA_URL(`Hola, me interesa el servicio de ${s.title.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4" />
                Solicitar presupuesto
              </a>
            </Button>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
