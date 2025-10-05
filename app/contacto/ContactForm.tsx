// app/contacto/ContactForm.tsx
'use client';
import { useForm } from "react-hook-form";
import { useState } from "react";

type FormValues = { nombre:string; email:string; mensaje:string };

export default function ContactForm(){
  const { register, handleSubmit, reset, formState:{errors, isSubmitting} } = useForm<FormValues>();
  const [ok, setOk] = useState<string|null>(null);
  const [err, setErr] = useState<string|null>(null);

  const onSubmit = async (data:FormValues)=>{
    setOk(null); setErr(null);
    try{
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type":"application/json" },
        body: JSON.stringify(data)
      });
      if(!res.ok) throw new Error(await res.text());
      setOk("¡Mensaje enviado! Te responderemos pronto.");
      reset();
    }catch(e:any){
      setErr(e.message || "Error al enviar. Intenta más tarde.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass p-6 rounded-2xl grid gap-4">
      <label className="grid gap-1">
        <span className="font-semibold">Nombre</span>
        <input className="px-4 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-stitch-400"
               {...register("nombre", { required: true, minLength: 2 })} placeholder="Tu nombre" />
        {errors.nombre && <span className="text-pink-600 text-sm">Escribe tu nombre.</span>}
      </label>

      <label className="grid gap-1">
        <span className="font-semibold">Email</span>
        <input type="email" className="px-4 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-stitch-400"
               {...register("email", { required: true, pattern: /.+@.+\\..+/ })} placeholder="tu@email.com" />
        {errors.email && <span className="text-pink-600 text-sm">Email no válido.</span>}
      </label>

      <label className="grid gap-1">
        <span className="font-semibold">Mensaje</span>
        <textarea rows={5} className="px-4 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-stitch-400"
                  {...register("mensaje", { required: true, minLength: 10 })} placeholder="Cuéntanos en qué piensas..." />
        {errors.mensaje && <span className="text-pink-600 text-sm">Escribe un mensaje más largo.</span>}
      </label>

      <div className="flex items-center gap-3">
        <button disabled={isSubmitting} className="px-5 py-3 rounded-xl bg-stitch-500 text-white font-semibold disabled:opacity-60">
          {isSubmitting ? "Enviando..." : "Enviar"}
        </button>
        {ok && <span className="text-stitch-700">{ok}</span>}
        {err && <span className="text-pink-700">{err}</span>}
      </div>
    </form>
  );
}
