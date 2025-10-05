import Image from "next/image";
import Link from "next/link";

export default function CraftCard({ title, img, href, tag }:{title:string, img:string, href:string, tag?:string}){
  return (
    <Link href={href} className="group rounded-2xl overflow-hidden glass">
      <div className="relative h-56">
        <Image src={img} alt={title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
        {tag && <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs bg-white/80">{tag}</span>}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg">{title}</h3>
        <p className="text-sm text-slate-600">Hazlo tú misma paso a paso.</p>
      </div>
    </Link>
  )
}
