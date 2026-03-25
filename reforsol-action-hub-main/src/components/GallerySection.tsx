import imgCocina from "@/assets/trabajo-cocina.png";
import imgTerraza from "@/assets/trabajo-terraza.png";
import imgPintura from "@/assets/trabajo-pintura.png";
import imgAntesDespues from "@/assets/trabajo-antes-despues.png";
import imgPladur from "@/assets/trabajo-pladur.png";

const images = [
  { src: imgCocina, alt: "Reforma de cocina por Reforsol" },
  { src: imgTerraza, alt: "Reforma de terraza por Reforsol" },
  { src: imgPintura, alt: "Trabajo de pintura decorativa por Reforsol" },
  { src: imgAntesDespues, alt: "Antes y después de reforma de cocina" },
  { src: imgPladur, alt: "Trabajo de pladur por Reforsol" },
];

const GallerySection = () => (
  <section className="py-16 md:py-24" id="trabajos">
    <div className="container">
      <div className="text-center mb-12">
        <p className="text-orange font-bold text-sm uppercase tracking-wider mb-2">Nuestros trabajos</p>
        <h2 className="text-3xl md:text-4xl font-black text-foreground">Resultados que hablan por sí solos</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((img, i) => (
          <div key={i} className={`overflow-hidden rounded-xl ${i === 0 ? "col-span-2 md:col-span-1 md:row-span-2" : ""}`}>
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-110 cursor-pointer"
              loading="lazy"
              style={{ minHeight: "200px" }}
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default GallerySection;
