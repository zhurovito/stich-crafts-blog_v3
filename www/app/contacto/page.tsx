// app/contacto/page.tsx
import Section from "@/components/Section";
import ContactForm from "./ContactForm";

export const metadata = { title: "Contacto | Stitch Crafts" };

export default function Page(){
  return (
    <Section title="Contacto" subtitle="¿Tienes una idea o quieres saludar? ¡Escríbenos!">
      <ContactForm />
    </Section>
  );
}
