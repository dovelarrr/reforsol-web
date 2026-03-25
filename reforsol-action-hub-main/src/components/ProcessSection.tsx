import { MessageCircle, FileText, HardHat } from "lucide-react";

const steps = [
  { icon: MessageCircle, num: "1", title: "Contactas por WhatsApp", desc: "Escríbenos y cuéntanos qué necesitas. Es rápido y fácil." },
  { icon: FileText, num: "2", title: "Te damos presupuesto", desc: "Sin compromiso, detallado y transparente. En menos de 24h." },
  { icon: HardHat, num: "3", title: "Empezamos la obra", desc: "Nos ponemos manos a la obra con plazos claros y sin sorpresas." },
];

const ProcessSection = () => (
  <section className="py-16 md:py-24 bg-secondary" id="proceso">
    <div className="container">
      <div className="text-center mb-12">
        <p className="text-orange font-bold text-sm uppercase tracking-wider mb-2">Así de fácil</p>
        <h2 className="text-3xl md:text-4xl font-black text-foreground">3 pasos y listo</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {steps.map((s, i) => (
          <div key={i} className="text-center space-y-4">
            <div className="w-20 h-20 mx-auto rounded-full bg-orange/10 flex items-center justify-center relative">
              <s.icon className="w-8 h-8 text-orange" />
              <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-orange text-orange-foreground font-black text-sm flex items-center justify-center">{s.num}</span>
            </div>
            <h3 className="text-lg font-bold text-foreground">{s.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProcessSection;
