'use client';
import { motion } from 'framer-motion';

export function Logo() {
  return (
    <motion.div
      initial={{ rotate: -8, scale: 0.95 }}
      animate={{ rotate: 0, scale: 1.5 }}
      transition={{ type: 'spring', stiffness: 120, damping: 10 }}
      className="flex items-center gap-2 select-none"
      aria-label="Stitch Crafts Logo"
    >
     
      <span className="text-lg md:text-xl font-extrabold tracking-tight">
        <span className="text-stitch-700">Irina</span>{" "}
        <span className="text-stitch-500">Zhurova</span>
      </span>
    </motion.div>
  );
}
