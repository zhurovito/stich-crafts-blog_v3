'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Hero(){
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-stitch-300 blur-3xl opacity-50"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="absolute -bottom-24 -right-24 h-[28rem] w-[28rem] rounded-full bg-stitch-purple blur-3xl opacity-30"
        />
      </div>
      <div className="max-w-6xl mx-auto px-4 py-20 md:py-28">
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 100, damping: 12 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight text-stitch-800"
        >
          Imagin@.Cre@.Construy-e
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mt-4 text-lg md:text-xl text-slate-700 max-w-2xl"
        >
          Ideas fáciles, reciclaje creativo y mucha fantasía dile adios a la TABLET!!!!.
        </motion.p>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-8 flex gap-4"
        >
          <Link href="/creaciones" className="px-5 py-3 rounded-xl bg-stitch-500 text-white font-semibold shadow-soft hover:shadow-lg transition">Ver creaciones</Link>
          <Link href="/ideas" className="px-5 py-3 rounded-xl bg-white/80 border border-white/60 hover:bg-white transition">Inspírame</Link>
        </motion.div>
      </div>
    </section>
  )
}
