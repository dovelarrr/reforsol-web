import { Star, Quote } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const reviews = [
  { name: "Vanessa Monterroso", time: "Hace 11 meses", text: "Reforsol es una empresa que ha superado mis expectativas. Me han hecho una reforma en casa de albañilería, electricidad y pintura y se ha quedado todo perfecto." },
  { name: "Gabriel Silva", time: "Hace 4 meses", text: "Me hicieron la reforma en el cuarto de baño, me quedó estupendo. Jesús es un profesional que se nota que le gusta su trabajo. Gracias!!" },
  { name: "Rocío Sánchez Alonso", time: "Hace 3 años", text: "Son un equipo estupendo, realmente fantásticos. El trato de sus trabajadores y la atención de 10. Trabajan muy bien, aportando ideas y aconsejando en todo momento. La pintura impecable y todas las reparaciones en perfecto estado." },
  { name: "Víctor Gómez Fernández", time: "Hace 2 años", text: "Excelente elección fue encargarle la reforma de mi terraza a Jesús. En todo momento aportando ideas y soluciones y meticulosos en la ejecución. Recomendable 100%. Un gran equipo y además muy buena persona." },
  { name: "Matilde Gallardo Sánchez", time: "Hace 3 años", text: "Empresa recomendable 100%. Muy buenos profesionales y excelente trato, además de ser muy formales. La relación calidad precio es también muy buena. Los he contratado para una remodelación en el local de mi negocio y he quedado muy contenta." },
  { name: "José María Madero", time: "Hace 2 años", text: "Después de más de veinte años pintándome a mí y a mis familiares y amigos, puedo decir que asesora y te da todas las ideas del mundo. Es también mi decorador, utiliza pinturas de gran calidad." },
  { name: "Ana Marzo Collano", time: "Hace 11 meses", text: "Excelente trabajo. Muy buenos acabados. Muy detallista. Polivalencia al máximo nivel: albañilería, fontanería, electricidad, carpintería." },
];

const Stars = () => (
  <div className="flex gap-0.5">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className="w-4 h-4 fill-orange text-orange" />
    ))}
  </div>
);

const ReviewsSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) { el.addEventListener("scroll", checkScroll); checkScroll(); }
    return () => el?.removeEventListener("scroll", checkScroll);
  }, []);

  const scroll = (dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <section className="py-16 md:py-24 bg-secondary" id="resenas">
      <div className="container">
        <div className="text-center mb-12">
          <p className="text-orange font-bold text-sm uppercase tracking-wider mb-2">Reseñas reales de Google</p>
          <h2 className="text-3xl md:text-4xl font-black text-foreground">Lo que dicen nuestros clientes</h2>
        </div>
        <div className="relative">
          {canScrollLeft && (
            <button onClick={() => scroll(-1)} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-background shadow-lg flex items-center justify-center hover:bg-muted transition-colors" aria-label="Anterior">‹</button>
          )}
          <div ref={scrollRef} className="flex gap-6 overflow-x-auto scroll-smooth pb-4 snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: "none" }}>
            {reviews.map((r, i) => (
              <div key={i} className="min-w-[300px] max-w-[340px] snap-start bg-background rounded-xl p-6 shadow-md border border-border flex flex-col gap-4 shrink-0">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-bold text-foreground">{r.name}</p>
                    <p className="text-xs text-muted-foreground">{r.time}</p>
                  </div>
                  <Quote className="w-6 h-6 text-orange/30" />
                </div>
                <Stars />
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">"{r.text}"</p>
              </div>
            ))}
          </div>
          {canScrollRight && (
            <button onClick={() => scroll(1)} className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-background shadow-lg flex items-center justify-center hover:bg-muted transition-colors" aria-label="Siguiente">›</button>
          )}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
