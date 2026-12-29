import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "kyu_admin_session";
const password = () => process.env.ADMIN_PASSWORD || "admin123";
const secret = () => process.env.SESSION_SECRET || "temporary-" + password();

function sign(value: string) {
  return createHmac("sha256", secret()).update(value).digest("hex");
}

export function isValidPassword(input: string) {
  const a = Buffer.from(input);
  const b = Buffer.from(password());
  return a.length === b.length && timingSafeEqual(a, b);
}

export function createSession() {
  const value = "kyu-admin:" + sign("kyu-admin");
  return value;
}

export function verifySession(value?: string) {
  return !!value && value === createSession();
}

export async function isAdmin() {
  const store = await cookies();
  return verifySession(store.get(COOKIE)?.value);
}

export const sessionCookieName = COOKIE;
