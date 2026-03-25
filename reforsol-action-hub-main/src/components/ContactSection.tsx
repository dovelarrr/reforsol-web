import { useState } from "react";
import { MessageCircle, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const WA_URL = `https://wa.me/34639226443?text=${encodeURIComponent("Hola, me gustaría solicitar un presupuesto de reforma.")}`;

const ContactSection = () => {
  const [form, setForm] = useState({ nombre: "", telefono: "", mensaje: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hola, soy ${form.nombre}. Mi teléfono es ${form.telefono}. ${form.mensaje}`;
    window.open(`https://wa.me/34639226443?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <section className="py-16 md:py-24 bg-secondary" id="contacto">
      <div className="container max-w-xl">
        <div className="text-center mb-10">
          <p className="text-orange font-bold text-sm uppercase tracking-wider mb-2">Contacto</p>
          <h2 className="text-3xl md:text-4xl font-black text-foreground">Solicita tu presupuesto</h2>
        </div>
        <form onSubmit={handleSubmit} className="bg-background rounded-2xl p-8 shadow-lg border border-border space-y-5">
          <div>
            <label className="text-sm font-semibold text-foreground mb-1.5 block">Nombre</label>
            <input
              type="text"
              required
              value={form.nombre}
              onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))}
              className="w-full h-12 rounded-lg border border-input bg-background px-4 text-foreground focus:outline-none focus:ring-2 focus:ring-orange/50"
              placeholder="Tu nombre"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-foreground mb-1.5 block">Teléfono</label>
            <input
              type="tel"
              required
              value={form.telefono}
              onChange={e => setForm(f => ({ ...f, telefono: e.target.value }))}
              className="w-full h-12 rounded-lg border border-input bg-background px-4 text-foreground focus:outline-none focus:ring-2 focus:ring-orange/50"
              placeholder="Tu teléfono"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-foreground mb-1.5 block">Mensaje</label>
            <textarea
              value={form.mensaje}
              onChange={e => setForm(f => ({ ...f, mensaje: e.target.value }))}
              className="w-full h-28 rounded-lg border border-input bg-background px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-orange/50 resize-none"
              placeholder="Cuéntanos qué necesitas..."
            />
          </div>
          <Button variant="orange" size="lg" className="w-full text-lg py-6 rounded-xl" type="submit">
            <Send className="w-5 h-5" />
            Solicitar presupuesto
          </Button>
        </form>
        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <Button variant="whatsapp" size="lg" className="flex-1 py-5 rounded-xl" asChild>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-5 h-5" />
              WhatsApp directo
            </a>
          </Button>
          <Button variant="call" size="lg" className="flex-1 py-5 rounded-xl" asChild>
            <a href="tel:+34639226443">
              <Phone className="w-5 h-5" />
              Llamar ahora
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
