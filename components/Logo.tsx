"use client";
import { motion } from "framer-motion";

export function Logo() {
  return (
    <div className="flex items-center gap-2 select-none">
      <motion.div
        initial={{ rotate: -12, scale: 0.9, opacity: 0 }}
        animate={{ rotate: 0, scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 140, damping: 12 }}
        className="relative h-10 w-10 rounded-2xl shadow-soft"
        aria-label="Logo"
        style={{
          background: "linear-gradient(135deg,#5aa9ff,#a78bfa)",
          boxShadow: "0 10px 25px rgba(45, 105, 255, .25)",
        }}
      />
      <span className="ml-2 whitespace-nowrap text-base sm:text-lg md:text-xl font-extrabold">
        <span className="text-stitch-700">Irina</span>{" "}
        <span className="text-stitch-500">Zhurova</span>
      </span>
    </div>
  );
}

export default Logo;


