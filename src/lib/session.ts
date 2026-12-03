import { createHmac, timingSafeEqual } from "node:crypto";
import type { IncomingMessage } from "node:http";

export const SESSION_COOKIE = "zt_session";
export const STATE_COOKIE = "zt_oauth_state";
export const SESSION_SECONDS = 8 * 60 * 60;

export type Session = { id: number; login: string; exp: number };

const secret = () => process.env.SESSION_SECRET ?? "";

export const authConfigured = () =>
  Boolean(
    process.env.GITHUB_CLIENT_ID &&
      process.env.GITHUB_CLIENT_SECRET &&
      process.env.ADMIN_GITHUB_ID &&
      secret().length >= 32,
  );

const sign = (payload: string) => createHmac("sha256", secret()).update(payload).digest("base64url");

export function createSessionValue(id: number, login: string) {
  const session: Session = {
    id,
    login,
    exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS,
  };
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function readSessionValue(value: string | undefined): Session | null {
  if (!value || secret().length < 32) return null;

  const [payload, signature] = value.split(".");
  if (!payload || !signature) return null;

  const given = Buffer.from(signature);
  const expected = Buffer.from(sign(payload));
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;

  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString()) as Session;
    if (
      typeof session.id !== "number" ||
      typeof session.login !== "string" ||
      typeof session.exp !== "number"
    ) {
      return null;
    }
    if (session.exp < Math.floor(Date.now() / 1000)) return null;
    // Even a valid cookie only counts while it belongs to the allowed admin.
    if (String(session.id) !== process.env.ADMIN_GITHUB_ID) return null;
    return session;
  } catch {
    return null;
  }
}

export function parseCookies(header: string | undefined) {
  const cookies: Record<string, string> = {};
  for (const part of (header ?? "").split(";")) {
    const index = part.indexOf("=");
    if (index < 0) continue;
    cookies[part.slice(0, index).trim()] = part.slice(index + 1).trim();
  }
  return cookies;
}

export function getSession(req: IncomingMessage) {
  return readSessionValue(parseCookies(req.headers.cookie)[SESSION_COOKIE]);
}

export function cookie(name: string, value: string, maxAgeSeconds: number, path = "/") {
  const parts = [
    `${name}=${value}`,
    `Path=${path}`,
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${maxAgeSeconds}`,
  ];
  if (process.env.NODE_ENV === "production") parts.push("Secure");
  return parts.join("; ");
}