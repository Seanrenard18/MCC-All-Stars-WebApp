import { useAuth } from "./AuthProvider";

// Simple match card for upcoming or past matches
export default function MatchCard({ match }) {
  const { profile } = useAuth();
  const canEdit =
    profile && (profile.role === "admin" || profile.role === "coach");

  return (
    <div className="card p-3 relative">
      <div className="text-sm font-medium">
        {new Date(match.date).toLocaleString()}
      </div>
      <div className="text-sm text-gray-600">
        {match.opponent} • {match.venue} • {match.type}
      </div>
      {match.result && (
        <div className="mt-2 font-semibold">Result: {match.result}</div>
      )}

      {canEdit && (
        <div className="absolute top-3 right-3">
          <button className="px-2 py-1 text-sm rounded bg-white/10 text-white hover:bg-white/20">
            Edit
          </button>
        </div>
      )}
    </div>
  );
}
