import { NextResponse } from "next/server";
import { config } from "@/lib/config";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(config.sessionCookie);
  return res;
}
