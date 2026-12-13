import { NextResponse } from "next/server";

// Diagnostics are for local development only; never expose them in a deployed build.
export async function GET() {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true, env: process.env.NODE_ENV });
}
