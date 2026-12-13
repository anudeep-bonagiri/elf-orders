import { NextResponse, type NextRequest } from "next/server";
import { orders, users } from "@/lib/data";
import { getRequestUser } from "@/lib/session";

// Customer export for the admin team.
export async function GET(req: NextRequest) {
  const user = getRequestUser(req);
  if (!user) {
    return NextResponse.json({ error: "sign in required" }, { status: 401 });
  }
  if (user.role !== "admin") {
    return NextResponse.json({ error: "admin only" }, { status: 403 });
  }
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
