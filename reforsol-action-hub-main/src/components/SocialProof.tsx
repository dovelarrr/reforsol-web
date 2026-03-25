import { CheckCircle, ThumbsUp, Shield } from "lucide-react";

const items = [
  { icon: ThumbsUp, label: "Clientes satisfechos", value: "+200" },
  { icon: CheckCircle, label: "Trabajos finalizados", value: "100%" },
  { icon: Shield, label: "Seriedad y compromiso", value: "10+ años" },
];

const SocialProof = () => (
  <section className="bg-primary py-8">
    <div className="container grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
      {items.map((item, i) => (
        <div key={i} className={`flex items-center gap-4 justify-center animate-fade-up delay-${(i + 1) * 100}`}>
          <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center shrink-0">
            <item.icon className="w-6 h-6 text-orange" />
          </div>
          <div>
            <p className="text-2xl font-black text-primary-foreground">{item.value}</p>
            <p className="text-sm text-primary-foreground/70 font-medium">{item.label}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default SocialProof;
