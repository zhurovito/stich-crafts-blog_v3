import Section from "@/components/Section";

export const metadata = { title: "Irina Zhurova| Blog de Manualidades" };

const ideas = [
  { title: "Recicla tapones", text: "Usa tapones de plástico para crear mosaicos de colores." },
  { title: "Papel marmolado", text: "Mezcla espuma de afeitar y pintura para un efecto mágico." },
  { title: "Cajas sorpresa", text: "Decora cajas con pegatinas y papel brillante para regalos." },
  { title: "Sellos caseros", text: "Corta formas en goma EVA y pégalas a tapones." },
  { title: "Tarros de la calma", text: "Agua, purpurina y colorante para relajarte." },
];

export default function Page(){
  return (
    <Section title="Ideas" subtitle="Inspiraciones rápidas para crear hoy">
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {ideas.map((i)=>(
          <li key={i.title} className="glass p-5 rounded-2xl">
            <h3 className="font-bold text-lg text-stitch-700">{i.title}</h3>
            <p className="text-slate-700 mt-2">{i.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
