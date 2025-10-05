import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try{
    const { nombre, email, mensaje } = await req.json();
    if(!nombre || !email || !mensaje) {
      return new NextResponse("Faltan campos", { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    const info = await transporter.sendMail({
      from: process.env.CONTACT_FROM || "no-reply@stitchcrafts.local",
      to: process.env.CONTACT_TO,
      subject: `Nuevo mensaje del blog (de ${nombre})`,
      replyTo: email,
      text: `De: ${nombre} <${email}>
\n${mensaje}`
    });

    return NextResponse.json({ ok: true, id: info.messageId });
  }catch(e:any){
    console.error(e);
    return new NextResponse("No se pudo enviar el email. Revisa las variables de entorno.", { status: 500 });
  }
}
