"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";

type FormValues = { nombre: string; email: string; mensaje: string };

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ mode: "onBlur" });

  const [serverMsg, setServerMsg] = useState<string | null>(null);

  const onSubmit = async (data: FormValues) => {
    setServerMsg(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body?.error || "No se pudo enviar el mensaje.");
      setServerMsg("¡Mensaje enviado con éxito! ✅");
      reset();
    } catch (err: any) {
      setServerMsg(err.message || "Error enviando el mensaje.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-2xl">
      {/* Nombre */}
      <div>
        <label className="block text-sm font-medium">Nombre</label>
        <input
          className="mt-1 w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-stitch-400"
          placeholder="Tu nombre"
          {...register("nombre", { required: "El nombre es obligatorio" })}
        />
        {errors.nombre && (
          <p className="text-sm text-pink-600 mt-1">{errors.nombre.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium">Email</label>
        <input
          type="email"
          className="mt-1 w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-stitch-400"
          placeholder="tucorreo@dominio.com"
          {...register("email", {
            required: "El email es obligatorio",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Email no válido",
            },
          })}
        />
        {errors.email && (
          <p className="text-sm text-pink-600 mt-1">{errors.email.message}</p>
        )}
      </div>

      {/* Mensaje */}
      <div>
        <label className="block text-sm font-medium">Mensaje</label>
        <textarea
          className="mt-1 w-full rounded-xl border px-4 py-3 min-h-[120px] outline-none focus:ring-2 focus:ring-stitch-400"
          placeholder="Cuéntanos tu idea..."
          {...register("mensaje", { required: "Escribe un mensaje" })}
        />
        {errors.mensaje && (
          <p className="text-sm text-pink-600 mt-1">{errors.mensaje.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="px-5 py-2.5 rounded-xl bg-stitch-500 text-white font-semibold shadow hover:brightness-110 disabled:opacity-60"
      >
        {isSubmitting ? "Enviando..." : "Enviar"}
      </button>

      {serverMsg && <p className="text-sm mt-2">{serverMsg}</p>}
    </form>
  );
}

