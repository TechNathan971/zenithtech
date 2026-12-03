import { randomBytes } from "node:crypto";
import type { NextApiRequest, NextApiResponse } from "next";
import { authConfigured, cookie, STATE_COOKIE } from "@/lib/session";

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  if (!authConfigured()) return res.redirect(302, "/sign-in?error=config");

  // A random value we get back from GitHub proves the sign-in started here.
  const state = randomBytes(16).toString("hex");
  res.setHeader("Set-Cookie", cookie(STATE_COOKIE, state, 600, "/api/auth"));

  const params = new URLSearchParams({
    client_id: process.env.GITHUB_CLIENT_ID ?? "",
    state,
    allow_signup: "false",
  });
  return res.redirect(302, `https://github.com/login/oauth/authorize?${params.toString()}`);
}