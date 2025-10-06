'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/sobre-ella", label: "Sobre mi" },
  { href: "/creaciones", label: "Creaciones" },
  { href: "/galeria", label: "Galería" },
  { href: "/ideas", label: "Ideas" },
  { href: "/contacto", label: "Contacto" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 paint-drip">
      <div className="glass">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" onClick={() => setOpen(false)}><Logo /></Link>
          <nav className="hidden md:flex items-center gap-2">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={`px-3 py-2 rounded-xl transition
                ${pathname === l.href ? "bg-stitch-500 text-white" : "hover:bg-stitch-100"}`}>
                {l.label}
              </Link>
            ))}
          </nav>
          <button className="md:hidden p-2 rounded-xl hover:bg-stitch-100" onClick={()=>setOpen(v=>!v)} aria-label="Abrir menú">
            <Menu />
          </button>
        </div>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            className="md:hidden border-t border-white/40"
          >
            <div className="px-4 py-3 flex flex-col gap-2">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="px-3 py-2 rounded-xl hover:bg-stitch-100"
                  onClick={()=>setOpen(false)}>
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </div>
    </header>
  );
}
