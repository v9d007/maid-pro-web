/**
 * Canonical public site origin matching the live Vercel primary domain (`www.`).
 * Override via `NEXT_PUBLIC_SITE_URL` if deploying under another host.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.maidprosolution4you.in"
).replace(/\/+$/, "");
