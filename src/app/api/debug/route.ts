import { NextResponse } from "next/server";
import { config } from "@/lib/config";

// Handy while setting up the shop. Never expose secrets here, and keep it off in production.
export async function GET() {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({
    ok: true,
    node: process.version,
    env: process.env.NODE_ENV,
    config: {
      region: config.region,
      sessionCookie: config.sessionCookie,
    },
  });
}
