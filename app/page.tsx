import Hero from "@/components/Hero";
import Section from "@/components/Section";
import CraftCard from "@/components/CraftCard";

export default function Home() {
  const crafts = [
    { title: "ManosHallowen", img: "/images/manoshallowen.png", href: "/creaciones/llavero-fieltro", tag: "Hallowen" },
    { title: "Mochila Cazafantasmas", img: "/images/mochila.png", href: "/creaciones/llavero-fieltro", tag: "Hallowen" },
    
    
  ];
  return (
    <>
      <Hero />
      <Section title="Destacados" subtitle="Proyectos recientes que nos encantan">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {crafts.map((c)=>(<CraftCard key={c.title} {...c} />))}
        </div>
      </Section>
    </>
  )
}
