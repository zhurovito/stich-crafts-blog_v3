import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req) {
  // Si no hay SMTP configurado, no intentes enviar
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return NextResponse.json({ ok: false, disabled: true }, { status: 200 });
  }

  try {
    const { nombre, email, mensaje } = await req.json();
    if (!nombre || !email || !mensaje) {
      return new NextResponse("Faltan campos", { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });

    const info = await transporter.sendMail({
      from: process.env.CONTACT_FROM || "no-reply@stitchcrafts.local",
      to: process.env.CONTACT_TO || process.env.SMTP_USER,
      subject: `Nuevo mensaje del blog (de ${nombre})`,
      replyTo: email,
      text: `De: ${nombre} <${email}>\n\n${mensaje}`,
    });

    return NextResponse.json({ ok: true, id: info.messageId });
  } catch (e) {
    console.error(e);
    return new NextResponse("No se pudo enviar el email.", { status: 500 });
  }
}
