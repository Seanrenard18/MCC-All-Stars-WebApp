import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import PlayerForm from "./PlayerForm";
import PlayerCard from "./PlayerCard";

// PlayerList - shows a list of players with CRUD operations for admins/coaches
export default function PlayerList() {
  const [players, setPlayers] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showNew, setShowNew] = useState(false);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const { data } = await supabase
          .from("players")
          .select("*")
          .order("jersey");
        setPlayers(data || []);
      } catch (err) {
        console.warn(
          "Failed to load players from Supabase, falling back to sample data"
        );
        setPlayers([
          {
            id: "p1",
            name: "John Doe",
            jersey: 9,
            position: "Forward",
            photo: "",
            stats: { matches: 12, goals: 8, assists: 3 },
          },
          {
            id: "p2",
            name: "Maya Smith",
            jersey: 4,
            position: "Midfield",
            photo: "",
            stats: { matches: 14, goals: 3, assists: 6 },
          },
        ]);
      } finally {
        setLoading(false);
      }

      // load user role (simple client-side profile lookup)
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
    if (!confirm("Delete this player?")) return;
    try {
      const { error } = await supabase.from("players").delete().eq("id", id);
      if (error) throw error;
      setPlayers((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      alert("Failed to delete player on server. Removing locally.");
      setPlayers((prev) => prev.filter((p) => p.id !== id));
    }
  }

  function handleSaved(newPlayer) {
    // if id exists, update; else push
    setPlayers((prev) => {
      const found = prev.find((p) => p.id === newPlayer.id);
      if (found)
        return prev.map((p) => (p.id === newPlayer.id ? newPlayer : p));
      return [newPlayer, ...prev];
    });
    setEditing(null);
    setShowNew(false);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Players</h3>
        {role === "admin" || role === "coach" ? (
          <div className="flex gap-2">
            <button
              onClick={() => setShowNew(true)}
              className="px-3 py-2 bg-sky-500 text-white rounded"
            >
              Add player
            </button>
          </div>
        ) : null}
      </div>

      {showNew && (
        <PlayerForm onSave={handleSaved} onCancel={() => setShowNew(false)} />
      )}
      {editing && (
        <PlayerForm
          initial={editing}
          onSave={handleSaved}
          onCancel={() => setEditing(null)}
        />
      )}

      {loading ? (
        <div>Loading players…</div>
      ) : (
        <div className="grid gap-3">
          {players.map((p) => (
            <div key={p.id} className="flex items-center justify-between">
              <div className="flex-1">
                <PlayerCard player={p} />
              </div>
              <div className="flex gap-2 ml-4">
                {(role === "admin" || role === "coach") && (
                  <button
                    onClick={() => setEditing(p)}
                    className="px-2 py-1 border rounded"
                  >
                    Edit
                  </button>
                )}
                {role === "admin" && (
                  <button
                    onClick={() => handleDelete(p.id)}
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
