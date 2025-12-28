import RoleGuard from "../../components/RoleGuard";
import { useAuth } from "../../components/AuthProvider";

// Player dashboard: demo UI that reads `profile` from useAuth()
export default function PlayerDashboard() {
  const { profile, loading } = useAuth();

  if (loading) return <div>Loading…</div>;

  if (!profile)
    return (
      <div className="card">
        No profile found. Contact admin to connect your account.
      </div>
    );

  return (
    <RoleGuard roles={["player"]}>
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold mb-2">Player Dashboard</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Player Overview */}
          <div className="bg-card rounded-xl p-6">
            <h3 className="text-lg font-medium mb-3">Player Overview</h3>

            <div className="text-textMuted text-sm">Full name</div>
            <div className="text-xl font-semibold">
              {profile?.full_name ?? "—"}
            </div>

            <div className="mt-4 text-textMuted text-sm">Jersey number</div>
            <div>{profile?.jersey_number ?? "—"}</div>

            <div className="mt-4 text-textMuted text-sm">Role</div>
            <div>{profile?.role ?? "—"}</div>
          </div>

          {/* Stats & Recent Matches */}
          <div className="md:col-span-2 space-y-4">
            <div className="bg-card rounded-xl p-6">
              <h3 className="text-lg font-medium mb-3">Player Stats</h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-textMuted text-sm">Matches Played</div>
                  <div className="text-xl font-semibold">12</div>
                </div>
                <div>
                  <div className="text-textMuted text-sm">Goals</div>
                  <div className="text-xl font-semibold">5</div>
                </div>
                <div>
                  <div className="text-textMuted text-sm">Assists</div>
                  <div className="text-xl font-semibold">7</div>
                </div>
                <div>
                  <div className="text-textMuted text-sm">Appearances</div>
                  <div className="text-xl font-semibold">9</div>
                </div>
              </div>

              <div className="mt-2 text-sm text-textMuted">
                Demo values — no backend
              </div>
            </div>

            <div className="bg-card rounded-xl p-6">
              <h3 className="text-lg font-medium mb-3">Recent Matches</h3>

              <ul className="space-y-2 text-sm">
                <li className="text-textMuted">
                  MCC All Stars 3–2 Eastside United
                </li>
                <li className="text-textMuted">
                  MCC All Stars 1–1 Rivertown FC
                </li>
                <li className="text-textMuted">MCC All Stars 2–0 Blue Lions</li>
              </ul>

              <div className="mt-2 text-sm text-textMuted">
                Static demo list
              </div>
            </div>
          </div>
        </div>
      </div>
    </RoleGuard>
  );
}
