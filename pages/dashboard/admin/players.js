import RoleGuard from "../../../components/RoleGuard";
import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabaseClient";
import Card from "../../../components/Card";
import Link from "next/link";

export default function AdminPlayers() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await supabase
        .from("profiles")
        .select("id, full_name, role, jersey_number")
        .eq("role", "player")
        .order("full_name", { ascending: true });
      setProfiles(data || []);
    } catch (err) {
      console.warn(err);
      setError("Failed to load profiles.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <RoleGuard roles={["admin"]}>
      <div>
        <h2 className="text-xl font-semibold mb-2">
          Admin — Player Management
        </h2>

        <div className="mb-4 text-sm text-textMuted">
          Demo mode — showing approved players
        </div>

        {error && <div className="mb-4 text-sm text-yellow-400">{error}</div>}

        <Card className="p-4 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold">Players</h3>
              <div className="text-sm text-textMuted">
                Showing players from the profiles table
              </div>
            </div>
            <div className="flex gap-2">
              <Link
                href="/dashboard/admin"
                className="px-3 py-1 rounded bg-white/5 hover:bg-white/10"
              >
                Back
              </Link>
              <button onClick={loadData} className="px-3 py-1 rounded border">
                Refresh
              </button>
            </div>
          </div>
        </Card>

        <div className="overflow-x-auto">
          <table className="min-w-full bg-transparent">
            <thead>
              <tr className="text-left text-sm text-textMuted">
                <th className="p-3">Full name</th>
                <th className="p-3">Role</th>
                <th className="p-3">Jersey</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={3} className="p-4 text-sm text-gray-400">
                    Loading…
                  </td>
                </tr>
              )}

              {!loading && profiles.length === 0 && (
                <tr>
                  <td colSpan={3} className="p-4 text-sm text-gray-400">
                    No players to show
                  </td>
                </tr>
              )}

              {!loading &&
                profiles.map((p) => (
                  <tr key={p.id} className="border-t">
                    <td className="p-3">{p.full_name || "—"}</td>
                    <td className="p-3 text-sm">{p.role || "—"}</td>
                    <td className="p-3 text-sm">{p.jersey_number ?? "—"}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </RoleGuard>
  );
}
