export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/50">
      <div className="max-w-6xl mx-auto px-4 py-10 text-sm text-slate-600 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} Zhurova web's — Hecho con ❤️ y mucha imaginación.</p>
        <p className="opacity-80">(Derechos Reservados Zhurovs Family).</p>
      </div>
    </footer>
  );
}
