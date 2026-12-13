import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { config } from "./config";
import { findUser, type User } from "./data";

function sign(username: string): string {
  return createHmac("sha256", config.sessionSecret).update(username).digest("hex");
}

export function createSessionValue(username: string): string {
  return `${username}.${sign(username)}`;
}

export function readSessionValue(value: string | undefined): User | null {
  if (!value) return null;
  const dot = value.lastIndexOf(".");
  if (dot <= 0) return null;
  const username = value.slice(0, dot);
  const given = Buffer.from(value.slice(dot + 1), "hex");
  const expected = Buffer.from(sign(username), "hex");
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  return findUser(username) ?? null;
}

// For route handlers.
export function getRequestUser(req: NextRequest): User | null {
  return readSessionValue(req.cookies.get(config.sessionCookie)?.value);
}

// For server components.
export async function getCurrentUser(): Promise<User | null> {
  const store = await cookies();
  return readSessionValue(store.get(config.sessionCookie)?.value);
}
