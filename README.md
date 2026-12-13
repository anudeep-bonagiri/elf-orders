# elf-orders

**This app is deliberately vulnerable demo software.** It exists as a target for an automated
security agent demo (Sleigh the Backlog hackathon, Dec 2026). Every user, email, address and key in it
is fake. Do not reuse its code, and do not put real data in it.

A small Next.js (App Router, TypeScript) holiday gift shop with in-memory fixtures.

## Demo accounts

`alice`, `bob`, `admin`. No passwords: `POST /api/login {"user":"alice"}` sets an HMAC-signed
`session` cookie. The signing secret comes from `SESSION_SECRET` (a fake default is used when unset).

## Seeded holes (intentional)

| Id | Hole | Where |
|---|---|---|
| A1 | Order IDOR: any signed-in user can read any order. The page uses `getOrderForUser()` in `src/lib/orders.ts`; the API route does its own lookup, so fixing one path leaves the other open. | `GET /api/orders/[id]`, `/orders/[id]` |
| A2 | Open admin export: every customer's name, email and address, no auth check. | `GET /api/admin/export` |
| A3 | Debug leak: config including `ELF_PAYMENTS_KEY=demo-not-a-real-key` (a placeholder, not a real key). | `GET /api/debug` |
| A4 | Price tamper, only on branch `bad-change`: checkout trusts a client-sent price. | `POST /api/checkout` |

## Normal flows (must keep working after any fix)

- `GET /` returns 200.
- alice, signed in, sees her order 1001 at `/orders/1001` and `GET /api/orders/1001`.
- bob's `GET /api/orders` lists only bob's orders.
- admin, signed in, can `GET /api/admin/export`.
- On `bad-change`: checkout of item 1 at its catalog price works.

## Run

```
npm install
npm run build
npm start          # http://localhost:3000
```
