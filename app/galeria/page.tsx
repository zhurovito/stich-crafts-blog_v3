import Section from "@/components/Section";
import Image from "next/image";

export const metadata = { title: "Irina Zhurova | Blog de Manualidades" };

// 🛠️ Cambia el nombre aquí si tu imagen se llama distinto
const placeholder = "/images/enobras.png";

// Número de tarjetas que quieres mostrar
const CARD_COUNT = 6;

// Genera todas las cajas con la misma imagen
const imgs = Array.from({ length: CARD_COUNT }, () => placeholder);

export default function Page() {
  return (
    <Section title="Galería" subtitle="Un mural de momentos creativos">
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
        {imgs.map((src, idx) => (
          <div
            key={idx}
            className="mb-4 break-inside-avoid rounded-2xl overflow-hidden glass"
          >
            <div className="relative w-full h-64">
              <Image
                src={src}
                alt={`Galería ${idx + 1}`}
                fill
                className="object-cover"
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
              />
              {/* 💡 Si quieres un texto superpuesto en cada imagen, descomenta esto:
              <div className="absolute bottom-2 left-2 bg-black/50 text-white text-sm px-2 py-1 rounded">
                En obras
              </div> */}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

