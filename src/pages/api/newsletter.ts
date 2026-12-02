import { randomBytes } from "node:crypto";
import type { NextApiRequest, NextApiResponse } from "next";
import { dbConfigured, getPool } from "@/lib/db";
import { clientIp, rateLimited } from "@/lib/rateLimit";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false });
  }

  const body = req.body ?? {};

  // Hidden field that only bots fill in.
  if (typeof body.website === "string" && body.website.trim()) {
    return res.status(200).json({ ok: true });
  }

  if (rateLimited(`newsletter:${clientIp(req)}`, 10, 60 * 60 * 1000)) {
    return res.status(429).json({ ok: false, error: "too_many" });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL.test(email) || email.length > 254) {
    return res.status(400).json({ ok: false, error: "invalid_email" });
  }

  if (!dbConfigured()) return res.status(503).json({ ok: false, error: "unavailable" });

  const locale = body.locale === "fr" ? "fr" : "en";
  const token = randomBytes(24).toString("hex");

  try {
    // A repeat sign-up keeps the same row. Signing up again after unsubscribing re-activates it.
    await getPool().execute(
      "INSERT INTO subscribers (email, token, locale) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE unsubscribed_at = NULL",
      [email, token, locale],
    );
  } catch (error) {
    console.error("newsletter: could not store the address", error);
    return res.status(500).json({ ok: false, error: "server" });
  }

  // The answer is the same for new and existing addresses, so nobody can probe who is subscribed.
  return res.status(200).json({ ok: true });
}
