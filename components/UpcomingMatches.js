import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import MatchCard from "./MatchCard";

// UpcomingMatches - shows next matches (simple card list)
export default function UpcomingMatches({ limit = 5 }) {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const now = new Date().toISOString();
        const { data } = await supabase
          .from("matches")
          .select("*")
          .gte("date", now)
          .order("date")
          .limit(limit);
        setMatches(data || []);
      } catch (err) {
        setMatches([
          {
            id: "m-local-1",
            date: new Date(Date.now() + 3 * 24 * 3600 * 1000).toISOString(),
            opponent: "City United",
            venue: "Home",
            type: "league",
          },
          {
            id: "m-local-2",
            date: new Date(Date.now() + 10 * 24 * 3600 * 1000).toISOString(),
            opponent: "Rivals FC",
            venue: "Away",
            type: "friendly",
          },
        ]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [limit]);

  if (loading) return <div>Loading matches…</div>;

  return (
    <div>
      <h4 className="font-semibold mb-2">Upcoming matches</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {matches.map((m) => (
          <MatchCard key={m.id} match={m} />
        ))}
      </div>
    </div>
  );
}
