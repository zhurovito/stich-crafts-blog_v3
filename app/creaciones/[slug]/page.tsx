import Section from "@/components/Section";
import Image from "next/image";
import { notFound } from "next/navigation";

const content: Record<string, {title:string, steps:string[], img:string}> = {

"mochila": {
    title: "Mochila",
    img: "/images/mochila.png",
    steps: [
      "Cogemos una caja rectangular negra o pintada.",
      "Yogur o complentos de botellas, chapas todo en negro.",
      "Dos tapers , dos botones blancos y dos rosas.",
      "Rellena con algodón y cierra la costura.",
      "Añade la anilla para llavero. ¡Listo!"
    ]
  },
  "manos": {
    title: "Manos Hallowen",
    img: "/images/manoshallowen.png",
    steps: [
      "Pinta tu mano de pintura roja .",
      "Pon tu mano en una hoja de papel.",
      "Presionala sobre la hoja y quitala",
      "Déjala secar.",
      "Recortar y ¡Listo!"
    ]
  },
  "paisaje": {
    title: "Paisaje en perspectiva diagonal ",
    img: "/images/cuadroestrella1.png",
    steps: [
      "Imagina escenario y rompe las reglas .",
      "Pon el foco un un elemento,la estrella, por ejemplo",
      "Cambia las lineas , ponlas diagonales en el boceto",
      "Ponte a pintar con colores pasteles.",
      "Todo menos el elemnto a destacar, ese un color vivo y fuerte"
    ]
  },
  "tarjeta-pop-up": {
    title: "Tarjeta pop-up",
    img: "/images/img2.svg",
    steps: [
      "Dobla una cartulina por la mitad.",
      "Corta dos líneas en el doblez y empuja hacia dentro.",
      "Decora con recortes y pegatinas.",
      "Escribe tu mensaje y añade purpurina."
    ]
  },
  "portalapices": {
    title: "Bote portalápices reciclado",
    img: "/images/img3.svg",
    steps: [
      "Limpia un bote de conserva.",
      "Forra con papel bonito o tela.",
      "Pega cintas o botones para decorar.",
      "Protege con barniz al agua."
    ]
  }
};

export default function Page({ params }:{ params: { slug: string } }){
  const item = content[params.slug];
  if(!item) return notFound();

  return (
    <Section title={item.title} subtitle="Tutorial paso a paso">
      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div className="relative h-80 rounded-2xl overflow-hidden glass">
          <Image src={item.img} alt={item.title} fill className="object-cover" />
        </div>
        <ol className="glass p-6 rounded-2xl list-decimal list-inside space-y-2">
          {item.steps.map((s,i)=>(<li key={i}>{s}</li>))}
        </ol>
      </div>
    </Section>
  )
}
