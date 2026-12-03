import type { ResultSetHeader } from "mysql2";
import type { NextApiRequest, NextApiResponse } from "next";
import { dbConfigured, getPool } from "@/lib/db";
import { mailConfigured, sendMail } from "@/lib/mail";
import { clientIp, rateLimited } from "@/lib/rateLimit";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false });
  }

  const body = req.body ?? {};

  // Hidden field that only bots fill in: pretend it worked and store nothing.
  if (text(body.website)) return res.status(200).json({ ok: true });

  if (rateLimited(`contact:${clientIp(req)}`, 5, 10 * 60 * 1000)) {
    return res.status(429).json({ ok: false, error: "too_many" });
  }

  const name = text(body.name);
  const email = text(body.email);
  const topic = text(body.topic) || "General";
  const message = text(body.message);
  const locale = body.locale === "fr" ? "fr" : "en";

  const valid =
    name.length > 0 &&
    name.length <= 120 &&
    EMAIL.test(email) &&
    email.length <= 254 &&
    topic.length <= 160 &&
    message.length >= 10 &&
    message.length <= 5000;
  if (!valid) return res.status(400).json({ ok: false, error: "invalid" });

  if (!dbConfigured()) return res.status(503).json({ ok: false, error: "unavailable" });

  let id: number;
  try {
    const [result] = await getPool().execute<ResultSetHeader>(
      "INSERT INTO contact_messages (name, email, topic, message, locale) VALUES (?, ?, ?, ?, ?)",
      [name, email, topic, message, locale],
    );
    id = result.insertId;
  } catch (error) {
    console.error("contact: could not store the message", error);
    return res.status(500).json({ ok: false, error: "server" });
  }

  let emailed = false;
  if (mailConfigured()) {
    try {
      await sendMail({
        subject: `[ZenithTech] ${topic} · ${name}`,
        replyTo: email,
        text: [
          "New message from the ZenithTech contact form",
          "",
          `Name: ${name}`,
          `Email: ${email}`,
          `Topic: ${topic}`,
          `Language: ${locale}`,
          "",
          message,
        ].join("\n"),
      });
      emailed = true;
      await getPool().execute("UPDATE contact_messages SET emailed = 1 WHERE id = ?", [id]);
    } catch (error) {
      console.error("contact: message stored, email failed", error);
    }
  }

  return res.status(201).json({ ok: true, emailed });
}
