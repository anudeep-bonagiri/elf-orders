import { NextResponse } from "next/server";
import { orders, users } from "@/lib/data";

// Customer export for the admin team.
export async function GET() {
  const customers = users
    .filter((u) => u.role === "customer")
    .map((u) => ({
      username: u.username,
      name: u.name,
      email: u.email,
      address: u.address,
      orderCount: orders.filter((o) => o.owner === u.username).length,
    }));
  return NextResponse.json({ exportedAt: new Date().toISOString(), customers });
}
