import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import MatchForm from "./MatchForm";
import MatchCard from "./MatchCard";

// MatchList - list of matches with CRUD operations (roles: admin/coach)
export default function MatchList() {
  const [matches, setMatches] = useState([]);
  const [showNew, setShowNew] = useState(false);
  const [editing, setEditing] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const { data } = await supabase
          .from("matches")
          .select("*")
          .order("date");
        setMatches(data || []);
      } catch (err) {
        console.warn("Failed to load matches, using sample data");
        setMatches([
          {
            id: "m1",
            date: new Date(Date.now() + 3 * 24 * 3600 * 1000).toISOString(),
            opponent: "City United",
            venue: "Home",
            type: "league",
            result: null,
          },
          {
            id: "m2",
            date: new Date(Date.now() + 10 * 24 * 3600 * 1000).toISOString(),
            opponent: "Rivals FC",
            venue: "Away",
            type: "friendly",
            result: null,
          },
        ]);
      } finally {
        setLoading(false);
      }

      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session) {
          const { data: profile } = await supabase
            .from("profiles")
            .select("role")
            .eq("id", session.user.id)
            .single();
          setRole(profile?.role);
        }
      } catch (e) {
        /* ignore */
      }
    }
    load();
  }, []);

  async function handleDelete(id) {
    if (!confirm("Delete this match?")) return;
    try {
      const { error } = await supabase.from("matches").delete().eq("id", id);
      if (error) throw error;
      setMatches((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      alert("Could not delete on server. Removing locally.");
      setMatches((prev) => prev.filter((m) => m.id !== id));
    }
  }

  function handleSaved(saved) {
    setMatches((prev) => {
      const found = prev.find((m) => m.id === saved.id);
      if (found) return prev.map((m) => (m.id === saved.id ? saved : m));
      return [saved, ...prev];
    });
    setShowNew(false);
    setEditing(null);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Matches</h3>
        {(role === "admin" || role === "coach") && (
          <div className="flex gap-2">
            <button
              onClick={() => setShowNew(true)}
              className="px-3 py-2 bg-sky-500 text-white rounded"
            >
              Add match
            </button>
          </div>
        )}
      </div>

      {showNew && (
        <MatchForm onSave={handleSaved} onCancel={() => setShowNew(false)} />
      )}
      {editing && (
        <MatchForm
          initial={editing}
          onSave={handleSaved}
          onCancel={() => setEditing(null)}
        />
      )}

      {loading ? (
        <div>Loading matches…</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {matches.map((m) => (
            <div key={m.id} className="flex gap-4 items-start">
              <div className="flex-1">
                <MatchCard match={m} />
              </div>
              <div className="flex gap-2 items-start">
                {(role === "admin" || role === "coach") && (
                  <button
                    onClick={() => setEditing(m)}
                    className="px-2 py-1 border rounded"
                  >
                    Edit
                  </button>
                )}
                {role === "admin" && (
                  <button
                    onClick={() => handleDelete(m.id)}
                    className="px-2 py-1 border rounded text-red-600"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
