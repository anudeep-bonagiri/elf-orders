import { NextResponse, type NextRequest } from "next/server";
import { config } from "@/lib/config";
import { findUser } from "@/lib/data";
import { createSessionValue } from "@/lib/session";

// Demo sign-in: pick a user, no password. Fake accounts only.
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const user = typeof body?.user === "string" ? findUser(body.user) : undefined;
  if (!user) {
    return NextResponse.json({ error: "unknown user" }, { status: 400 });
  }
  const res = NextResponse.json({
    ok: true,
    user: { username: user.username, name: user.name, role: user.role },
  });
  res.cookies.set(config.sessionCookie, createSessionValue(user.username), {
    httpOnly: true,
    sameSite: "lax",
    secure: req.nextUrl.protocol === "https:",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return res;
}
