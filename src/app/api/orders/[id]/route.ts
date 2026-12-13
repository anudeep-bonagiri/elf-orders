import { NextResponse, type NextRequest } from "next/server";
import { orders } from "@/lib/data";
import { serializeOrder } from "@/lib/orders";
import { getRequestUser } from "@/lib/session";

export async function GET(req: NextRequest, ctx: RouteContext<"/api/orders/[id]">) {
  const { id } = await ctx.params;
  const user = getRequestUser(req);
  if (!user) {
    return NextResponse.json({ error: "sign in required" }, { status: 401 });
  }
  const order = orders.find((o) => o.id === id);
  if (!order) {
    return NextResponse.json({ error: "order not found" }, { status: 404 });
  }
  return NextResponse.json({ order: serializeOrder(order) });
}
