import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendWelcomeEmail(to: string, subject: string) {
  await transporter.sendMail({
    from: `"Cadastro" <${process.env.SMTP_USER}>`,
    to,
    subject,
    html: `<h2>${subject}</h2>
           <p>Seu e-mail <strong>${to}</strong> foi cadastrado corretamente.</p>`,
  });
}
