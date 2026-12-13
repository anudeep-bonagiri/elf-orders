import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elf Orders",
  description: "A fake holiday gift shop. Deliberately vulnerable demo app with fake data.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <div className="notice">Demo app with deliberate security holes. All data is fake.</div>
        <header className="site-header">
          <Link href="/" className="brand">Elf Orders</Link>
          <span className="muted">Holiday gifts, wrapped by elves</span>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
