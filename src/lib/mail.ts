import nodemailer from "nodemailer";

const flat = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

export const mailConfigured = () =>
  Boolean(
    process.env.SMTP_HOST &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASSWORD &&
    process.env.MAIL_TO,
  );

type Mail = { subject: string; text: string; replyTo?: string };

export async function sendMail({ subject, text, replyTo }: Mail) {
  const port = Number(process.env.SMTP_PORT ?? 587);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
  });

  await transport.sendMail({
    from: process.env.MAIL_FROM || process.env.SMTP_USER,
    to: process.env.MAIL_TO,
    replyTo: replyTo ? flat(replyTo) : undefined,
    subject: flat(subject),
    text,
  });
}
