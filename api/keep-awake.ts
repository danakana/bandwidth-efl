// Runs once a day (see vercel.json). Free Supabase projects go to sleep after a week with no
// database activity, which takes the whole site down. This small read keeps the database awake.
export default async function handler(_req: unknown, res: { status(n: number): { json(o: unknown): void } }) {
  // Public values (the same ones in .env, safe in the browser).
  const url = process.env.VITE_SUPABASE_URL || "https://hxmxvjabrpbbmblnhamp.supabase.co";
  const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_53EL11C7NRZITWBwX7bEXA_ewn0lVsJ";
  if (!url || !key) return res.status(500).json({ ok: false, error: "missing settings" });
  const r = await fetch(`${url}/rest/v1/retention_checks?select=id&limit=1`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
  res.status(r.ok ? 200 : 502).json({ ok: r.ok, status: r.status, at: new Date().toISOString() });
}
