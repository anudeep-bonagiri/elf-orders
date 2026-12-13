import { NextResponse } from "next/server";
import { catalog } from "@/lib/data";

export async function GET() {
  return NextResponse.json({ items: catalog });
}
