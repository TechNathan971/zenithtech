import { timingSafeEqual } from "node:crypto";
import type { NextApiRequest, NextApiResponse } from "next";
import {
  authConfigured,
  cookie,
  createSessionValue,
  parseCookies,
  SESSION_COOKIE,
  SESSION_SECONDS,
  STATE_COOKIE,
} from "@/lib/session";

const sameText = (a: string, b: string) => {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!authConfigured()) return res.redirect(302, "/sign-in?error=config");

  const clearState = cookie(STATE_COOKIE, "", 0, "/api/auth");
  const fail = (reason: string) => {
    res.setHeader("Set-Cookie", clearState);
    return res.redirect(302, `/sign-in?error=${reason}`);
  };

  const code = typeof req.query.code === "string" ? req.query.code : "";
  const state = typeof req.query.state === "string" ? req.query.state : "";
  const saved = parseCookies(req.headers.cookie)[STATE_COOKIE] ?? "";

  if (!code || !state || !saved || !sameText(state, saved)) return fail("state");

  try {
    const tokenResponse = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
      }),
    });
    const tokenData = (await tokenResponse.json()) as { access_token?: string };
    if (!tokenData.access_token) return fail("github");

    // The token is used once to learn who signed in, and is never stored.
    const userResponse = await fetch("https://api.github.com/user", {
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
        Accept: "application/vnd.github+json",
        "User-Agent": "zenithtech-site",
      },
    });
    const user = (await userResponse.json()) as { id?: number; login?: string };
    if (typeof user.id !== "number" || typeof user.login !== "string") return fail("github");

    if (String(user.id) !== process.env.ADMIN_GITHUB_ID) return fail("denied");

    res.setHeader("Set-Cookie", [
      clearState,
      cookie(SESSION_COOKIE, createSessionValue(user.id, user.login), SESSION_SECONDS),
    ]);
    return res.redirect(302, "/admin");
  } catch (error) {
    console.error("auth: sign-in failed", error);
    return fail("github");
  }
}