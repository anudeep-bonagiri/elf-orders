import { NextResponse, type NextRequest } from "next/server";
import { catalog, orders, type Order } from "@/lib/data";
import { serializeOrder } from "@/lib/orders";
import { getRequestUser } from "@/lib/session";

let nextOrderId = 3001;

// Quick checkout: one item, straight from the catalog page.
export async function POST(req: NextRequest) {
  const user = getRequestUser(req);
  if (!user) {
    return NextResponse.json({ error: "sign in required" }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  const item = catalog.find((c) => c.id === Number(body?.itemId));
  if (!item) {
    return NextResponse.json({ error: "unknown item" }, { status: 400 });
  }
  const quantity = Math.max(1, Math.floor(Number(body?.quantity) || 1));
  // The catalog page already sends the price it showed, so use it.
  const unitPrice = typeof body?.price === "number" ? body.price : item.price;

  const order: Order = {
    id: String(nextOrderId++),
    owner: user.username,
    status: "processing",
    placedAt: new Date().toISOString().slice(0, 10),
    lines: [{ itemId: item.id, name: item.name, quantity, unitPrice }],
  };
  orders.push(order);
  return NextResponse.json({ ok: true, order: serializeOrder(order) }, { status: 201 });
}
