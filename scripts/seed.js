// Local seeding script to create sample data in Supabase for development.
// Usage: set SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY in env and run `npm run seed`.

const { createClient } = require("@supabase/supabase-js");

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in env");
  process.exit(1);
}

const supabase = createClient(url, key);

async function seed() {
  console.log("Seeding sample players...");
  await supabase.from("players").upsert([
    {
      id: "p1",
      name: "John Doe",
      jersey: 9,
      position: "Forward",
      photo: null,
      stats: { matches: 12, goals: 8, assists: 3 },
      dues: "Paid",
    },
    {
      id: "p2",
      name: "Maya Smith",
      jersey: 4,
      position: "Midfield",
      photo: null,
      stats: { matches: 14, goals: 3, assists: 6 },
      dues: "Committed",
    },
    {
      id: "p3",
      name: "Sam Lee",
      jersey: 1,
      position: "Goalkeeper",
      photo: null,
      stats: { matches: 10, goals: 0, assists: 0 },
      dues: "Pending",
    },
  ]);

  console.log("Seeding tournaments & matches...");
  await supabase.from("tournaments").upsert([
    { id: "t1", name: "Spring Cup", type: "tournament" },
    { id: "t2", name: "May Friendly Series", type: "friendly" },
  ]);

  await supabase.from("matches").upsert([
    {
      id: "m1",
      date: new Date().toISOString(),
      opponent: "Rivals FC",
      venue: "Home",
      result: "W 3-1",
      type: "friendly",
    },
    {
      id: "m2",
      date: new Date(Date.now() + 7 * 24 * 3600 * 1000).toISOString(),
      opponent: "City United",
      venue: "Away",
      result: null,
      type: "league",
    },
  ]);

  console.log("Done. Check your Supabase tables.");
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
