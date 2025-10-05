import Section from "@/components/Section";
import Image from "next/image";

export const metadata = { title: "Sobre ella | Stitch Crafts" };

export default function Page(){
  return (
    <Section title="Usa tu imaginación sin límites...." subtitle="Crea, creando con tus manos.....">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="glass p-6 rounded-2xl">
          <p className="leading-relaxed">
            ¡Hola!  soy Irina Zhurova y me encantan las manualidades: fieltro, papel, goma EVA, pintura...
            En este blog comparto mis creaciones y también ideas para que tú puedas hacer las tuyas.
            Me inspiran los colores azules de mi mascota favorita, Stitch, y me gusta mezclar texturas,
            brillos y todo lo que sea bonito y divertido.
          </p>
          <p className="mt-4 leading-relaxed">
            Aquí encontrarás proyectos paso a paso, plantillas descargables y retos mensuales.
            ¡Gracias por visitar y crear conmigo! 💙
          </p>
        </div>
        <div className="relative h-80 rounded-2xl overflow-hidden glass">
          <Image src="/images/irina1.png" alt="Foto creativa" fill className="object-cover" />
        </div>
      </div>
    </Section>
  )
}
