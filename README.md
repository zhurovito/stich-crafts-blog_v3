# Stitch Crafts Blog (Next.js + Tailwind + Framer Motion)

Un blog profesional y muy creativo para una artista de 11 años de manualidades.
Paleta inspirada en **Stitch** (azules con toques rosa y lila).

## 🚀 Cómo arrancar

1) Instala dependencias
```bash
npm install
```

2) Copia el ejemplo de entorno y edítalo con tus credenciales SMTP
```bash
cp .env.local.example .env.local
# Edita .env.local y pon CONTACT_TO a tu correo real
```

3) Modo desarrollo
```bash
npm run dev
```

4) Abre en el navegador
```
http://localhost:3000
```

## ✉️ Formulario de contacto
Usa el endpoint `/api/contact` con **Nodemailer**. Configura en `.env.local`:
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`
- `CONTACT_TO` (tu correo de destino)
- `CONTACT_FROM` (opcional)

## 📁 Estructura
- `app/` — App Router con rutas: inicio, sobre-ella, creaciones, galeria, ideas, contacto.
- `components/` — Navbar, Hero, tarjetas, secciones reutilizables.
- `public/images/` — Imágenes de ejemplo (SVG). Reemplázalas por fotos reales.
- `app/api/contact/route.ts` — API para enviar emails.

## 🎨 Estilo y efectos
- **Tailwind CSS** para diseño.
- Efectos de **Framer Motion** en el hero y el menú.
- Estética tipo “glass” con sombras suaves y gradientes azul/lila.

## 📦 Producción
```bash
npm run build
npm start
```

¡A crear! 💙
