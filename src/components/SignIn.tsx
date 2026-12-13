"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const demoUsers = ["alice", "bob", "admin"];

export function SignIn({ current }: { current: string | null }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function signIn(user: string) {
    setBusy(true);
    await fetch("/api/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ user }),
    });
    setBusy(false);
    router.refresh();
  }

  async function signOut() {
    setBusy(true);
    await fetch("/api/logout", { method: "POST" });
    setBusy(false);
    router.refresh();
  }

  return (
    <div className="row">
      {demoUsers.map((u) => (
        <button
          key={u}
          className={u === current ? "" : "secondary"}
          disabled={busy || u === current}
          onClick={() => signIn(u)}
        >
          {u === current ? `Signed in as ${u}` : `Sign in as ${u}`}
        </button>
      ))}
      {current ? (
        <button className="secondary" disabled={busy} onClick={signOut}>
          Sign out
        </button>
      ) : null}
    </div>
  );
}
