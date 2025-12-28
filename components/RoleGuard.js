import { useEffect } from "react";
import { useRouter } from "next/router";
import { useAuth } from "./AuthProvider";

export default function RoleGuard({ roles = [], children }) {
  const { loading, user, profile } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.replace("/login");
        return;
      }
      if (roles.length > 0 && !roles.includes(profile?.role)) {
        // Redirect user to their role-specific dashboard if they don't have the required role
        if (profile?.role === "admin") router.replace("/dashboard/admin");
        else if (profile?.role === "player")
          router.replace("/dashboard/player");
        else router.replace("/dashboard");
      }
    }
  }, [loading, user, profile, roles, router]);

  if (loading) return <div className="container">Checking permissions…</div>;
  if (!user) return null;
  if (roles.length > 0 && !roles.includes(profile?.role))
    return (
      <div className="container card">Unauthorized access — redirecting…</div>
    );

  return children;
}
