"use client";
import Image from "next/image";
import { HTMLAttributes } from "react";

type Deco = {
  src: string;
  width?: number;
  height?: number;
  className?: string;
  alt?: string;
};

type Props = HTMLAttributes<HTMLDivElement> & {
  items: Deco[];
  opacity?: number;
};

export default function SectionDecor({ items, opacity = 0.28, ...rest }: Props) {
  return (
    <div
      aria-hidden
      {...rest}
      className={`pointer-events-none absolute inset-0 -z-10 overflow-visible ${rest.className || ""}`}
      style={{ opacity }}
    >
      {items.map((d, i) => (
        <div key={i} className={d.className || ""}>
          <Image
            src={d.src}
            alt={d.alt || ""}
            width={d.width || 520}
            height={d.height || 520}
            className="select-none drop-shadow-xl"
            priority={false}
          />
        </div>
      ))}
    </div>
  );
}