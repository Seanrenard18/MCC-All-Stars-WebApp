import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

// MatchForm - create or edit a match. Performances are stored as JSON on the match record for demo purposes.
// Props: initial (existing match), onSave, onCancel
export default function MatchForm({
  initial = null,
  onSave = () => {},
  onCancel = () => {},
}) {
  const [form, setForm] = useState({
    id: "",
    date: "",
    opponent: "",
    venue: "",
    type: "friendly",
    result: "",
    performances: [],
  });
  const [players, setPlayers] = useState([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (initial) setForm((prev) => ({ ...prev, ...initial }));
    // load players for performance rows
    const loadPlayers = async () => {
      try {
        const { data } = await supabase
          .from("players")
          .select("id,name")
          .order("jersey");
        setPlayers(data || []);
      } catch (err) {
        setPlayers([
          { id: "p1", name: "John Doe" },
          { id: "p2", name: "Maya Smith" },
        ]);
      }
    };
    loadPlayers();
  }, [initial]);

  function update(path, value) {
    setForm((prev) => ({ ...prev, [path]: value }));
  }

  function perfUpdate(index, key, value) {
    const copy = [...form.performances];
    copy[index] = { ...copy[index], [key]: value };
    setForm((prev) => ({ ...prev, performances: copy }));
  }

  function addPerfRow() {
    setForm((prev) => ({
      ...prev,
      performances: [
        ...prev.performances,
        { player_id: players[0]?.id || "", goals: 0, assists: 0, motm: false },
      ],
    }));
  }

  function removePerf(i) {
    setForm((prev) => ({
      ...prev,
      performances: prev.performances.filter((_, idx) => idx !== i),
    }));
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = {
        id: form.id || undefined,
        date: form.date,
        opponent: form.opponent,
        venue: form.venue,
        type: form.type,
        result: form.result || null,
        performances: form.performances,
      };
      const { data, error } = await supabase
        .from("matches")
        .upsert(payload)
        .select()
        .single();
      if (error) throw error;
      onSave(data);
    } catch (err) {
      console.warn("Match save failed (supabase):", err?.message || err);
      const fake = { ...form, id: form.id || "local_" + Date.now() };
      onSave(fake);
      setError("Saved locally — configure Supabase to persist.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSave} className="card p-4 space-y-3">
      <h3 className="font-semibold">{form.id ? "Edit match" : "Add match"}</h3>
      {error && <div className="text-red-600 text-sm">{error}</div>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <input
          type="datetime-local"
          value={form.date}
          onChange={(e) => update("date", e.target.value)}
          className="p-2 border rounded"
        />
        <input
          placeholder="Opponent"
          value={form.opponent}
          onChange={(e) => update("opponent", e.target.value)}
          className="p-2 border rounded"
        />
        <input
          placeholder="Venue"
          value={form.venue}
          onChange={(e) => update("venue", e.target.value)}
          className="p-2 border rounded"
        />
        <select
          value={form.type}
          onChange={(e) => update("type", e.target.value)}
          className="p-2 border rounded"
        >
          <option value="friendly">Friendly</option>
          <option value="league">League</option>
          <option value="tournament">Tournament</option>
        </select>
        <input
          placeholder="Result (e.g. W 3-1)"
          value={form.result}
          onChange={(e) => update("result", e.target.value)}
          className="p-2 border rounded col-span-2"
        />
      </div>

      <div>
        <div className="flex items-center justify-between">
          <h4 className="font-semibold">Player performances</h4>
          <button
            type="button"
            onClick={addPerfRow}
            className="px-2 py-1 bg-sky-500 text-white rounded"
          >
            Add row
          </button>
        </div>
        <div className="mt-2 space-y-2">
          {form.performances.map((p, idx) => (
            <div key={idx} className="flex gap-2 items-center">
              <select
                value={p.player_id}
                onChange={(e) => perfUpdate(idx, "player_id", e.target.value)}
                className="p-2 border rounded"
              >
                {players.map((pl) => (
                  <option key={pl.id} value={pl.id}>
                    {pl.name}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min="0"
                value={p.goals}
                onChange={(e) =>
                  perfUpdate(idx, "goals", Number(e.target.value))
                }
                className="p-2 border rounded w-24"
                placeholder="Goals"
              />
              <input
                type="number"
                min="0"
                value={p.assists}
                onChange={(e) =>
                  perfUpdate(idx, "assists", Number(e.target.value))
                }
                className="p-2 border rounded w-24"
                placeholder="Assists"
              />
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={p.motm}
                  onChange={(e) => perfUpdate(idx, "motm", e.target.checked)}
                />
                MOTM
              </label>
              <button
                type="button"
                onClick={() => removePerf(idx)}
                className="px-2 py-1 border rounded text-red-600"
              >
                Remove
              </button>
            </div>
          ))}
          {form.performances.length === 0 && (
            <div className="text-sm text-gray-500">No performances yet.</div>
          )}
        </div>
      </div>

      <div className="flex gap-2">
        <button
          className="px-3 py-2 bg-sky-500 text-white rounded"
          disabled={saving}
        >
          {saving ? "Saving…" : "Save"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-3 py-2 border rounded"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
