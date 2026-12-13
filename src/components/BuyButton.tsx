"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function BuyButton({ itemId, price }: { itemId: number; price: number }) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");

  async function buy() {
    setState("busy");
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ itemId, quantity: 1, price }),
    });
    setState(res.ok ? "done" : "error");
    router.refresh();
  }

  if (state === "done") return <span className="muted">Ordered</span>;
  return (
    <button className="secondary" disabled={state === "busy"} onClick={buy}>
      {state === "error" ? "Try again" : "Buy"}
    </button>
  );
}
