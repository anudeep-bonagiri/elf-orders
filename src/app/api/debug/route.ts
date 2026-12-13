import { NextResponse } from "next/server";
import { config } from "@/lib/config";

// Handy while setting up the shop.
export async function GET() {
  return NextResponse.json({
    ok: true,
    node: process.version,
    env: process.env.NODE_ENV,
    config: {
      region: config.region,
      sessionCookie: config.sessionCookie,
      ELF_PAYMENTS_KEY: config.paymentsKey,
    },
  });
}
