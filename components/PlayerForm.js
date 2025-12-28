import { useState, useEffect } from "react";
import { supabase } from "../lib/supabaseClient";

// PlayerForm - used for creating or editing a player
// Props:
// - initial: object with existing player values for edit (optional)
// - onSave: callback called with saved player data
// - onCancel: optional cancel callback
export default function PlayerForm({
  initial = null,
  onSave = () => {},
  onCancel = () => {},
}) {
  const [form, setForm] = useState({
    id: "",
    name: "",
    jersey: "",
    position: "",
    photo: "",
    stats: { matches: 0, goals: 0, assists: 0, motm: 0 },
    attendance: "unknown",
    dues: "Pending",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (initial) {
      setForm({
        ...initial,
        stats: initial.stats || { matches: 0, goals: 0, assists: 0, motm: 0 },
      });
    }
  }, [initial]);

  function update(path, value) {
    if (path.startsWith("stats.")) {
      const key = path.split(".")[1];
      setForm((prev) => ({ ...prev, stats: { ...prev.stats, [key]: value } }));
    } else {
      setForm((prev) => ({ ...prev, [path]: value }));
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      // upsert to Supabase players table
      const payload = {
        id: form.id || undefined,
        name: form.name,
        jersey: Number(form.jersey) || null,
        position: form.position,
        photo: form.photo || null,
        stats: form.stats,
        attendance: form.attendance,
        dues: form.dues,
      };

      const { data, error } = await supabase
        .from("players")
        .upsert(payload)
        .select()
        .single();

      if (error) throw error;
      onSave(data);
    } catch (err) {
      // fallback if Supabase not configured: return simulated object
      console.warn("Save player failed (supabase):", err.message || err);
      const fake = { ...form, id: form.id || "local_" + Date.now() };
      onSave(fake);
      setError(
        "Using local save fallback. Configure Supabase to persist data."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-3 card p-4">
      <h3 className="font-semibold">
        {form.id ? "Edit player" : "Add player"}
      </h3>
      {error && <div className="text-sm text-red-600">{error}</div>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <input
          placeholder="Name"
          value={form.name}
          className="p-2 border rounded"
          onChange={(e) => update("name", e.target.value)}
          required
        />
        <input
          placeholder="Jersey #"
          value={form.jersey}
          className="p-2 border rounded"
          onChange={(e) => update("jersey", e.target.value)}
        />
        <input
          placeholder="Position"
          value={form.position}
          className="p-2 border rounded"
          onChange={(e) => update("position", e.target.value)}
        />
        <input
          placeholder="Photo URL (optional)"
          value={form.photo}
          className="p-2 border rounded"
          onChange={(e) => update("photo", e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <input
          type="number"
          min="0"
          placeholder="Matches"
          value={form.stats.matches}
          className="p-2 border rounded"
          onChange={(e) => update("stats.matches", Number(e.target.value))}
        />
        <input
          type="number"
          min="0"
          placeholder="Goals"
          value={form.stats.goals}
          className="p-2 border rounded"
          onChange={(e) => update("stats.goals", Number(e.target.value))}
        />
        <input
          type="number"
          min="0"
          placeholder="Assists"
          value={form.stats.assists}
          className="p-2 border rounded"
          onChange={(e) => update("stats.assists", Number(e.target.value))}
        />
        <input
          type="number"
          min="0"
          placeholder="MOTM"
          value={form.stats.motm}
          className="p-2 border rounded"
          onChange={(e) => update("stats.motm", Number(e.target.value))}
        />
      </div>

      <div className="flex gap-2 items-center">
        <label className="text-sm">Attendance</label>
        <select
          value={form.attendance}
          onChange={(e) => update("attendance", e.target.value)}
          className="p-2 border rounded"
        >
          <option value="unknown">Unknown</option>
          <option value="present">Present</option>
          <option value="absent">Absent</option>
        </select>
        <label className="text-sm">Dues</label>
        <select
          value={form.dues}
          onChange={(e) => update("dues", e.target.value)}
          className="p-2 border rounded"
        >
          <option>Committed</option>
          <option>Paid</option>
          <option>Pending</option>
        </select>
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
