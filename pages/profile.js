import Card from "../components/Card";
import { useAuth } from "../components/AuthProvider";
import { useRouter } from "next/router";
import RoleGuard from "../components/RoleGuard";

export default function Profile() {
  const { user, profile, loading, signOut } = useAuth();
  const router = useRouter();

  if (loading) return <div>Loading…</div>;
  if (!user)
    return (
      <div className="card">
        <p className="text-sm">You must be signed in to view your profile.</p>
      </div>
    );

  return (
    <RoleGuard roles={["player", "coach", "admin"]}>
      <div className="max-w-2xl mx-auto">
        <Card className="p-6">
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-primary text-black flex items-center justify-center font-extrabold text-2xl">
                #{profile?.jersey_number ?? "—"}
              </div>
              <div>
                <h1 className="text-xl font-extrabold">
                  {profile?.full_name ?? "—"}
                </h1>
                <div className="text-sm text-textMuted">
                  {profile?.role ?? "—"}
                </div>
              </div>
            </div>

            <div>
              <div className="text-sm text-textMuted">Email</div>
              <div className="font-medium mb-3">{user.email}</div>
              <button
                onClick={async () => {
                  await signOut();
                  router.push("/login");
                }}
                className="px-3 py-2 rounded-md bg-primary text-black font-semibold"
              >
                Sign out
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold text-textMain">Details</h3>
              <div className="mt-2 text-sm text-textMuted">
                Jersey: <strong>{profile?.jersey_number ?? "—"}</strong>
              </div>
              <div className="mt-2 text-sm text-textMuted">
                Role: <strong>{profile?.role ?? "—"}</strong>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-textMain">Contact</h3>
              <div className="mt-2 text-sm text-textMuted">
                Email: <strong>{user.email}</strong>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </RoleGuard>
  );
}
