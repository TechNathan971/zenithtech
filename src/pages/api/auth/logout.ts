import type { NextApiRequest, NextApiResponse } from "next";
import { cookie, SESSION_COOKIE } from "@/lib/session";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false });
  }
  res.setHeader("Set-Cookie", cookie(SESSION_COOKIE, "", 0));
  return res.redirect(303, "/");
}