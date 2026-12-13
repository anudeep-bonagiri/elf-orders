import Link from "next/link";
import { BuyButton } from "@/components/BuyButton";
import { SignIn } from "@/components/SignIn";
import { catalog, formatPrice, orderTotal } from "@/lib/data";
import { listOrdersForUser } from "@/lib/orders";
import { getCurrentUser } from "@/lib/session";

export default async function Home() {
  const user = await getCurrentUser();
  const myOrders = user ? listOrdersForUser(user) : [];

  return (
    <>
      <h1>{user ? `Hello, ${user.name}` : "Welcome to Elf Orders"}</h1>
      <p className="muted">Pick a demo account. There are no passwords and no real customers.</p>
      <SignIn current={user?.username ?? null} />

      <h2>Gift catalog</h2>
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th className="num">Price</th>
            {user ? <th /> : null}
          </tr>
        </thead>
        <tbody>
          {catalog.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td className="num">{formatPrice(item.price)}</td>
              {user ? (
                <td className="num">
                  <BuyButton itemId={item.id} price={item.price} />
                </td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>

      {user ? (
        <section>
          <h2>Your orders</h2>
          {myOrders.length === 0 ? (
            <p className="muted">No orders yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Placed</th>
                  <th>Status</th>
                  <th className="num">Total</th>
                </tr>
              </thead>
              <tbody>
                {myOrders.map((o) => (
                  <tr key={o.id}>
                    <td>
                      <Link href={`/orders/${o.id}`}>{`#${o.id}`}</Link>
                    </td>
                    <td>{o.placedAt}</td>
                    <td>{o.status}</td>
                    <td className="num">{formatPrice(orderTotal(o))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      ) : null}

      {user?.role === "admin" ? (
        <section>
          <h2>Admin</h2>
          <p>
            <a href="/api/admin/export">Download customer export (JSON)</a>
          </p>
        </section>
      ) : null}
    </>
  );
}
