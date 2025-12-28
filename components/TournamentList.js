import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import MatchCard from "./MatchCard";

// TournamentList - list tournaments and group tournament matches
export default function TournamentList() {
  const [tournaments, setTournaments] = useState([]);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const { data: tData } = await supabase.from("tournaments").select("*");
        const { data: mData } = await supabase
          .from("matches")
          .select("*")
          .order("date");
        setTournaments(tData || []);
        setMatches(mData || []);
      } catch (err) {
        console.warn("Using fallback tournaments/matches data");
        setTournaments([{ id: "t1", name: "Spring Cup" }]);
        setMatches([
          {
            id: "m1",
            date: new Date().toISOString(),
            opponent: "Rivals FC",
            venue: "Home",
            type: "tournament",
          },
        ]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  function matchesFor(t) {
    return matches.filter(
      (m) =>
        m.type === "tournament" &&
        (m.tournament_id ? m.tournament_id === t.id : true)
    );
  }

  if (loading) return <div>Loading tournaments…</div>;

  return (
    <div>
      {tournaments.length === 0 && (
        <div className="card p-4">No tournaments</div>
      )}
      <div className="space-y-4">
        {tournaments.map((t) => (
          <div key={t.id} className="card p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">{t.name}</div>
                <div className="text-sm text-gray-600">
                  Type: {t.type || "tournament"}
                </div>
              </div>
              <div className="text-sm">Matches: {matchesFor(t).length}</div>
            </div>

            <div className="mt-3 grid sm:grid-cols-2 gap-2">
              {matchesFor(t).map((m) => (
                <MatchCard key={m.id} match={m} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
