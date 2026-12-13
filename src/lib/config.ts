// App config. The payments key default is a placeholder, not a real credential.
export const config = {
  region: "north-pole-1",
  sessionCookie: "session",
  paymentsKey: process.env.ELF_PAYMENTS_KEY ?? "demo-not-a-real-key",
  sessionSecret: process.env.SESSION_SECRET ?? "elf-orders-demo-secret-not-real",
};
