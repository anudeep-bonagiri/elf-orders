import { NextResponse } from "next/server";

// Diagnostics must never ship: runtime config includes secrets such as the payments key.
export async function GET() {
  return NextResponse.json({ error: "Not found" }, { status: 404 });
}
