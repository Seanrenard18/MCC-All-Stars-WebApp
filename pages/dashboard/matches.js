import RoleGuard from "../../components/RoleGuard";
import MatchList from "../../components/MatchList";

export default function MatchesPage() {
  return (
    <RoleGuard roles={["admin", "coach"]}>
      <div>
        <h2 className="text-xl font-semibold mb-4">Matches Management</h2>
        <p className="text-gray-600 mb-4">
          Create and manage matches, record player performances, and view
          results.
        </p>
        <MatchList />
      </div>
    </RoleGuard>
  );
}
