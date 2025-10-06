import Section from "@/components/Section";
import CraftCard from "@/components/CraftCard";

export const metadata = { title: "Irina Zhurova| Blog de Manualidades" };

const items = [
  { title: "Mochila Cazafantasmas", img: "/images/mochila.png", href: "/creaciones/mochila", tag: "Accesorios" },
  { title: "Manos Hallowen", img: "/images/manoshallowen.png", href: "/creaciones/manos", tag: "Decoración" },
  { title: "Pinta la diagonal", img: "/images/cuadroestrella.png", href: "/creaciones/paisaje", tag: "Cuadros" },
  { title: "Tarjeta pop-up", img: "/images/enobras.png", href: "/creaciones/tarjeta-pop-up", tag: "Papel" },
  { title: "Bote portalápices", img: "/images/enobras.png", href: "/creaciones/portalapices", tag: "Reciclaje" },
];

export default function Page(){
  return (
    <Section title="Creaciones" subtitle="Paso a paso para hacer cosas preciosas">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((c)=>(<CraftCard key={c.title} {...c} />))}
      </div>
    </Section>
  )
}
