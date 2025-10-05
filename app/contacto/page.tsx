// app/contacto/page.tsx
import Section from "@/components/Section";
import ContactForm from "./ContactForm";

export const metadata = { title: "Irina Zhurova| Blog de Manualidades" };

export default function Page(){
  return (
    <Section title="Contacto" subtitle="¿Tienes una idea o quieres saludar? ¡Escríbenos!">
      <ContactForm />
    </Section>
  );
}
