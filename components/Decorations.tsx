"use client";
import { motion } from "framer-motion";

export default function Decorations() {
  // Todo está en SVG para que pese poquísimo y sea súper nítido en móvil/retina
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Lápiz 1 (izquierda) */}
      <motion.svg
        initial={{ rotate: -8, y: -30, opacity: 0 }}
        animate={{ rotate: -4, y: 0, opacity: 0.18 }}
        transition={{ duration: 1.2, type: "spring", stiffness: 80, damping: 18 }}
        width="420" height="420" viewBox="0 0 210 210"
        className="hidden sm:block absolute -left-12 top-16"
      >
        <defs>
          <linearGradient id="pencilBlue" x1="0" x2="1">
            <stop offset="0%" stopColor="#5aa9ff" />
            <stop offset="100%" stopColor="#2a85ff" />
          </linearGradient>
        </defs>
        {/* Cuerpo */}
        <rect x="28" y="60" width="120" height="26" rx="8" fill="url(#pencilBlue)" />
        {/* Madera */}
        <polygon points="148,60 172,73 148,86" fill="#f7d7a2" />
        {/* Mina */}
        <polygon points="172,73 182,73 174,79" fill="#2f2f2f" />
        {/* Goma */}
        <rect x="18" y="58" width="20" height="30" rx="6" fill="#ff80b5" />
        <rect x="18" y="58" width="20" height="30" rx="6" fill="#fff" opacity=".1" />
      </motion.svg>

      {/* Lápiz 2 (derecha) */}
      <motion.svg
        initial={{ rotate: 10, y: 40, opacity: 0 }}
        animate={{ rotate: 6, y: 0, opacity: 0.16 }}
        transition={{ duration: 1.2, delay: 0.1, type: "spring", stiffness: 80, damping: 18 }}
        width="520" height="520" viewBox="0 0 240 240"
        className="hidden lg:block absolute -right-16 top-24"
      >
        <defs>
          <linearGradient id="pencilPurple" x1="0" x2="1">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#7c6ee6" />
          </linearGradient>
        </defs>
        <rect x="36" y="120" width="150" height="30" rx="10" fill="url(#pencilPurple)" />
        <polygon points="186,120 210,135 186,150" fill="#f7d7a2" />
        <polygon points="210,135 220,135 212,141" fill="#2f2f2f" />
        <rect x="20" y="116" width="22" height="38" rx="8" fill="#ffd2e8" />
      </motion.svg>

      {/* Bote de pintura (arriba a la derecha) */}
      <motion.svg
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.16 }}
        transition={{ duration: 1, delay: 0.2 }}
        width="220" height="220" viewBox="0 0 120 120"
        className="hidden sm:block absolute right-4 sm:right-8 top-6"
      >
        <defs>
          <linearGradient id="paintCan" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#e6f2ff" />
            <stop offset="100%" stopColor="#bfdcff" />
          </linearGradient>
        </defs>
        <rect x="20" y="25" width="80" height="70" rx="10" fill="url(#paintCan)" stroke="#2a85ff" strokeWidth="2" />
        <rect x="24" y="20" width="72" height="10" rx="5" fill="#2a85ff" />
        {/* gota */}
        <path d="M75 55 C 80 65, 78 75, 70 85 C 65 90, 60 90, 58 85 C 56 78, 64 68, 70 60 Z"
          fill="#5aa9ff" opacity=".9" />
      </motion.svg>
    </div>
  );
}
