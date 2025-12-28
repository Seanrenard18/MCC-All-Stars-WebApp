// Simple API route to seed sample data using SUPABASE_SERVICE_ROLE_KEY - use for local development only.
import { createClient } from "@supabase/supabase-js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key)
    return res.status(500).json({ error: "Missing service role key in env" });
  const client = createClient(url, key);

  try {
    // create example players
    await client.from("players").upsert([
      {
        id: "p1",
        name: "John Doe",
        jersey: 9,
        position: "Forward",
        photo: null,
        stats: { matches: 12, goals: 8, assists: 3 },
      },
      {
        id: "p2",
        name: "Maya Smith",
        jersey: 4,
        position: "Midfield",
        photo: null,
        stats: { matches: 14, goals: 3, assists: 6 },
      },
    ]);
    // tournaments
    await client
      .from("tournaments")
      .upsert([{ id: "t1", name: "Spring Cup", type: "tournament" }]);
    // matches
    await client
      .from("matches")
      .upsert([
        {
          id: "m1",
          date: new Date().toISOString(),
          opponent: "Rivals FC",
          venue: "Home",
          result: "W 3-1",
          type: "friendly",
        },
      ]);

    return res.json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
