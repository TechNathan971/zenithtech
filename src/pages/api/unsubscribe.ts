import type { RowDataPacket } from "mysql2";
import type { NextApiRequest, NextApiResponse } from "next";
import { dbConfigured, getPool } from "@/lib/db";
import { clientIp, rateLimited } from "@/lib/rateLimit";

const TOKEN = /^[a-f0-9]{48}$/;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false });
  }

  if (rateLimited(`unsubscribe:${clientIp(req)}`, 20, 60 * 60 * 1000)) {
    return res.status(429).json({ ok: false, error: "too_many" });
  }

  const token = typeof req.body?.token === "string" ? req.body.token.trim() : "";
  if (!TOKEN.test(token)) return res.status(400).json({ ok: false, error: "invalid" });
  if (!dbConfigured()) return res.status(503).json({ ok: false, error: "unavailable" });

  try {
    const pool = getPool();
    const [rows] = await pool.execute<RowDataPacket[]>(
      "SELECT id FROM subscribers WHERE token = ? LIMIT 1",
      [token],
    );
    if (rows.length === 0) return res.status(404).json({ ok: false, error: "not_found" });

    await pool.execute(
      "UPDATE subscribers SET unsubscribed_at = COALESCE(unsubscribed_at, NOW()) WHERE token = ?",
      [token],
    );
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("unsubscribe: failed", error);
    return res.status(500).json({ ok: false, error: "server" });
  }
}
