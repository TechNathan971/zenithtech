import type { NextApiRequest, NextApiResponse } from "next";
import { dbConfigured, getPool } from "@/lib/db";

export default async function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Cache-Control", "no-store");

  if (!dbConfigured()) {
    return res.status(200).json({ status: "ok", database: "not-configured" });
  }

  try {
    await getPool().query("SELECT 1");
    return res.status(200).json({ status: "ok", database: "up" });
  } catch {
    return res.status(503).json({ status: "degraded", database: "down" });
  }
}
