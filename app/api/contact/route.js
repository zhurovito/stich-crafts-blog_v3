import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Validador simple de email
function isEmail(s) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

export async function POST(req) {
  try {
    const { nombre, email, mensaje } = await req.json();

    if (!nombre || !email || !mensaje) {
      return NextResponse.json({ error: "Faltan campos" }, { status: 400 });
    }
    if (!isEmail(email)) {
      return NextResponse.json({ error: "Email no válido" }, { status: 400 });
    }

    const host = process.env.SMTP_HOST || "smtp.gmail.com";
    const port = Number(process.env.SMTP_PORT || 465); // 465 SSL, 587 STARTTLS
    const user = process.env.SMTP_USER || "";
    const pass = process.env.SMTP_PASS || "";
    const to   = process.env.CONTACT_TO || user;

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,   // true si usas 465
      auth: { user, pass },
    });

    // útil para ver credenciales/puertos al vuelo
    await transporter.verify();

    // Gmail no permite suplantar remitente. Usamos `from` = tu cuenta y `replyTo` = quien escribe
    const info = await transporter.sendMail({
      from: `"Blog Irina" <${user}>`,
      to,
      replyTo: `${nombre} <${email}>`,
      subject: `Nuevo mensaje del blog (de ${nombre})`,
      text: `De: ${nombre} <${email}>\n\n${mensaje}`,
    });

    return NextResponse.json({ ok: true, id: info.messageId });
  } catch (e) {
    return NextResponse.json(
      { error: e?.message || "Error enviando" },
      { status: 500 }
    );
  }
}
