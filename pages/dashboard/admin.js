import RoleGuard from "../../components/RoleGuard";
import PlayerCard from "../../components/PlayerCard";
import UpcomingMatches from "../../components/UpcomingMatches";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabaseClient";

export default function AdminDashboard() {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from("players")
        .select("*")
        .order("jersey");
      setPlayers(data || []);
    };
    load();
  }, []);

  return (
    <RoleGuard roles={["admin"]}>
      <div>
        <h2 className="text-xl font-semibold mb-4">Admin Dashboard</h2>

        <div className="grid sm:grid-cols-3 gap-3 mb-6">
          <Link
            href="/dashboard/admin/players"
            className="card p-4 text-center"
          >
            Players Management
          </Link>
          <Link href="/dashboard/matches" className="card p-4 text-center">
            Matches & Performances
          </Link>
          <Link href="/dashboard/tournaments" className="card p-4 text-center">
            Tournaments
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div>
            <div className="mb-4">
              <button className="px-3 py-2 bg-sky-500 text-white rounded">
                Add player
              </button>
            </div>
            <div className="grid gap-3">
              {players.map((p) => (
                <PlayerCard player={p} key={p.id} />
              ))}
            </div>
          </div>

          <div>
            <UpcomingMatches />
          </div>
        </div>
      </div>
    </RoleGuard>
  );
}
