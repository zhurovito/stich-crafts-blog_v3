import ContactForm from "./ContactForm";

export default function ContactoPage() {
  return (
    <section className="py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-3">Contacto</h1>
        <p className="mb-8">¿Tienes una idea o quieres saludar? ¡Escríbenos!</p>
        <ContactForm />
      </div>
    </section>
  );
}
