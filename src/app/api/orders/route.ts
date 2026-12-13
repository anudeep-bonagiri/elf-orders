import { NextResponse, type NextRequest } from "next/server";
import { listOrdersForUser, serializeOrder } from "@/lib/orders";
import { getRequestUser } from "@/lib/session";

export async function GET(req: NextRequest) {
  const user = getRequestUser(req);
  if (!user) {
    return NextResponse.json({ error: "sign in required" }, { status: 401 });
  }
  return NextResponse.json({
    user: user.username,
    orders: listOrdersForUser(user).map(serializeOrder),
  });
}
