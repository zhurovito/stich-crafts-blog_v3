import Section from "@/components/Section";
import Image from "next/image";

export const metadata = { title: "Irina Zhurova| Blog de Manualidades" };

const imgs = [1,2,3,4,5,6].map(i=>`/images/img${i}.svg`);

export default function Page(){
  return (
    <Section title="Galería" subtitle="Un mural de momentos creativos">
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
        {imgs.concat(imgs).map((src, idx)=>(
          <div key={idx} className="mb-4 break-inside-avoid rounded-2xl overflow-hidden glass">
            <div className="relative w-full h-64">
              <Image src={src} alt={`Galería ${idx+1}`} fill className="object-cover"/>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
