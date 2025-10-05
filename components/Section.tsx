import { ReactNode } from "react";

export default function Section({ title, subtitle, children }:{title:string, subtitle?:string, children:ReactNode}){
  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-stitch-700">{title}</h2>
        {subtitle && <p className="text-slate-600 mt-2">{subtitle}</p>}
      </div>
      <div className="grid gap-6">{children}</div>
    </section>
  )
}
